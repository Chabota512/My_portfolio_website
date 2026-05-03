import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolioData";
import { User, Code2, PenTool, Cpu } from "lucide-react";

interface MediaItem {
  id: number;
  objectPath: string;
  fileType: string;
}

export function About() {
  const { text, stats } = portfolioData.about;
  const [profilePhoto, setProfilePhoto] = useState<MediaItem | null>(null);

  useEffect(() => {
    fetch("/api/media?category=profile")
      .then((r) => r.json())
      .then((d: { items: MediaItem[] }) => {
        if (d.items?.length > 0) setProfilePhoto(d.items[d.items.length - 1]);
      })
      .catch(() => {});
  }, []);

  return (
    <section id="about" className="py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="order-2 lg:order-1"
          >
            <div className="aspect-square max-w-md mx-auto relative rounded-2xl overflow-hidden bg-muted border border-border/50">
              {profilePhoto ? (
                <img
                  src={`/api/storage${profilePhoto.objectPath}`}
                  alt="Chabota Mwenda"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              ) : (
                <>
                  <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 via-background to-secondary/20" />
                  <div className="absolute inset-0 flex items-center justify-center text-muted-foreground/20">
                    <User className="w-32 h-32" />
                  </div>
                  <div className="absolute top-8 left-8 p-3 bg-background/80 backdrop-blur rounded-lg border border-border/50 shadow-sm animate-pulse" style={{ animationDuration: "4s" }}>
                    <Code2 className="w-6 h-6 text-primary" />
                  </div>
                  <div className="absolute bottom-16 right-8 p-3 bg-background/80 backdrop-blur rounded-lg border border-border/50 shadow-sm animate-pulse" style={{ animationDuration: "5s", animationDelay: "1s" }}>
                    <PenTool className="w-6 h-6 text-primary" />
                  </div>
                  <div className="absolute top-1/2 right-12 p-3 bg-background/80 backdrop-blur rounded-lg border border-border/50 shadow-sm animate-pulse" style={{ animationDuration: "6s", animationDelay: "2s" }}>
                    <Cpu className="w-6 h-6 text-primary" />
                  </div>
                </>
              )}
            </div>
          </motion.div>

          <div className="order-1 lg:order-2 space-y-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <User className="h-5 w-5 text-primary" />
                <h2 className="font-mono text-sm tracking-wider text-primary uppercase font-medium">About Me</h2>
              </div>
              <h3 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground mb-6">The Engineer.</h3>
              <div className="space-y-4 text-lg text-muted-foreground leading-relaxed whitespace-pre-wrap">
                {text}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-border/50">
              {stats.map((stat, idx) => (
                <div key={idx}>
                  <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                  <p className="font-mono text-xs text-muted-foreground mt-1 uppercase tracking-wider">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
