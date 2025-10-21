import { Button } from "@/components/ui/button";

const Header = () => {
  const scrollToWaitlist = () => {
    document.getElementById("waitlist")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto max-w-7xl px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="text-xl font-bold text-foreground">
            API Spend
          </div>
          
          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8 text-sm">
            <a href="#about" className="text-muted-foreground hover:text-foreground transition-colors">
              About
            </a>
            <a href="#updates" className="text-muted-foreground hover:text-foreground transition-colors">
              Updates
            </a>
            <a href="#contact" className="text-muted-foreground hover:text-foreground transition-colors">
              Contact
            </a>
          </nav>
          
          {/* CTA Button */}
          <Button onClick={scrollToWaitlist} size="sm">
            Join Waitlist
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;
