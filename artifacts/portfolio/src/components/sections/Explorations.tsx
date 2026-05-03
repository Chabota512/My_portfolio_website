import { motion } from "framer-motion";
import { usePortfolioContent } from "@/contexts/PortfolioDataContext";
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Lightbulb } from "lucide-react";

interface Exploration {
  id: string;
  title: string;
  description: string;
  tags: string[];
  image?: string;
}

export function Explorations() {
  const content = usePortfolioContent();
  const explorations = (content.explorations as Exploration[]) ?? [];

  return (
    <section id="explorations" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-4">
            <Lightbulb className="h-5 w-5 text-primary" />
            <h2 className="font-mono text-sm tracking-wider text-primary uppercase font-medium">Explorations & Lab Work</h2>
          </div>
          <h3 className="text-2xl md:text-4xl font-bold tracking-tight text-foreground">Experiments & Side Builds.</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {explorations.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <Card className="h-full border-border/50 bg-background/50 hover:bg-background transition-colors overflow-hidden">
                {exp.image && (
                  <div className="w-full h-36 overflow-hidden">
                    <img src={`/api/storage${exp.image}`} alt={exp.title} className="w-full h-full object-cover" />
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="text-lg">{exp.title}</CardTitle>
                  <CardDescription className="text-sm mt-2">{exp.description}</CardDescription>
                </CardHeader>
                <CardFooter className="mt-auto pt-4">
                  <div className="flex flex-wrap gap-2">
                    {exp.tags.map(tag => (
                      <span key={tag} className="text-[10px] font-mono text-muted-foreground border border-border px-2 py-0.5 rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
