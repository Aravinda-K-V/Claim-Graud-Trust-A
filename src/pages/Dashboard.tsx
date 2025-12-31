import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Shield, 
  TrendingUp, 
  AlertTriangle, 
  DollarSign,
  FileText,
  Clock,
  ArrowRight,
  Activity,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import AppLayout from "@/components/AppLayout";
import PageTransition from "@/components/PageTransition";
import { motion } from "framer-motion";

const Dashboard = () => {
  const navigate = useNavigate();

  const stats = [
    {
      title: "Total Claims",
      value: "1,248",
      change: "+12.5%",
      icon: FileText,
      trend: "up",
      color: "from-blue-500 to-blue-600",
    },
    {
      title: "Fraud Detected",
      value: "87",
      change: "-8.3%",
      icon: AlertTriangle,
      trend: "down",
      color: "from-red-500 to-red-600",
    },
    {
      title: "Amount Saved",
      value: "$2.4M",
      change: "+23.1%",
      icon: DollarSign,
      trend: "up",
      color: "from-green-500 to-green-600",
    },
    {
      title: "Under Review",
      value: "34",
      change: "+5.2%",
      icon: Clock,
      trend: "up",
      color: "from-yellow-500 to-yellow-600",
    },
  ];

  const aiInsights = [
    "Suspicious pattern detected: 3 claims with similar damage photos this week",
    "Cost inflation alert: Average repair costs 15% above regional average",
    "Duplicate submission: 2 claims show identical vehicle damage",
  ];

  return (
    <AppLayout>
      <PageTransition>
        {/* Particle Background */}
        <div className="particle-bg">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="particle"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -100, 0],
                x: [0, 50, 0],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            />
          ))}
        </div>

        <div className="min-h-screen p-6 md:p-8 relative z-10">
          <div className="max-w-7xl mx-auto space-y-8">
            {/* Header */}
            <div>
              <h1 className="text-4xl font-bold mb-2">
                Dashboard <span className="gradient-text">Overview</span>
              </h1>
              <p className="text-muted-foreground">Monitor fraud detection in real-time</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card 
                      className="glass-card hover-lift cursor-pointer group"
                      onClick={() => {
                        if (stat.title === "Total Claims" || stat.title === "Fraud Detected") {
                          navigate("/claims");
                        } else if (stat.title === "Amount Saved") {
                          navigate("/reports");
                        }
                      }}
                    >
                      <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                          {stat.title}
                        </CardTitle>
                        <motion.div 
                          className={`w-10 h-10 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center`}
                          whileHover={{ scale: 1.1, rotate: 5 }}
                        >
                          <Icon className="w-5 h-5 text-white" />
                        </motion.div>
                      </CardHeader>
                      <CardContent>
                        <div className="text-3xl font-bold mb-1">{stat.value}</div>
                        <p className={`text-sm flex items-center gap-1 ${stat.trend === 'up' ? 'text-green-500' : 'text-red-500'}`}>
                          <TrendingUp className={`w-4 h-4 ${stat.trend === 'down' && 'rotate-180'}`} />
                          {stat.change} from last month
                        </p>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>

            {/* Mini Trend Chart */}
            <Card className="glass-card">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-2xl flex items-center gap-2">
                      <Activity className="w-5 h-5 text-primary" />
                      Fraud Detection Trend
                    </CardTitle>
                    <CardDescription>Last 7 days activity</CardDescription>
                  </div>
                  <Button variant="glass" size="sm" onClick={() => navigate("/reports")}>
                    View Full Report
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-end justify-between gap-2 h-32">
                  {[45, 52, 38, 65, 55, 48, 58].map((value, index) => (
                    <motion.div
                      key={index}
                      className="flex-1 bg-gradient-to-t from-primary to-secondary rounded-t-lg relative group cursor-pointer"
                      initial={{ height: 0 }}
                      animate={{ height: `${value}%` }}
                      transition={{ delay: index * 0.1, duration: 0.5 }}
                      whileHover={{ scale: 1.05 }}
                    >
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-background/90 px-2 py-1 rounded text-xs whitespace-nowrap">
                        {value} claims
                      </div>
                    </motion.div>
                  ))}
                </div>
                <div className="flex justify-between mt-4 text-xs text-muted-foreground">
                  <span>Mon</span>
                  <span>Tue</span>
                  <span>Wed</span>
                  <span>Thu</span>
                  <span>Fri</span>
                  <span>Sat</span>
                  <span>Sun</span>
                </div>
              </CardContent>
            </Card>

            {/* AI Insights */}
            <Card className="glass-card">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-2xl flex items-center gap-2">
                      <Shield className="w-5 h-5 text-primary animate-glow-pulse" />
                      AI Insights
                    </CardTitle>
                    <CardDescription>Intelligent fraud detection alerts</CardDescription>
                  </div>
                  <Button variant="glass" size="sm" onClick={() => navigate("/insights")}>
                    View All
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {aiInsights.map((insight, index) => (
                  <motion.div
                    key={index}
                    className="p-4 rounded-lg bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/20 hover:border-primary/40 transition-all cursor-pointer"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ x: 5 }}
                  >
                    <div className="flex gap-3">
                      <AlertTriangle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5 animate-pulse" />
                      <p className="text-sm">{insight}</p>
                    </div>
                  </motion.div>
                ))}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="text-2xl">Quick Actions</CardTitle>
                <CardDescription>Navigate to key sections</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Button 
                    variant="hero" 
                    className="h-auto py-6 flex items-center justify-between"
                    onClick={() => navigate("/claims")}
                  >
                    <span className="flex items-center gap-2">
                      <FileText className="w-5 h-5" />
                      View All Claims
                    </span>
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                  <Button 
                    variant="glass" 
                    className="h-auto py-6 flex items-center justify-between"
                    onClick={() => navigate("/upload")}
                  >
                    <span className="flex items-center gap-2">
                      <Shield className="w-5 h-5" />
                      Upload New Claim
                    </span>
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                  <Button 
                    variant="glass" 
                    className="h-auto py-6 flex items-center justify-between"
                    onClick={() => navigate("/reports")}
                  >
                    <span className="flex items-center gap-2">
                      <TrendingUp className="w-5 h-5" />
                      Generate Report
                    </span>
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </PageTransition>
    </AppLayout>
  );
};

export default Dashboard;
