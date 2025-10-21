const About = () => {
  return (
    <section id="about" className="py-20 px-6 bg-background">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center space-y-8">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            About API Spend
          </h2>
          
          <div className="max-w-3xl mx-auto space-y-6 text-muted-foreground">
            <p className="text-lg leading-relaxed">
              API Spend is a comprehensive cost management platform designed for developers, 
              startups, and companies who want to take control of their API expenses.
            </p>
            
            <div className="grid md:grid-cols-2 gap-8 mt-12">
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-foreground">Our Mission</h3>
                <p>
                  To provide transparent, real-time visibility into API costs, helping businesses 
                  optimize their spending and prevent unexpected bills from services like OpenAI, 
                  Stripe, Twilio, and more.
                </p>
              </div>
              
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-foreground">The Problem</h3>
                <p>
                  API costs can spiral out of control quickly. Without proper monitoring, 
                  businesses often discover massive bills too late, with no insight into 
                  what drove the expenses.
                </p>
              </div>
              
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-foreground">Our Solution</h3>
                <p>
                  Real-time cost tracking, intelligent alerts, usage forecasting, and 
                  detailed analytics to help you optimize API spending before it becomes a problem.
                </p>
              </div>
              
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-foreground">Who We Serve</h3>
                <p>
                  Developers, startups, and enterprises using APIs from OpenAI, Stripe, 
                  Twilio, Razorpay, and other major providers who want cost transparency and control.
                </p>
              </div>
            </div>
            
            <div className="mt-12 p-8 bg-primary/5 border border-primary/10 rounded-lg">
              <h3 className="text-xl font-semibold text-foreground mb-4">Why API Spend?</h3>
              <ul className="space-y-3 text-left">
                <li className="flex items-start gap-3">
                  <span className="text-primary font-semibold">✓</span>
                  <span>Real-time cost monitoring across all your API providers</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary font-semibold">✓</span>
                  <span>Smart alerts before you exceed your budget</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary font-semibold">✓</span>
                  <span>Detailed usage analytics and cost optimization recommendations</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary font-semibold">✓</span>
                  <span>Easy integration with popular APIs and platforms</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary font-semibold">✓</span>
                  <span>Built by developers, for developers</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
