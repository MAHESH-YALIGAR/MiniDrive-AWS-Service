const fs = require("fs");
const path = require("path");
const express = require("express");
const { GoogleGenerativeAI } = require("@google/generative-ai");

const app = express();
app.use(express.json());

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Use the standard stable production model name
const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" }); 


// Load your project guide (for context)
const docPath = path.join(process.cwd(), "docs", "project_guide.md");
const projectContext = fs.readFileSync(docPath, "utf8");

module.exports.gemini = async (req, res) => {
  try {
    const { message } = req.body;
    console.log("frontnend",message)
    if (!message || message.trim() === "") {
      return res.status(400).json({ error: "Message is required" });
    }

    const prompt = `
You are MiniDrive’s official help assistant.
Answer only using the information below.
If the question is unrelated to MiniDrive, say:
"I can only answer MiniDrive-related questions."

Context:
${projectContext}

User question:
${message}
`;

    // Send prompt to Gemini
    const result = await model.generateContent(prompt);
    const reply = result?.response?.text() || "Sorry, I couldn't generate a response.";

    res.status(200).json({ answer: reply });

  } catch (error) {
    console.error("Error in Gemini controller:", error);

    // ✅ Handle free-tier quota limit
    if (
      error.message.includes("429") ||
      error.message.includes("Too Many Requests") ||
      error.message.includes("quota")
    ) {
      return res.status(429).json({
        error:
          "⚠️ Gemini free-tier quota reached. Please wait for 24 hours or enable billing in Google AI Studio to continue using AI help.",
      });
    }

    // Generic error fallback
    res.status(500).json({ error: "Something went wrong while contacting Gemini API." });
  }
};









