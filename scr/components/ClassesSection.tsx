import { Sword, Shield, Wand2, Ghost } from "lucide-react";
import { cn } from "@/lib/utils";

const classes = [
  {
    icon: Sword,
    name: "Hollow Knight",
    role: "Melee Striker",
    description: "Cursed warriors who traded their humanity for devastating combat prowess. Their blades sing with the souls of the fallen.",
    color: "text-primary"
  },
  {
    icon: Shield,
    name: "Ashen Guardian",
    role: "Defender",
    description: "Bearers of the sacred ash, these protectors stand unmoved against the tide of darkness, their shields blessed by dying gods.",
    color: "text-bone"
  },
  {
    icon: Wand2,
    name: "Void Weaver",
    role: "Arcane Caster",
    description: "Those who peer beyond the veil pay a terrible price. Their forbidden magic tears at reality itself, reshaping the world through entropy.",
    color: "text-accent"
  },
  {
    icon: Ghost,
    name: "Wraith Walker",
    role: "Shadow Specialist",
    description: "Neither living nor dead, these phantoms move between worlds. They strike from shadows that hunger for light.",
    color: "text-muted-foreground"
  }
];

const ClassesSection = () => {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="section-heading text-3xl md:text-4xl mb-4">
            Choose Your <span className="text-primary text-glow">Fate</span>
          </h2>
          <div className="divider-ornate mb-6" />
          <p className="text-muted-foreground max-w-xl mx-auto">
            Four paths lie before you. Each demands sacrifice. Each offers power.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {classes.map((classItem, index) => (
            <article 
              key={classItem.name}
              className="card-dark p-6 group hover:border-primary/30 transition-all duration-500 cursor-pointer animate-fade-in opacity-0"
              style={{ animationDelay: `${0.1 + index * 0.15}s` }}
            >
              <div className="flex flex-col items-center text-center">
                <div className="relative mb-6">
                  <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <classItem.icon className={cn("w-16 h-16 relative z-10 transition-all duration-300 group-hover:scale-110", classItem.color)} />
                </div>
                
                <h3 className="font-heading text-lg uppercase tracking-wider mb-1 group-hover:text-glow transition-all">
                  {classItem.name}
                </h3>
                <span className="text-xs uppercase tracking-widest text-accent mb-4">
                  {classItem.role}
                </span>
                
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {classItem.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClassesSection;
