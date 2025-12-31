import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  Search, 
  Filter,
  ArrowRight,
  Activity
} from "lucide-react";
import { useState } from "react";
import AppLayout from "@/components/AppLayout";
import PageTransition from "@/components/PageTransition";

const Claims = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const recentClaims = [
    {
      id: "CLM-2024-001",
      user: "John Anderson",
      status: "suspicious",
      fraudScore: 87,
      amount: "$45,230",
      date: "2 hours ago",
    },
    {
      id: "CLM-2024-002",
      user: "Sarah Mitchell",
      status: "verified",
      fraudScore: 12,
      amount: "$8,500",
      date: "5 hours ago",
    },
    {
      id: "CLM-2024-003",
      user: "Michael Chen",
      status: "review",
      fraudScore: 56,
      amount: "$23,100",
      date: "1 day ago",
    },
    {
      id: "CLM-2024-004",
      user: "Emma Wilson",
      status: "verified",
      fraudScore: 8,
      amount: "$12,400",
      date: "1 day ago",
    },
    {
      id: "CLM-2024-005",
      user: "David Brown",
      status: "suspicious",
      fraudScore: 92,
      amount: "$67,800",
      date: "2 days ago",
    },
    {
      id: "CLM-2024-006",
      user: "Lisa Garcia",
      status: "review",
      fraudScore: 48,
      amount: "$19,500",
      date: "2 days ago",
    },
  ];

  const filteredClaims = recentClaims.filter(
    (claim) =>
      claim.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      claim.user.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AppLayout>
      <PageTransition>
        <div className="min-h-screen p-6 md:p-8">
          <div className="max-w-7xl mx-auto space-y-8">
            {/* Header */}
            <div>
              <h1 className="text-4xl font-bold mb-2">
                Claims <span className="gradient-text">Management</span>
              </h1>
              <p className="text-muted-foreground">Review and manage all insurance claims</p>
            </div>

            {/* Search and Filter */}
            <Card className="glass-card">
              <CardContent className="pt-6">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      placeholder="Search by claim ID or customer name..."
                      className="pl-10 glass-card"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  <Button variant="glass">
                    <Filter className="w-4 h-4 mr-2" />
                    Filter
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Claims List */}
            <Card className="glass-card">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-2xl">All Claims</CardTitle>
                    <CardDescription>
                      {filteredClaims.length} claims found
                    </CardDescription>
                  </div>
                  <Activity className="w-5 h-5 text-primary animate-pulse" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {filteredClaims.map((claim, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 rounded-lg bg-background/30 border border-white/5 hover:bg-background/50 transition-colors cursor-pointer group animate-fade-in"
                      style={{ animationDelay: `${index * 0.05}s` }}
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="font-semibold">{claim.id}</span>
                          <span className="text-sm text-muted-foreground">{claim.user}</span>
                          <span className="text-xs text-muted-foreground">• {claim.date}</span>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-muted-foreground">Fraud Score:</span>
                            <Progress value={claim.fraudScore} className="w-32 h-2" />
                            <span className="text-sm font-medium">{claim.fraudScore}%</span>
                          </div>
                          <span className="text-sm font-semibold text-primary">{claim.amount}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div
                          className={`status-badge ${
                            claim.status === "suspicious"
                              ? "fraud"
                              : claim.status === "verified"
                              ? "verified"
                              : "review"
                          }`}
                        >
                          {claim.status === "suspicious" && "🟥 "}
                          {claim.status === "verified" && "🟩 "}
                          {claim.status === "review" && "🟨 "}
                          {claim.status}
                        </div>
                        <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </PageTransition>
    </AppLayout>
  );
};

export default Claims;
