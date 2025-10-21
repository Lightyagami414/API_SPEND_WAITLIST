import { Rocket, Lightbulb, Mail } from "lucide-react";

const reasons = [
  {
    icon: Rocket,
    title: "Get Early Access",
    description:
      "Be one of the first to explore API Spend and help shape the future of API cost tracking.",
  },
  {
    icon: Lightbulb,
    title: "Share Your Ideas",
    description:
      "Your feedback drives our roadmap — tell us which APIs or cost insights you’d love to see.",
  },
  {
    icon: Mail,
    title: "Stay in the Loop",
    description:
      "Get private updates, feature previews, and behind-the-scenes dev notes before launch.",
  },
];

const WhyJoin = () => {
  return (
    <section id="why-join" className="py-24 px-6 bg-background">
      <div className="container mx-auto max-w-6xl text-center">
        {/* Heading */}
        <div className="mb-14">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
            Why Join the Early Access?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            API Spend is built for developers, founders, and teams who care about 
            transparency in API costs. Joining early means helping shape the tool you’ll use.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="p-8 rounded-2xl bg-card border border-border hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 bg-primary/10 rounded-xl mb-5">
                <reason.icon className="h-7 w-7 text-primary" />
              </div>

              <h3 className="text-xl font-semibold mb-2 text-foreground">
                {reason.title}
              </h3>

              <p className="text-muted-foreground leading-relaxed">
                {reason.description}
              </p>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="mt-16 border-t border-border w-full max-w-5xl mx-auto"></div>
      </div>
    </section>
  );
};

export default WhyJoin;
