import { BookOpen, Moon, Flame } from "lucide-react";

const loreItems = [
  {
    icon: Moon,
    title: "The Crimson Eclipse",
    description: "When the blood moon rose over the Obsidian Peaks, the veil between worlds shattered. Ancient beings, long forgotten, emerged from the darkness hungry for mortal souls."
  },
  {
    icon: Flame,
    title: "The Ember Covenant",
    description: "A band of cursed warriors, bound by blood oath, stand as the last defense against the encroaching void. Their flames flicker, but never die."
  },
  {
    icon: BookOpen,
    title: "Forbidden Knowledge",
    description: "Scattered across the shattered realm lie the Grimoires of the First Age—tomes of power so dangerous that reading them risks madness... or worse."
  }
];

const LoreSection = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, hsl(var(--gold)) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="section-heading text-3xl md:text-4xl mb-4 text-glow-gold">
            The <span className="text-accent">Lore</span>
          </h2>
          <div className="divider-ornate" />
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {loreItems.map((item, index) => (
            <article 
              key={item.title}
              className="card-dark p-8 group hover:border-accent/50 transition-all duration-500 animate-fade-in opacity-0"
              style={{ animationDelay: `${0.2 + index * 0.2}s` }}
            >
              <div className="mb-6">
                <item.icon className="w-10 h-10 text-accent group-hover:text-glow-gold transition-all duration-300" />
              </div>
              <h3 className="font-heading text-xl uppercase tracking-wider mb-4 text-foreground group-hover:text-accent transition-colors">
                {item.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LoreSection;
