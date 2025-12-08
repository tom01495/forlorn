import { Skull } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        <div className="animate-fade-in opacity-0" style={{ animationDelay: "0.2s" }}>
          <Skull className="w-16 h-16 mx-auto mb-6 text-primary animate-pulse-glow" />
        </div>
        
        <h1 
          className="section-heading text-glow mb-6 animate-fade-in opacity-0"
          style={{ animationDelay: "0.4s" }}
        >
          Chronicles of the <span className="text-primary">Fallen</span>
        </h1>
        
        <div 
          className="divider-ornate mb-8 animate-fade-in opacity-0"
          style={{ animationDelay: "0.6s" }}
        />
        
        <p 
          className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed animate-fade-in opacity-0"
          style={{ animationDelay: "0.8s" }}
        >
          In a world consumed by eternal darkness, only the brave dare to challenge 
          the ancient horrors that lurk in the shadows.
        </p>

        <div 
          className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in opacity-0"
          style={{ animationDelay: "1s" }}
        >
          <button className="btn-dark">
            Begin Your Journey
          </button>
          <button className="btn-outline-dark">
            Learn the Lore
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
        <div className="w-6 h-10 border-2 border-accent/50 rounded-full flex justify-center pt-2">
          <div className="w-1 h-3 bg-accent rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
