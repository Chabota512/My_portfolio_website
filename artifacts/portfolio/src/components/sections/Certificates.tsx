import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Award, ExternalLink, FileBadge } from "lucide-react";

interface Certificate {
  id: number;
  title: string;
  issuer: string;
  issuedDate: string | null;
  objectPath: string;
  fileType: string;
}

export function Certificates() {
  const [certs, setCerts] = useState<Certificate[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Certificate | null>(null);

  useEffect(() => {
    fetch("/api/certificates")
      .then((r) => r.json())
      .then((d: { certificates: Certificate[] }) => setCerts(d.certificates ?? []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (!loading && certs.length === 0) return null;

  return (
    <section id="certificates" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">

        <div className="mb-10">
          <div className="flex items-center gap-3 mb-3">
            <div className="h-px w-8 bg-primary" />
            <span className="font-mono text-xs text-primary uppercase tracking-widest">Verified</span>
          </div>
          <h2 className="font-serif text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            Certificates
          </h2>
          <p className="text-muted-foreground mt-2 text-sm font-mono max-w-lg">
            Verified credentials from industry programs, courses, and professional bodies.
          </p>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="border border-border rounded-lg bg-card/30 h-44 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {certs.map((cert, i) => (
              <motion.button
                key={cert.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.06 }}
                onClick={() => setSelected(cert)}
                className="group border border-border rounded-lg bg-card/40 hover:border-primary/50 hover:bg-card/70 transition-all duration-200 overflow-hidden text-left"
              >
                {cert.fileType === "image" ? (
                  <img
                    src={`/api/storage${cert.objectPath}`}
                    alt={cert.title}
                    className="w-full h-28 object-cover bg-muted"
                  />
                ) : (
                  <div className="w-full h-28 flex items-center justify-center bg-muted">
                    <FileBadge className="h-9 w-9 text-muted-foreground" />
                  </div>
                )}
                <div className="p-3">
                  <p className="text-xs font-semibold text-foreground leading-tight line-clamp-2 group-hover:text-primary transition-colors">
                    {cert.title}
                  </p>
                  <p className="text-[10px] text-muted-foreground font-mono mt-1">{cert.issuer}</p>
                  {cert.issuedDate && (
                    <p className="text-[10px] text-muted-foreground/60 font-mono mt-0.5">{cert.issuedDate}</p>
                  )}
                </div>
              </motion.button>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox */}
      {selected && (
        <div
          className="fixed inset-0 z-50 bg-background/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-card border border-border rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {selected.fileType === "image" ? (
              <img
                src={`/api/storage${selected.objectPath}`}
                alt={selected.title}
                className="w-full rounded-t-xl object-contain max-h-[60vh]"
              />
            ) : (
              <div className="h-48 flex items-center justify-center bg-muted rounded-t-xl">
                <FileBadge className="h-16 w-16 text-muted-foreground" />
              </div>
            )}
            <div className="p-5 flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Award className="h-4 w-4 text-primary" />
                  <h3 className="font-semibold text-foreground">{selected.title}</h3>
                </div>
                <p className="text-sm text-muted-foreground font-mono">{selected.issuer}</p>
                {selected.issuedDate && (
                  <p className="text-xs text-muted-foreground/60 font-mono mt-0.5">{selected.issuedDate}</p>
                )}
              </div>
              {selected.fileType !== "image" && (
                <a
                  href={`/api/storage${selected.objectPath}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs font-mono text-primary hover:underline shrink-0"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  View PDF
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
