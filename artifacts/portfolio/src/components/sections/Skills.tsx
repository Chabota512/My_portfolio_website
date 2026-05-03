import { motion } from "framer-motion";
import { usePortfolioContent } from "@/contexts/PortfolioDataContext";
import { Layers } from "lucide-react";

interface SkillCategory {
  category: string;
  items: string[];
}

export function Skills() {
  const content = usePortfolioContent();
  const skills = (content.skills as SkillCategory[]) ?? [];

  return (
    <section id="skills" className="py-24 border-y border-border/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2 mb-4">
              <Layers className="h-5 w-5 text-primary" />
              <h2 className="font-mono text-sm tracking-wider text-primary uppercase font-medium">Technical Arsenal</h2>
            </div>
            <h3 className="text-3xl font-bold tracking-tight text-foreground mb-6">Skills & Tools.</h3>
            <p className="text-muted-foreground">
              A comprehensive toolkit spanning mechanical, electrical, and software disciplines. Continually expanding.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-12">
              {skills.map((category, idx) => (
                <motion.div
                  key={category.category}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="space-y-4"
                >
                  <h4 className="font-mono text-sm tracking-widest text-foreground font-semibold uppercase border-b border-border/50 pb-2">
                    {category.category}
                  </h4>
                  <ul className="space-y-2">
                    {category.items.map(item => (
                      <li key={item} className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary/50" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
