import { Scroll } from "lucide-react";

const CTASection = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Atmospheric Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />
      
      {/* Glow Effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] animate-pulse-glow" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <Scroll className="w-12 h-12 mx-auto mb-8 text-accent animate-float" />
          
          <h2 className="section-heading text-3xl md:text-4xl lg:text-5xl mb-6 text-glow">
            The Darkness Awaits
          </h2>
          
          <div className="divider-ornate mb-8" />
          
          <p className="text-lg md:text-xl text-muted-foreground mb-10 leading-relaxed">
            Join thousands of souls who have already answered the call. 
            The Chronicles of the Fallen awaits those brave enough to face 
            the eternal night. Will you rise... or will you fall?
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-dark text-lg px-10 py-4">
              Download Core Rules
            </button>
            <button className="btn-outline-dark text-lg px-10 py-4">
              Join the Discord
            </button>
          </div>

          <p className="mt-8 text-sm text-muted-foreground/60">
            Core rulebook available free • Premium expansions coming soon
          </p>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
