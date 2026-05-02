import { useAuth } from "@workspace/replit-auth-web";
import { Button } from "@/components/ui/button";

export function LoginScreen() {
  const { login } = useAuth();

  return (
    <div className="min-h-screen w-full bg-background flex flex-col items-center justify-center relative overflow-hidden font-sans">
      <div className="noise-overlay" />
      
      {/* Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
      
      <div className="relative z-10 w-full max-w-md p-8 border border-border bg-card/50 backdrop-blur-sm rounded-lg shadow-2xl flex flex-col items-center text-center">
        <div className="h-16 w-16 bg-primary/10 border border-primary/30 flex items-center justify-center rounded-lg mb-6">
          <span className="font-serif font-bold text-2xl text-primary tracking-tighter">CM.</span>
        </div>
        
        <h1 className="font-serif text-2xl font-bold tracking-tight mb-2 text-foreground">
          Portfolio Command Center
        </h1>
        <p className="text-muted-foreground text-sm mb-8 font-mono">
          Owner access only.
        </p>
        
        <Button 
          onClick={login}
          size="lg"
          className="w-full font-mono font-medium tracking-wide transition-all"
        >
          Log In
        </Button>
      </div>
    </div>
  );
}
