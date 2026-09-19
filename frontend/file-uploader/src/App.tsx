import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/pages/Navbar";
import Sidebar from "./components/pages/Sidebar";
import FileVaultLanding from "./components/pages/FileVaultLanding";
import UploadPage from "./components/pages/fileupload";
import AuthPages from "./components/pages/Authenticate";
import FileDisplay from "./components/pages/FileDisplay";
import TrashBin from "./components/pages/TrashBin";
import RecentlyUploaded from "./components/pages/RecentlyUploaded";
import SharedWithMe from "./components/pages/SharedWithMe";
import VideoGallery from "./components/pages/fetchVideos ";
import AIChatBox from "./components/pages/AIChatBox";
import FolderViewer from "./components/pages/FolderViewer"
import { AuthProvider, useAuth } from "./context/AuthContext";

interface LayoutProps {
  children: React.ReactNode;
  color: string;
  setColor: (color: string) => void;
}

const AppLayout: React.FC<LayoutProps> = ({ children, color, setColor }) => {
  const { isLoggedIn } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(() =>
    typeof window === "undefined" ? true : window.innerWidth >= 1024
  );
  const isDark = color === "black";

  return (
    <div
      className={`flex flex-col min-h-screen transition-colors duration-500 ${isDark ? "bg-slate-950 text-white" : "bg-gray-50 text-gray-900"
        }`}
    >
      {/* Navbar */}
      <div
        className={`sticky top-0 z-50 border-b backdrop-blur-md ${isDark
          ? "bg-slate-900/70 border-slate-800"
          : "bg-white/70 border-gray-200"
          }`}
      >
        <Navbar
          color={color}
          setColor={setColor}
          onMenuClick={() => setSidebarOpen(!sidebarOpen)}
          showMenuBtn={isLoggedIn}
          sidebarOpen={sidebarOpen}
        />
      </div>

      {/* Main Layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar (only visible when logged in) */}
        {isLoggedIn && (
          <>
            <aside
              className={`fixed top-16 bottom-0 left-0 border-r transition-all duration-300 ease-in-out z-40
              ${sidebarOpen ? "translate-x-0 w-[min(18rem,85vw)] lg:w-72" : "-translate-x-full lg:translate-x-0 lg:w-20"
                } ${isDark
                  ? "bg-gradient-to-b from-slate-900 to-slate-950 border-slate-800"
                  : "bg-gradient-to-b from-gray-100 to-white border-gray-200"
                }`}
            >
              <Sidebar
                isDark={isDark}
                isOpen={sidebarOpen}
                onToggle={() => setSidebarOpen(!sidebarOpen)}
              />
            </aside>

            {/* Overlay for mobile view */}
            {sidebarOpen && (
              <div
                className="fixed inset-0 bg-black/30 lg:hidden z-30"
                onClick={() => setSidebarOpen(false)}
              />
            )}
          </>
        )}

        {/* Page Content */}
        <main
          className={`flex-1 overflow-y-auto transition-all duration-300 p-6 ${isLoggedIn
            ? sidebarOpen
              ? "lg:ml-72"
              : "lg:ml-20"
            : "ml-0"
            } p-3 sm:p-4 lg:p-6 min-w-0`}
        >
          {children}
        </main>
      </div>
      {isLoggedIn && <AIChatBox />}
    </div>
  );
};

const App: React.FC = () => {
  const [color, setColor] = useState("black");

  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Landing Page */}
          <Route
            path="/"
            element={
              <AppLayout color={color} setColor={setColor}>
                <FileVaultLanding />
              </AppLayout>
            }
          />

          {/* Authentication (no layout, no chatbox) */}
          <Route path="/singuplogin" element={<AuthPages />} />

          {/* Protected Routes */}
          <Route
            path="/upload"
            element={
              <AppLayout color={color} setColor={setColor}>
                <UploadPage />
              </AppLayout>
            }
          />

          <Route
            path="/FileDisplay"
            element={
              <AppLayout color={color} setColor={setColor}>
                <FileDisplay />
              </AppLayout>
            }
          />

          <Route
            path="/TrashBin"
            element={
              <AppLayout color={color} setColor={setColor}>
                <TrashBin />
              </AppLayout>
            }
          />

          <Route
            path="/RecentlyUploaded"
            element={
              <AppLayout color={color} setColor={setColor}>
                <RecentlyUploaded />
              </AppLayout>
            }
          />

          <Route
            path="/SharedWithMe"
            element={
              <AppLayout color={color} setColor={setColor}>
                <SharedWithMe />
              </AppLayout>
            }
          />

          <Route
            path="/VideoGallery"
            element={
              <AppLayout color={color} setColor={setColor}>
                <VideoGallery />
              </AppLayout>
            }
          />
          <Route path="/FolderViewer" element={<AppLayout color={color} setColor={setColor}>
            <FolderViewer/>
          </AppLayout>}/>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;
