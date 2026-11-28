import { useState } from "react";
import type { ReactNode } from "react";
import AppSidebar from "@/components/ui/app-sidebar";

export default function Layout({ children }: { children: ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex min-h-screen">
      <AppSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <main className="min-w-0 flex-1 p-4">
        <button
          type="button"
          onClick={() => setSidebarOpen((isOpen) => !isOpen)}
          aria-expanded={sidebarOpen}
          className="mb-4 rounded-md border px-3 py-2"
        >
          Toggle sidebar
        </button>
        {children}
      </main>
    </div>
  )
}