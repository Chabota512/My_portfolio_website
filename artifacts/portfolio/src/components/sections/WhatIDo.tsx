import { motion } from "framer-motion";
import { usePortfolioContent } from "@/contexts/PortfolioDataContext";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Box, Cpu, Code, Activity, Wrench } from "lucide-react";

const iconMap: Record<string, React.ElementType> = { Box, Cpu, Code, Activity };

interface WhatIDoItem {
  id: string;
  title: string;
  description: string;
  tools: string[];
  icon: string;
  image?: string;
}

export function WhatIDo() {
  const content = usePortfolioContent();
  const items = (content.whatIDo as WhatIDoItem[]) ?? [];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <section id="expertise" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-16 md:mb-24">
          <div className="flex items-center gap-2 mb-4">
            <Wrench className="h-5 w-5 text-primary" />
            <h2 className="font-mono text-sm tracking-wider text-primary uppercase font-medium">Expertise</h2>
          </div>
          <h3 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground">What I Do.</h3>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {items.map((item) => {
            const Icon = iconMap[item.icon] || Box;
            return (
              <motion.div key={item.id} variants={itemVariants}>
                <Card className="h-full border-border/50 bg-background/50 backdrop-blur-sm hover:border-primary/50 transition-colors duration-300 overflow-hidden">
                  {item.image && (
                    <div className="w-full h-44 overflow-hidden">
                      <img
                        src={`/api/storage${item.image}`}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <CardHeader>
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl md:text-2xl">{item.title}</CardTitle>
                    <CardDescription className="text-base text-muted-foreground mt-2">
                      {item.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2 mt-4">
                      {item.tools.map((tool, idx) => (
                        <span
                          key={idx}
                          className="inline-flex items-center px-2.5 py-1 rounded-md bg-secondary text-secondary-foreground text-xs font-mono font-medium"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
