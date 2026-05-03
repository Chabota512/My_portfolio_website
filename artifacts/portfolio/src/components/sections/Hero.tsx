import { motion } from "framer-motion";
import { usePortfolioContent } from "@/contexts/PortfolioDataContext";
import { Button } from "@/components/ui/button";
import { ArrowRight, Terminal } from "lucide-react";

interface HeroCta { label: string; href: string; primary: boolean }
interface HeroData { name: string; headline: string; subtext: string; ctas: HeroCta[] }

export function Hero() {
  const content = usePortfolioContent();
  const { name, headline, subtext, ctas } = (content.hero as HeroData) ?? {};

  return (
    <section id="hero" className="min-h-[100dvh] flex flex-col justify-center relative overflow-hidden pt-20">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-background to-background" />
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />

      <div className="container mx-auto px-4 md:px-6 z-10">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 mb-6"
          >
            <div className="h-px w-8 bg-primary" />
            <span className="font-mono text-sm tracking-wider text-primary font-medium uppercase">System Online</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-6 text-foreground"
          >
            {name}.
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-2xl md:text-3xl lg:text-4xl font-medium text-muted-foreground mb-6"
          >
            {headline}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-lg md:text-xl max-w-2xl text-muted-foreground mb-10 leading-relaxed"
          >
            {subtext}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            {(ctas ?? []).map((cta, i) => (
              <Button
                key={i}
                asChild
                size="lg"
                variant={cta.primary ? "default" : "outline"}
                className={`text-base px-8 h-14 ${cta.primary ? "font-semibold" : ""}`}
                data-testid={`link-cta-${cta.label.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <a href={cta.href}>
                  {cta.primary && <Terminal className="mr-2 h-5 w-5" />}
                  {cta.label}
                  {!cta.primary && <ArrowRight className="ml-2 h-4 w-4" />}
                </a>
              </Button>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
