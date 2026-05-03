import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolioData";
import { Badge } from "@/components/ui/badge";
import { FolderGit2, Play } from "lucide-react";

interface MediaItem {
  id: number;
  objectPath: string;
  fileType: string;
  caption: string | null;
  projectId: string | null;
}

function ProjectMedia({ projectId }: { projectId: string }) {
  const [media, setMedia] = useState<MediaItem[]>([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    fetch(`/api/media?category=project&projectId=${encodeURIComponent(projectId)}`)
      .then((r) => r.json())
      .then((d: { items: MediaItem[] }) => setMedia(d.items ?? []))
      .catch(() => {});
  }, [projectId]);

  if (media.length === 0) {
    return (
      <div className="aspect-[4/3] rounded-xl bg-muted/50 border border-border/50 overflow-hidden relative group-hover:border-primary/30 transition-colors flex items-center justify-center">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:14px_24px]" />
        <span className="font-mono text-muted-foreground/30 text-4xl font-bold uppercase tracking-widest rotate-[-10deg]">Project Visual</span>
      </div>
    );
  }

  const current = media[active];

  return (
    <div className="space-y-2">
      <div className="aspect-[4/3] rounded-xl overflow-hidden border border-border/50 group-hover:border-primary/30 transition-colors relative bg-muted">
        {current.fileType === "video" ? (
          <video
            key={current.objectPath}
            src={`/api/storage${current.objectPath}`}
            className="w-full h-full object-cover"
            controls
            muted
            playsInline
          />
        ) : (
          <img
            src={`/api/storage${current.objectPath}`}
            alt={current.caption ?? ""}
            className="w-full h-full object-cover"
          />
        )}
        {current.fileType === "video" && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <Play className="h-12 w-12 text-white/70 drop-shadow-lg" />
          </div>
        )}
        {current.caption && (
          <div className="absolute bottom-0 left-0 right-0 px-3 py-2 bg-gradient-to-t from-background/80 to-transparent">
            <p className="text-xs text-foreground font-mono">{current.caption}</p>
          </div>
        )}
      </div>

      {media.length > 1 && (
        <div className="flex gap-1.5">
          {media.map((m, i) => (
            <button
              key={m.id}
              onClick={() => setActive(i)}
              className={`flex-1 h-1 rounded-full transition-colors ${i === active ? "bg-primary" : "bg-muted-foreground/30 hover:bg-muted-foreground/50"}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export function FeaturedProjects() {
  return (
    <section id="projects" className="py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <FolderGit2 className="h-5 w-5 text-primary" />
              <h2 className="font-mono text-sm tracking-wider text-primary uppercase font-medium">Selected Work</h2>
            </div>
            <h3 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground">Featured Projects.</h3>
          </div>
          <p className="text-muted-foreground max-w-md">
            Comprehensive engineering case studies detailing problem statements, technical approaches, and measurable results.
          </p>
        </div>

        <div className="space-y-24">
          {portfolioData.featuredProjects.map((project) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="group relative"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                <div className="lg:col-span-5 order-2 lg:order-1 space-y-6">
                  <div>
                    <Badge variant="outline" className="mb-4 text-xs font-mono bg-background text-primary border-primary/20">
                      {project.category}
                    </Badge>
                    <h4 className="text-2xl md:text-3xl font-bold mb-2 group-hover:text-primary transition-colors">
                      {project.title}
                    </h4>
                    <p className="text-lg text-muted-foreground font-medium">
                      {project.summary}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h5 className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-2">Problem</h5>
                      <p className="text-sm text-foreground/80 leading-relaxed">{project.problem}</p>
                    </div>
                    <div>
                      <h5 className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-2">Approach</h5>
                      <p className="text-sm text-foreground/80 leading-relaxed">{project.approach}</p>
                    </div>
                    <div>
                      <h5 className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-2">Results</h5>
                      <p className="text-sm text-foreground/80 leading-relaxed">{project.results}</p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border/50">
                    <div className="flex flex-wrap gap-2">
                      {project.tools.map(tool => (
                        <span key={tool} className="text-xs font-mono text-muted-foreground bg-secondary/50 px-2 py-1 rounded-sm">
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7 order-1 lg:order-2">
                  <ProjectMedia projectId={project.id} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
