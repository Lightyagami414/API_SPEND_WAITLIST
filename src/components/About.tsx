import { Cloud, DollarSign, LineChart, Shield } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-20 px-6 bg-background relative overflow-hidden">
      {/* Subtle dot pattern */}
      <div className="absolute inset-0 -z-10 h-full w-full bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(#333_1px,transparent_1px)] bg-[size:16px_16px]"></div>
      
      <div className="container mx-auto max-w-6xl">
        <div className="text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/5 border border-primary/10 rounded-full text-sm">
            <Cloud className="h-4 w-4 text-primary" />
            <span className="font-medium text-primary">AWS-Focused Cost Management</span>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            About API Spend
          </h2>
         
          <div className="max-w-3xl mx-auto space-y-6 text-muted-foreground">
            <p className="text-lg leading-relaxed">
              API Spend is an AWS cost monitoring platform designed for developers, startups, and cloud teams who want complete visibility and control over their AWS infrastructure expenses.
            </p>
           
            <div className="grid md:grid-cols-2 gap-8 mt-12">
              <div className="space-y-4 p-6 bg-card border border-border rounded-xl hover:shadow-lg transition-shadow">
                <div className="inline-flex p-3 bg-primary/10 rounded-lg">
                  <DollarSign className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">Our Mission</h3>
                <p>
                  To provide transparent, near real-time visibility into AWS costs, helping businesses optimize their cloud spending and prevent unexpected bills from EC2, S3, Lambda, RDS, and other AWS services.
                </p>
              </div>
             
              <div className="space-y-4 p-6 bg-card border border-border rounded-xl hover:shadow-lg transition-shadow">
                <div className="inline-flex p-3 bg-destructive/10 rounded-lg">
                  <LineChart className="h-6 w-6 text-destructive" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">The Problem</h3>
                <p>
                  AWS costs can spiral out of control quickly. Without proper monitoring, businesses often discover massive bills 24-48 hours too late, with no insight into which services drove the unexpected expenses.
                </p>
              </div>
             
              <div className="space-y-4 p-6 bg-card border border-border rounded-xl hover:shadow-lg transition-shadow">
                <div className="inline-flex p-3 bg-success/10 rounded-lg">
                  <Shield className="h-6 w-6 text-success" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">Our Solution</h3>
                <p>
                  Near real-time cost tracking via AWS Cost Explorer API, intelligent budget alerts, hourly updates, and service-level breakdowns to help you optimize AWS spending before it becomes a problem.
                </p>
              </div>
             
              <div className="space-y-4 p-6 bg-card border border-border rounded-xl hover:shadow-lg transition-shadow">
                <div className="inline-flex p-3 bg-primary/10 rounded-lg">
                  <Cloud className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">Who We Serve</h3>
                <p>
                  Developers, DevOps engineers, cloud architects, startups, and enterprises running workloads on AWS who want cost transparency, budget control, and detailed service-level analytics.
                </p>
              </div>
            </div>
           
            <div className="mt-12 p-8 bg-gradient-to-br from-primary/5 via-primary/10 to-transparent border border-primary/20 rounded-2xl backdrop-blur-sm">
              <h3 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
                <Cloud className="h-5 w-5 text-primary" />
                Why API Spend for AWS?
              </h3>
              <ul className="space-y-3 text-left">
                <li className="flex items-start gap-3">
                  <span className="text-primary font-semibold mt-1">✓</span>
                  <span><strong>Hourly cost updates</strong> from AWS Cost Explorer API with service-level breakdowns (EC2, S3, Lambda, RDS, CloudFront)</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary font-semibold mt-1">✓</span>
                  <span><strong>Smart budget alerts</strong> at custom thresholds (50%, 75%, 90%, 100%) sent within hours, not days</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary font-semibold mt-1">✓</span>
                  <span><strong>Secure IAM role-based connection</strong> with read-only permissions no AWS credentials stored</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary font-semibold mt-1">✓</span>
                  <span><strong>Multiple AWS account support</strong> with easy CloudFormation template setup</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary font-semibold mt-1">✓</span>
                  <span><strong>Built by developers, for developers</strong> simple, focused, and effective</span>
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
