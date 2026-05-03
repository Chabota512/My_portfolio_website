import { motion } from "framer-motion";
import { usePortfolioContent } from "@/contexts/PortfolioDataContext";
import { Award } from "lucide-react";

interface Achievement {
  year: string;
  title: string;
  description: string;
  image?: string;
}

export function Achievements() {
  const content = usePortfolioContent();
  const achievements = (content.achievements as Achievement[]) ?? [];

  return (
    <section id="achievements" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-16">
          <div className="flex items-center gap-2 mb-4">
            <Award className="h-5 w-5 text-primary" />
            <h2 className="font-mono text-sm tracking-wider text-primary uppercase font-medium">Milestones</h2>
          </div>
          <h3 className="text-3xl font-bold tracking-tight text-foreground">Achievements & Activities.</h3>
        </div>

        <div className="relative border-l-2 border-border/50 ml-4 md:ml-6 space-y-12">
          {achievements.map((achievement, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative pl-8 md:pl-12"
            >
              <div className="absolute w-4 h-4 rounded-full bg-primary -left-[9px] top-1 ring-4 ring-background" />
              <div className="flex flex-col md:flex-row gap-4 md:gap-8 items-start">
                <div className="flex-1 flex flex-col gap-1">
                  <span className="font-mono text-sm font-semibold text-primary">{achievement.year}</span>
                  <h4 className="text-xl font-bold text-foreground">{achievement.title}</h4>
                  <p className="text-muted-foreground mt-2">{achievement.description}</p>
                </div>
                {achievement.image && (
                  <div className="shrink-0 w-full md:w-48 h-32 rounded-lg overflow-hidden border border-border/50">
                    <img
                      src={`/api/storage${achievement.image}`}
                      alt={achievement.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
