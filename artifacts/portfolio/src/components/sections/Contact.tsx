import { portfolioData } from "@/data/portfolioData";
import { Mail, Github, Linkedin, Phone, MapPin, MessageCircle } from "lucide-react";
import { Link } from "wouter";

export function Contact() {
  const contact = portfolioData.contact as {
    email: string;
    linkedin: string;
    github: string;
    phone: string;
    whatsapp: string;
    location: string;
    message: string;
  };
  const { email, linkedin, github, phone, whatsapp, location, message } = contact;

  return (
    <footer id="contact" className="bg-card border-t border-border">
      {/* Main contact section */}
      <div className="py-20 container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          <p className="text-xs font-mono text-primary tracking-widest uppercase mb-4">
            Get In Touch
          </p>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 text-foreground">
            {message}
          </h2>
          <p className="text-muted-foreground mb-12 max-w-xl text-base leading-relaxed">
            I respond promptly. Reach out through whichever channel works best for you.
          </p>

          {/* Contact cards — all details visible as text */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <a
              href={`mailto:${email}`}
              data-testid="link-contact-email"
              className="group flex items-start gap-4 p-5 rounded-lg border border-border bg-background hover:border-primary/50 hover:bg-primary/5 transition-all"
            >
              <div className="p-2 rounded-md bg-primary/10 text-primary shrink-0 mt-0.5">
                <Mail className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-1">Email</p>
                <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors break-all">
                  {email}
                </p>
              </div>
            </a>

            <a
              href={`tel:${whatsapp}`}
              className="group flex items-start gap-4 p-5 rounded-lg border border-border bg-background hover:border-primary/50 hover:bg-primary/5 transition-all"
            >
              <div className="p-2 rounded-md bg-primary/10 text-primary shrink-0 mt-0.5">
                <Phone className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-1">Phone</p>
                <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                  {phone}
                </p>
              </div>
            </a>

            <a
              href={`https://wa.me/${whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="group flex items-start gap-4 p-5 rounded-lg border border-border bg-background hover:border-primary/50 hover:bg-primary/5 transition-all"
            >
              <div className="p-2 rounded-md bg-primary/10 text-primary shrink-0 mt-0.5">
                <MessageCircle className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-1">WhatsApp</p>
                <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                  {phone}
                </p>
              </div>
            </a>

            <a
              href={linkedin}
              target="_blank"
              rel="noreferrer"
              data-testid="link-contact-linkedin"
              className="group flex items-start gap-4 p-5 rounded-lg border border-border bg-background hover:border-primary/50 hover:bg-primary/5 transition-all"
            >
              <div className="p-2 rounded-md bg-primary/10 text-primary shrink-0 mt-0.5">
                <Linkedin className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-1">LinkedIn</p>
                <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors break-all">
                  linkedin.com/in/chabota-mwenda-41a6b82a6
                </p>
              </div>
            </a>

            <a
              href={github}
              target="_blank"
              rel="noreferrer"
              data-testid="link-contact-github"
              className="group flex items-start gap-4 p-5 rounded-lg border border-border bg-background hover:border-primary/50 hover:bg-primary/5 transition-all"
            >
              <div className="p-2 rounded-md bg-primary/10 text-primary shrink-0 mt-0.5">
                <Github className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-1">GitHub</p>
                <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                  github.com/chabotamwenda
                </p>
              </div>
            </a>

            <div className="flex items-start gap-4 p-5 rounded-lg border border-border bg-background">
              <div className="p-2 rounded-md bg-primary/10 text-primary shrink-0 mt-0.5">
                <MapPin className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-1">Location</p>
                <p className="text-sm font-medium text-foreground">{location}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer bar */}
      <div className="border-t border-border py-5 container mx-auto px-4 md:px-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-muted-foreground">
        <p>© {new Date().getFullYear()} {portfolioData.hero.name}. All rights reserved.</p>
        <div className="flex items-center gap-6 font-mono">
          <span>Mechatronics Engineering · CBU · Kitwe, Zambia</span>
          <Link
            href="/admin"
            className="hover:text-foreground transition-colors"
            data-testid="link-admin-login"
          >
            Login
          </Link>
        </div>
      </div>
    </footer>
  );
}
