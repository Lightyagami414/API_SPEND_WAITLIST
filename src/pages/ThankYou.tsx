import { CheckCircle2, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const ThankYou = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 via-background to-secondary/10 flex items-center justify-center px-6">
      <div className="max-w-md mx-auto text-center space-y-6">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-success/10 rounded-full mb-4">
          <CheckCircle2 className="h-10 w-10 text-success" />
        </div>
        
        <h1 className="text-3xl font-bold text-foreground">
          Welcome to API Spend!
        </h1>
        
        <p className="text-muted-foreground">
          Thanks for joining our early access waitlist. We'll notify you as soon as we're ready to help you monitor and optimize your API costs.
        </p>
        
        <div className="pt-4">
          <Button asChild>
            <Link to="/" className="inline-flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ThankYou;
