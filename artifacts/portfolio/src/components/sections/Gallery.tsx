import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { X, ZoomIn, Play } from "lucide-react";

interface MediaItem {
  id: number;
  caption: string | null;
  objectPath: string;
  fileType: string;
}

export function Gallery() {
  const [items, setItems] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [lightbox, setLightbox] = useState<MediaItem | null>(null);

  useEffect(() => {
    fetch("/api/media?category=gallery")
      .then((r) => r.json())
      .then((d: { items: MediaItem[] }) => setItems(d.items ?? []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (!loading && items.length === 0) return null;

  return (
    <section id="gallery" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-3">
            <div className="h-px w-8 bg-primary" />
            <span className="font-mono text-xs text-primary uppercase tracking-widest">Behind the Work</span>
          </div>
          <h2 className="font-serif text-3xl md:text-4xl font-bold tracking-tight text-foreground">Gallery</h2>
          <p className="text-muted-foreground mt-2 text-sm font-mono max-w-lg">
            Photos and videos from lab work, projects, and engineering life.
          </p>
        </div>

        {loading ? (
          <div className="columns-2 sm:columns-3 gap-3 space-y-3">
            {[1,2,3,4,5,6].map(i => (
              <div key={i} className="break-inside-avoid rounded-lg bg-muted/40 border border-border animate-pulse" style={{ height: `${[180, 240, 160, 200, 220, 170][i-1]}px` }} />
            ))}
          </div>
        ) : (
          <div className="columns-2 sm:columns-3 gap-3 space-y-3">
            {items.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className="break-inside-avoid relative group cursor-pointer rounded-lg overflow-hidden border border-border hover:border-primary/40 transition-all"
                onClick={() => setLightbox(item)}
              >
                {item.fileType === "video" ? (
                  <div className="relative">
                    <video src={`/api/storage${item.objectPath}`} className="w-full object-cover" muted playsInline />
                    <div className="absolute inset-0 flex items-center justify-center bg-background/40 group-hover:bg-background/20 transition-colors">
                      <Play className="h-10 w-10 text-white drop-shadow-lg" />
                    </div>
                  </div>
                ) : (
                  <div className="relative">
                    <img src={`/api/storage${item.objectPath}`} alt={item.caption ?? ""} className="w-full object-cover" />
                    <div className="absolute inset-0 bg-background/0 group-hover:bg-background/20 transition-colors flex items-center justify-center">
                      <ZoomIn className="h-6 w-6 text-white opacity-0 group-hover:opacity-100 drop-shadow-lg transition-opacity" />
                    </div>
                  </div>
                )}
                {item.caption && (
                  <div className="absolute bottom-0 left-0 right-0 px-3 py-2 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                    <p className="text-xs text-foreground font-mono truncate">{item.caption}</p>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            onClick={() => setLightbox(null)}
            className="absolute top-4 right-4 h-9 w-9 border border-border rounded-full bg-card flex items-center justify-center hover:bg-muted transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
          <div className="max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            {lightbox.fileType === "video" ? (
              <video
                src={`/api/storage${lightbox.objectPath}`}
                className="w-full max-h-[80vh] rounded-xl border border-border object-contain"
                controls autoPlay
              />
            ) : (
              <img
                src={`/api/storage${lightbox.objectPath}`}
                alt={lightbox.caption ?? ""}
                className="w-full max-h-[80vh] rounded-xl border border-border object-contain"
              />
            )}
            {lightbox.caption && (
              <p className="mt-3 text-center text-sm text-muted-foreground font-mono">{lightbox.caption}</p>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
