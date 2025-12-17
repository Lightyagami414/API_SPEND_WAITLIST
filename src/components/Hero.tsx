import { Button } from "@/components/ui/button";
import dashboardMockup from "@/assets/dashboard-mockup.png";
import { Cloud, TrendingDown, Bell } from "lucide-react";

const Hero = () => {
  const scrollToWaitlist = () => {
    document.getElementById("waitlist")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative pt-32 pb-20 px-6 overflow-hidden">
      {/* Animated Grid Background */}
      <div className="absolute inset-0 -z-10 h-full w-full bg-white dark:bg-slate-950">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]"></div>
        <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-primary/20 opacity-20 blur-[100px]"></div>
      </div>

      <div className="container mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Content */}
          <div className="space-y-6 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 border border-primary/20 rounded-full text-sm text-primary font-medium backdrop-blur-sm">
              <Cloud className="h-4 w-4" />
              🚀 AWS Cost Management Beta
            </div>
           
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-foreground">
              Take Control of Your{" "}
              <span className="text-primary bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                AWS Cloud Costs
              </span>
            </h1>
           
            <p className="text-lg text-muted-foreground leading-relaxed">
              Monitor AWS spending in near real-time, set smart budget alerts, and optimize costs before bills spiral out of control. Built for developers who care about every dollar.
            </p>

            {/* Quick Stats */}
            <div className="flex flex-wrap gap-6 pt-4">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <TrendingDown className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">Hourly Updates</p>
                  <p className="text-xs text-muted-foreground">Near real-time tracking</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Bell className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">Smart Alerts</p>
                  <p className="text-xs text-muted-foreground">Budget notifications</p>
                </div>
              </div>
            </div>
           
            <Button onClick={scrollToWaitlist} size="lg" className="mt-6 shadow-lg hover:shadow-xl transition-shadow">
              Join the Waitlist
            </Button>
          </div>
         
          {/* Right: Dashboard Mockup */}
          <div className="relative animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-primary/10 rounded-2xl blur-2xl opacity-50"></div>
            <img
              src={dashboardMockup}
              alt="AWS Cost Dashboard Interface"
              className="relative rounded-xl border border-border shadow-2xl w-full backdrop-blur-sm"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
