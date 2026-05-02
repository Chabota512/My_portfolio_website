import { useState } from "react";
import { useAuth } from "@workspace/replit-auth-web";
import { Button } from "@/components/ui/button";
import { ContentEditor } from "@/components/admin/ContentEditor";
import { AIChat } from "@/components/admin/AIChat";
import { LogOut, FileText, MessageSquare, LayoutDashboard } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type Tab = "content" | "chat";

export function AdminDashboard() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<Tab>("content");

  return (
    <div className="min-h-screen bg-background flex flex-col font-sans selection:bg-primary/30">
      <div className="noise-overlay" />
      
      {/* Header */}
      <header className="h-14 border-b border-border bg-card/80 backdrop-blur-md sticky top-0 z-40 flex items-center justify-between px-6">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 bg-primary/10 border border-primary/30 flex items-center justify-center rounded">
            <span className="font-serif font-bold text-sm text-primary">CM.</span>
          </div>
          <span className="font-serif font-semibold tracking-tight text-lg">Admin</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-muted-foreground font-mono hidden sm:inline-block">
            {user?.email || "Authenticated"}
          </span>
          <Button variant="ghost" size="sm" onClick={logout} className="gap-2 text-muted-foreground hover:text-foreground">
            <LogOut className="h-4 w-4" />
            <span className="hidden sm:inline-block">Log Out</span>
          </Button>
        </div>
      </header>

      {/* Main Layout */}
      <div className="flex flex-1 overflow-hidden h-[calc(100vh-56px)]">
        {/* Sidebar */}
        <aside className="w-[240px] border-r border-border bg-card/30 flex-shrink-0 hidden md:flex flex-col py-4">
          <div className="px-4 mb-2">
            <h2 className="text-xs font-mono font-medium text-muted-foreground uppercase tracking-wider mb-2">Navigation</h2>
          </div>
          <nav className="flex-1 px-2 space-y-1">
            <button
              onClick={() => setActiveTab("content")}
              className={`w-full flex items-center gap-3 px-3 py-2 text-sm rounded-md transition-colors ${
                activeTab === "content" 
                  ? "bg-primary/10 text-primary font-medium" 
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              }`}
            >
              <FileText className="h-4 w-4" />
              Content Editor
            </button>
            <button
              onClick={() => setActiveTab("chat")}
              className={`w-full flex items-center gap-3 px-3 py-2 text-sm rounded-md transition-colors ${
                activeTab === "chat" 
                  ? "bg-primary/10 text-primary font-medium" 
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              }`}
            >
              <MessageSquare className="h-4 w-4" />
              AI Chat
            </button>
          </nav>
        </aside>

        {/* Mobile Navigation (Bottom Bar) */}
        <div className="md:hidden fixed bottom-0 left-0 right-0 h-16 border-t border-border bg-card z-50 flex items-center justify-around px-4">
           <button
              onClick={() => setActiveTab("content")}
              className={`flex flex-col items-center gap-1 p-2 ${activeTab === "content" ? "text-primary" : "text-muted-foreground"}`}
            >
              <FileText className="h-5 w-5" />
              <span className="text-[10px]">Content</span>
            </button>
            <button
              onClick={() => setActiveTab("chat")}
              className={`flex flex-col items-center gap-1 p-2 ${activeTab === "chat" ? "text-primary" : "text-muted-foreground"}`}
            >
              <MessageSquare className="h-5 w-5" />
              <span className="text-[10px]">Chat</span>
            </button>
        </div>

        {/* Content Area */}
        <main className="flex-1 overflow-hidden relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="h-full"
            >
              {activeTab === "content" ? <ContentEditor /> : <AIChat />}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
