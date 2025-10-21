import { Button } from "@/components/ui/button";
import dashboardMockup from "@/assets/dashboard-mockup.png";

const Hero = () => {
  const scrollToWaitlist = () => {
    document.getElementById("waitlist")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative pt-32 pb-20 px-6 bg-gradient-subtle">
      <div className="container mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Content */}
          <div className="space-y-6 animate-fade-in">
            <div className="inline-block px-3 py-1 bg-primary/10 border border-primary/20 rounded-full text-sm text-primary font-medium">
              🚀 Early Access Beta
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-foreground">
              Join the Early Access for{" "}
              <span className="text-primary">
                API Spend
              </span>
            </h1>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              Help us shape a better way to track and control API costs before launch.
            </p>
            
            <Button onClick={scrollToWaitlist} size="lg" className="mt-4">
              Join the Waitlist
            </Button>
          </div>
          
          {/* Right: Dashboard Mockup */}
          <div className="relative animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <img
              src={dashboardMockup}
              alt="API Spend Dashboard Interface"
              className="rounded-xl border border-border shadow-lg w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
