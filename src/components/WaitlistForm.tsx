import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CheckCircle2 } from "lucide-react";

const encode = (data: any) => {
  return Object.keys(data)
    .map(key => encodeURIComponent(key) + "=" + encodeURIComponent(data[key]))
    .join("&");
};

const WaitlistForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "",
    apis: "",
    budget: "",
    challenge: "",
    updates: false,
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [count, setCount] = useState(47);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encode({
          "form-name": "api-spend-waitlist",
          ...formData,
          updates: formData.updates ? "Yes" : "No",
          timestamp: new Date().toLocaleString(),
        }),
      });

      setSubmitted(true);
      setCount(count + 1);
      setFormData({
        name: "",
        email: "",
        role: "",
        apis: "",
        budget: "",
        challenge: "",
        updates: false,
      });
    } catch (error) {
      setError("Something went wrong. Please try again.");
      console.error("Form submission error:", error);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="text-center space-y-6 py-12 animate-fade-in">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-success/10 rounded-full mb-4">
          <CheckCircle2 className="h-10 w-10 text-success" />
        </div>
        
        <h3 className="text-3xl font-bold text-foreground">Thanks for joining!</h3>
        
        <p className="text-muted-foreground max-w-md mx-auto">
          You'll get notified when API Spend opens early access. We'll be in touch soon!
        </p>
        
        <Button variant="ghost" onClick={() => setSubmitted(false)}>
          Add another person
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="text-center space-y-4 mb-8">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">
          We'd love to know more about you
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Join the early access waitlist and help us prioritize what matters most to you.
        </p>
        
        <div className="inline-block px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-sm mt-4">
          <span className="font-semibold text-primary">{count}</span>
          <span className="text-muted-foreground"> of 100 early access slots filled</span>
        </div>
      </div>
      
      {/* Hidden form for Netlify to detect
      <form name="api-spend-waitlist" data-netlify="true" netlify-honeypot="bot-field" hidden>
        <input type="text" name="name" />
        <input type="email" name="email" />
        <input type="text" name="role" />
        <input type="text" name="apis" />
        <input type="text" name="budget" />
        <textarea name="challenge"></textarea>
        <input type="text" name="updates" />
        <input type="text" name="timestamp" />
      </form> */}
      
      <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl mx-auto p-8 bg-card border border-border rounded-lg shadow-md">
        {error && (
          <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-lg text-destructive text-sm">
            {error}
          </div>
        )}
        
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Full Name *</label>
          <Input
            type="text"
            placeholder="John Doe"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
            disabled={loading}
            className="h-12"
          />
        </div>
        
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Email Address *</label>
          <Input
            type="email"
            placeholder="john@example.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
            disabled={loading}
            className="h-12"
          />
        </div>
        
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Role</label>
          <Select 
            value={formData.role} 
            onValueChange={(value) => setFormData({ ...formData, role: value })}
            disabled={loading}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select your role" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="developer">Developer</SelectItem>
              <SelectItem value="founder">Founder</SelectItem>
              <SelectItem value="student">Student</SelectItem>
              <SelectItem value="startup">Startup</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">APIs You Use or Want Integrated</label>
          <Input
            type="text"
            placeholder="e.g., OpenAI, Stripe, Twilio, Razorpay"
            value={formData.apis}
            onChange={(e) => setFormData({ ...formData, apis: e.target.value })}
            disabled={loading}
            className="h-12"
          />
        </div>
        
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Your Monthly API Budget</label>
          <Select 
            value={formData.budget} 
            onValueChange={(value) => setFormData({ ...formData, budget: value })}
            disabled={loading}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select budget range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="<50">Less than $50</SelectItem>
              <SelectItem value="50-200">$50 - $200</SelectItem>
              <SelectItem value="200-1000">$200 - $1,000</SelectItem>
              <SelectItem value="1000+">$1,000+</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">What's Your Biggest Challenge with API Costs?</label>
          <Textarea
            placeholder="Tell us about your main pain points..."
            value={formData.challenge}
            onChange={(e) => setFormData({ ...formData, challenge: e.target.value })}
            disabled={loading}
            rows={4}
            className="resize-none"
          />
        </div>
        
        <div className="flex items-center space-x-2">
          <Checkbox
            id="updates"
            checked={formData.updates}
            onCheckedChange={(checked) => setFormData({ ...formData, updates: checked as boolean })}
            disabled={loading}
          />
          <label
            htmlFor="updates"
            className="text-sm text-muted-foreground cursor-pointer"
          >
            I'd like to get email updates about API Spend progress.
          </label>
        </div>
        
        <Button type="submit" size="lg" className="w-full" disabled={loading}>
          {loading ? "Joining Waitlist..." : "Join the Waitlist"}
        </Button>
      </form>
    </div>
  );
};

export default WaitlistForm;
