import { Rocket, Lightbulb, Mail, Cloud, BarChart3, Zap } from "lucide-react";

const reasons = [
  {
    icon: Rocket,
    title: "Get Early Access",
    description:
      "Be among the first to use API Spend and help shape the future of AWS cost monitoring with direct input on features.",
  },
  {
    icon: BarChart3,
    title: "Influence the Roadmap",
    description:
      "Your feedback drives development tell us which AWS services, alerts, or analytics you need most.",
  },
  {
    icon: Mail,
    title: "AWS Cost Tips & Updates",
    description:
      "Get exclusive AWS cost optimization strategies, feature previews, and behind-the-scenes development updates.",
  },
];

const features = [
  {
    icon: Cloud,
    title: "AWS-Focused",
    description: "Built specifically for AWS Cost Explorer API with service-level granularity"
  },
  {
    icon: Zap,
    title: "Hourly Updates",
    description: "Near real-time cost tracking updated every hour, not once a day"
  },
  {
    icon: BarChart3,
    title: "Smart Alerts",
    description: "Custom budget thresholds with email notifications within hours"
  },
];

const WhyJoin = () => {
  return (
    <section id="why-join" className="py-24 px-6 bg-background relative overflow-hidden">
      {/* Grid pattern background */}
      <div className="absolute inset-0 -z-10 h-full w-full bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      <div className="absolute right-0 top-0 -z-10 m-auto h-[400px] w-[400px] rounded-full bg-primary/10 opacity-20 blur-[120px]"></div>

      <div className="container mx-auto max-w-6xl text-center">
        {/* Heading */}
        <div className="mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/5 border border-primary/10 rounded-full text-sm mb-6">
            <Cloud className="h-4 w-4 text-primary" />
            <span className="font-medium text-primary">Why Join Early Access</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
            Help Build the AWS Cost Tool You'll Actually Use
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            API Spend is built for developers and cloud teams who care about AWS cost transparency. Join early to shape features that solve your actual problems.
          </p>
        </div>

        {/* Main Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="p-8 rounded-2xl bg-card/50 backdrop-blur-sm border border-border hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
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

        {/* AWS-Specific Features */}
        <div className="mt-16 p-8 bg-gradient-to-br from-primary/5 via-primary/10 to-transparent border border-primary/20 rounded-2xl backdrop-blur-sm">
          <h3 className="text-2xl font-bold mb-8 text-foreground">What Makes API Spend Different</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div key={index} className="flex flex-col items-center text-center space-y-3">
                <div className="p-3 bg-background rounded-lg">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h4 className="font-semibold text-foreground">{feature.title}</h4>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="mt-16 border-t border-border w-full max-w-5xl mx-auto"></div>
      </div>
    </section>
  );
};

export default WhyJoin;
