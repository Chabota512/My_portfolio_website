import { useState } from "react";
import { useAuth } from "@workspace/replit-auth-web";
import { Button } from "@/components/ui/button";
import { ContentEditor } from "@/components/admin/ContentEditor";
import { PortfolioAnalyzer } from "@/components/admin/PortfolioAnalyzer";
import { UserAnalytics } from "@/components/admin/UserAnalytics";
import { CertificatesManager } from "@/components/admin/CertificatesManager";
import { MediaManager } from "@/components/admin/MediaManager";
import { LogOut, FileText, Sparkles, BarChart2, Award, ImagePlay } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

type Tab = "content" | "analyzer" | "analytics" | "certificates" | "media";

const TABS: { id: Tab; label: string; icon: React.ElementType; mobileLabel: string }[] = [
  { id: "content",      label: "Content Editor",      icon: FileText,    mobileLabel: "Content"  },
  { id: "analyzer",     label: "Portfolio Analyzer",  icon: Sparkles,    mobileLabel: "Analyzer" },
  { id: "analytics",    label: "User Analytics",      icon: BarChart2,   mobileLabel: "Analytics"},
  { id: "certificates", label: "Certificates",        icon: Award,       mobileLabel: "Certs"    },
  { id: "media",        label: "Media",               icon: ImagePlay,   mobileLabel: "Media"    },
];

export function AdminDashboard() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<Tab>("content");

  return (
    <div className="min-h-screen bg-background flex flex-col font-sans selection:bg-primary/30">
      <div className="noise-overlay" />

      {/* Header */}
      <header className="h-14 border-b border-border bg-card/80 backdrop-blur-md sticky top-0 z-40 flex items-center justify-between px-6 shrink-0">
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

      {/* Tab bar */}
      <div className="hidden md:flex border-b border-border bg-card/40 shrink-0 px-4">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex items-center gap-2 px-5 py-3.5 text-sm font-medium border-b-2 transition-colors",
                activeTab === tab.id
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground hover:border-border",
              )}
            >
              <Icon className="h-4 w-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Content */}
      <main className="flex-1 overflow-hidden relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="h-full"
          >
            {activeTab === "content"      && <ContentEditor />}
            {activeTab === "analyzer"     && <PortfolioAnalyzer />}
            {activeTab === "analytics"    && <UserAnalytics />}
            {activeTab === "certificates" && <CertificatesManager />}
            {activeTab === "media"        && <MediaManager />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Mobile bottom nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 h-16 border-t border-border bg-card z-50 flex items-center justify-around px-2">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex flex-col items-center gap-1 p-2 text-xs transition-colors",
                activeTab === tab.id ? "text-primary" : "text-muted-foreground",
              )}
            >
              <Icon className="h-5 w-5" />
              <span className="text-[10px]">{tab.mobileLabel}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
