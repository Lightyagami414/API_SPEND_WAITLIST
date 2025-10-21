import { Github, Mail, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";

const Builder = () => {
  return (
    <section id="contact" className="py-20 px-6 bg-secondary/50">
      <div className="container mx-auto max-w-4xl">
        <div className="flex flex-col md:flex-row items-center gap-8 bg-card border border-border rounded-lg p-8 shadow-md">
          {/* Avatar placeholder */}
          <div className="flex-shrink-0">
            <div className="w-24 h-24 rounded-full bg-gradient-primary flex items-center justify-center text-3xl">
              👨‍💻
            </div>
          </div>
          
          {/* Content */}
          <div className="flex-1 space-y-4 text-center md:text-left">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">
              Builder's Note
            </h2>
            
            <p className="text-muted-foreground leading-relaxed">
              I'm an indie developer building API Spend to make API cost management simpler for teams and solo builders. 
              Join early, share your ideas, and help make it better!
            </p>
            
            <div className="flex flex-wrap gap-3 justify-center md:justify-start pt-2">
              <Button variant="outline" size="sm" asChild>
                <a href="https://x.com/Kaifshaikh96" target="_blank" rel="noopener noreferrer">
                  <Twitter className="h-4 w-4 mr-2" />
                  X (Twitter)
                </a>
              </Button>
              
              <Button variant="outline" size="sm" asChild>
                <a href="https://github.com/Mohd16kaif" target="_blank" rel="noopener noreferrer">
                  <Github className="h-4 w-4 mr-2" />
                  GitHub
                </a>
              </Button>
              
              {/* <Button variant="outline" size="sm" asChild>
                <a href="mailto:hello@apispend.dev">
                  <Mail className="h-4 w-4 mr-2" />
                  Email
                </a>
              </Button> */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Builder;
