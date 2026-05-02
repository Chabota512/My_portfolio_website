import { portfolioData } from "@/data/portfolioData";
import { Mail, Github, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Contact() {
  const { email, linkedin, github, message } = portfolioData.contact;

  return (
    <footer id="contact" className="py-24 bg-card border-t border-border">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6 text-foreground">
            {message}
          </h2>
          <p className="text-muted-foreground mb-10 max-w-xl mx-auto">
            I'm currently open to new opportunities. Whether you have a question, a project idea, or just want to say hi, I'll try my best to get back to you!
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-16">
            <Button asChild size="lg" className="h-14 px-8 text-base">
              <a href={`mailto:${email}`} data-testid="link-contact-email">
                <Mail className="mr-2 h-5 w-5" />
                Say Hello
              </a>
            </Button>
          </div>

          <div className="flex justify-center gap-6">
            <a 
              href={github} 
              target="_blank" 
              rel="noreferrer"
              className="p-3 bg-muted rounded-full text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
              data-testid="link-contact-github"
            >
              <Github className="h-6 w-6" />
              <span className="sr-only">GitHub</span>
            </a>
            <a 
              href={linkedin} 
              target="_blank" 
              rel="noreferrer"
              className="p-3 bg-muted rounded-full text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
              data-testid="link-contact-linkedin"
            >
              <Linkedin className="h-6 w-6" />
              <span className="sr-only">LinkedIn</span>
            </a>
          </div>
        </div>
        
        <div className="mt-24 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} {portfolioData.hero.name}. All rights reserved.</p>
          <p className="font-mono">Designed & Built with precision.</p>
        </div>
      </div>
    </footer>
  );
}
