import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  TrendingUp, 
  Download,
  Calendar,
  DollarSign,
  AlertTriangle,
  CheckCircle
} from "lucide-react";
import AppLayout from "@/components/AppLayout";
import PageTransition from "@/components/PageTransition";

const Reports = () => {
  const monthlyData = [
    { month: "Jan", fraud: 12, genuine: 145, saved: 180000 },
    { month: "Feb", fraud: 15, genuine: 132, saved: 225000 },
    { month: "Mar", fraud: 18, genuine: 158, saved: 290000 },
    { month: "Apr", fraud: 10, genuine: 167, saved: 160000 },
    { month: "May", fraud: 22, genuine: 143, saved: 340000 },
    { month: "Jun", fraud: 14, genuine: 171, saved: 210000 },
  ];

  const stats = [
    {
      title: "Total Analyzed",
      value: "916",
      icon: CheckCircle,
      color: "from-blue-500 to-blue-600",
    },
    {
      title: "Fraud Detected",
      value: "91",
      icon: AlertTriangle,
      color: "from-red-500 to-red-600",
    },
    {
      title: "Money Saved",
      value: "$1.4M",
      icon: DollarSign,
      color: "from-green-500 to-green-600",
    },
    {
      title: "Detection Rate",
      value: "99.3%",
      icon: TrendingUp,
      color: "from-purple-500 to-purple-600",
    },
  ];

  return (
    <AppLayout>
      <PageTransition>
        <div className="min-h-screen p-6 md:p-8">
          <div className="max-w-7xl mx-auto space-y-8">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h1 className="text-4xl font-bold mb-2">
                  Analytics & <span className="gradient-text">Reports</span>
                </h1>
                <p className="text-muted-foreground">Fraud detection statistics and trends</p>
              </div>
              <div className="flex gap-3">
                <Button variant="glass">
                  <Calendar className="w-4 h-4 mr-2" />
                  Last 6 Months
                </Button>
                <Button variant="hero">
                  <Download className="w-4 h-4 mr-2" />
                  Export PDF
                </Button>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <Card 
                    key={index} 
                    className="glass-card glow-effect hover:scale-105 transition-all duration-300"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                      <CardTitle className="text-sm font-medium text-muted-foreground">
                        {stat.title}
                      </CardTitle>
                      <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-bold">{stat.value}</div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Monthly Breakdown */}
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="text-2xl">Monthly Breakdown</CardTitle>
                <CardDescription>Fraud detection trends over time</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {monthlyData.map((data, index) => (
                    <div key={index} className="animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">{data.month} 2024</span>
                        <span className="text-sm text-muted-foreground">
                          {data.fraud + data.genuine} total claims
                        </span>
                      </div>
                      <div className="flex gap-2 h-8 rounded-lg overflow-hidden">
                        <div
                          className="bg-gradient-to-r from-green-500 to-green-600 flex items-center justify-center text-white text-xs font-medium transition-all duration-500 hover:opacity-80"
                          style={{ width: `${(data.genuine / (data.fraud + data.genuine)) * 100}%` }}
                        >
                          {data.genuine > 10 && `${data.genuine} genuine`}
                        </div>
                        <div
                          className="bg-gradient-to-r from-red-500 to-red-600 flex items-center justify-center text-white text-xs font-medium transition-all duration-500 hover:opacity-80"
                          style={{ width: `${(data.fraud / (data.fraud + data.genuine)) * 100}%` }}
                        >
                          {data.fraud} fraud
                        </div>
                      </div>
                      <div className="mt-2 flex items-center gap-2 text-sm">
                        <DollarSign className="w-4 h-4 text-green-400" />
                        <span className="text-muted-foreground">
                          Saved: <span className="text-green-400 font-semibold">${(data.saved / 1000).toFixed(0)}K</span>
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Detection Performance */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="text-xl">Top Fraud Indicators</CardTitle>
                  <CardDescription>Most common fraud patterns detected</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { label: "Duplicate Photos", percentage: 34 },
                    { label: "Cost Inflation", percentage: 28 },
                    { label: "Fake Documentation", percentage: 22 },
                    { label: "Timeline Inconsistencies", percentage: 16 },
                  ].map((indicator, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>{indicator.label}</span>
                        <span className="text-primary font-medium">{indicator.percentage}%</span>
                      </div>
                      <div className="h-2 bg-background/50 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-1000"
                          style={{ width: `${indicator.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="text-xl">AI Performance</CardTitle>
                  <CardDescription>Model accuracy and reliability metrics</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Accuracy</span>
                      <span className="text-2xl font-bold text-green-400">99.3%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">False Positive Rate</span>
                      <span className="text-2xl font-bold text-blue-400">0.5%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Processing Speed</span>
                      <span className="text-2xl font-bold text-purple-400">2.1s</span>
                    </div>
                  </div>
                  <div className="p-4 rounded-lg bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/20">
                    <p className="text-sm text-center">
                      AI model trained on <span className="font-semibold text-primary">50,000+</span> historical claims
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </PageTransition>
    </AppLayout>
  );
};

export default Reports;
