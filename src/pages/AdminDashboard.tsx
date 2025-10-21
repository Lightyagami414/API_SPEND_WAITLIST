import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CalendarDays, Mail, User, DollarSign, Code, MessageSquare } from "lucide-react";

const AdminDashboard = () => {
  const [submissions, setSubmissions] = useState<any[]>([]);

  useEffect(() => {
    // In production, you'd fetch from Netlify's API or your database
    const mockData = [
      {
        id: 1,
        name: "John Doe",
        email: "john@example.com",
        role: "developer",
        apis: "OpenAI, Stripe",
        budget: "200-1000",
        challenge: "Hard to track spending across multiple APIs",
        updates: "Yes",
        timestamp: new Date().toISOString(),
      }
    ];
    setSubmissions(mockData);
  }, []);

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">API Spend Waitlist Dashboard</h1>
          <p className="text-muted-foreground mt-2">
            Manage your early access signups
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Signups</CardTitle>
              <User className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{submissions.length}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Developers</CardTitle>
              <Code className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {submissions.filter(s => s.role === 'developer').length}
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">High Budget ($1000+)</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {submissions.filter(s => s.budget === '1000+').length}
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Want Updates</CardTitle>
              <Mail className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {submissions.filter(s => s.updates === 'Yes').length}
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Recent Submissions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {submissions.map((submission) => (
                <Card key={submission.id} className="p-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <User className="h-4 w-4 text-muted-foreground" />
                        <span className="font-semibold">{submission.name}</span>
                      </div>
                      <div className="flex items-center gap-2 mb-2">
                        <Mail className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">{submission.email}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CalendarDays className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">
                          {new Date(submission.timestamp).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    
                    <div>
                      <div className="mb-2">
                        <Badge variant="secondary">{submission.role}</Badge>
                      </div>
                      <div className="mb-2">
                        <span className="text-sm font-medium">Budget: </span>
                        <span className="text-sm">${submission.budget}</span>
                      </div>
                      <div>
                        <span className="text-sm font-medium">APIs: </span>
                        <span className="text-sm">{submission.apis}</span>
                      </div>
                    </div>
                    
                    <div>
                      <div className="flex items-start gap-2">
                        <MessageSquare className="h-4 w-4 text-muted-foreground mt-1" />
                        <div>
                          <span className="text-sm font-medium">Challenge:</span>
                          <p className="text-sm text-muted-foreground mt-1">
                            {submission.challenge || "No challenge specified"}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminDashboard;