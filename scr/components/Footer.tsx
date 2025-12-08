import { Skull } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-12 border-t border-border bg-muted/20">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center">
          <div className="flex items-center gap-3 mb-6">
            <Skull className="w-6 h-6 text-primary" />
            <span className="font-heading uppercase tracking-widest text-sm">
              Chronicles of the Fallen
            </span>
          </div>
          
          <nav className="flex flex-wrap justify-center gap-8 mb-8">
            <a href="#" className="text-muted-foreground hover:text-accent transition-colors text-sm uppercase tracking-wider">
              Rules
            </a>
            <a href="#" className="text-muted-foreground hover:text-accent transition-colors text-sm uppercase tracking-wider">
              Lore
            </a>
            <a href="#" className="text-muted-foreground hover:text-accent transition-colors text-sm uppercase tracking-wider">
              Community
            </a>
            <a href="#" className="text-muted-foreground hover:text-accent transition-colors text-sm uppercase tracking-wider">
              Resources
            </a>
          </nav>

          <div className="divider-ornate mb-6 max-w-[100px]" />
          
          <p className="text-xs text-muted-foreground/50 text-center">
            © 2024 Chronicles of the Fallen. All souls reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
