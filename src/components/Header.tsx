import { Button } from "@/components/ui/button";

const Header = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToWaitlist = () => {
    scrollToSection("waitlist");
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
            <button 
              onClick={() => scrollToSection("about")}
              className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
            >
              About
            </button>
            <button 
              onClick={scrollToWaitlist}
              className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
            >
              Early Access
            </button>
            <button 
              onClick={() => scrollToSection("contact")}
              className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
            >
              Connect
            </button>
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
