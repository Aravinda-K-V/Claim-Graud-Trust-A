import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Brain, 
  TrendingUp,
  AlertTriangle,
  Shield,
  CheckCircle,
  Eye,
  Zap,
  Target
} from "lucide-react";
import AppLayout from "@/components/AppLayout";
import PageTransition from "@/components/PageTransition";
import { motion } from "framer-motion";

const AIInsights = () => {
  const insights = [
    {
      id: 1,
      type: "critical",
      title: "Suspicious Pattern Detected",
      description: "3 claims submitted with identical damage photos within 48 hours from different policy holders.",
      score: 94,
      recommendation: "Flag for immediate investigation. Potential organized fraud ring.",
      icon: AlertTriangle,
      color: "from-red-500 to-red-600",
    },
    {
      id: 2,
      type: "warning",
      title: "Cost Inflation Alert",
      description: "Average repair costs 15% above regional average for similar damage types.",
      score: 68,
      recommendation: "Review repair shop partnerships and negotiate better rates.",
      icon: TrendingUp,
      color: "from-yellow-500 to-yellow-600",
    },
    {
      id: 3,
      type: "info",
      title: "Duplicate Submission Detected",
      description: "2 claims show identical vehicle damage from different angles and timestamps.",
      score: 76,
      recommendation: "Cross-reference VIN numbers and policy holder relationships.",
      icon: Eye,
      color: "from-blue-500 to-blue-600",
    },
    {
      id: 4,
      type: "success",
      title: "Detection Rate Improved",
      description: "AI model accuracy increased by 3.2% after latest training cycle.",
      score: 99,
      recommendation: "Continue current training methodology and data collection.",
      icon: CheckCircle,
      color: "from-green-500 to-green-600",
    },
  ];

  const aiMetrics = [
    {
      label: "Model Accuracy",
      value: "99.3%",
      icon: Target,
      color: "text-green-400",
    },
    {
      label: "Processing Speed",
      value: "2.1s",
      icon: Zap,
      color: "text-blue-400",
    },
    {
      label: "False Positives",
      value: "0.5%",
      icon: Shield,
      color: "text-purple-400",
    },
    {
      label: "Active Patterns",
      value: "127",
      icon: Brain,
      color: "text-cyan-400",
    },
  ];

  return (
    <AppLayout>
      <PageTransition>
        <div className="min-h-screen p-6 md:p-8">
          <div className="max-w-7xl mx-auto space-y-8">
            {/* Header */}
            <div>
              <h1 className="text-4xl font-bold mb-2">
                AI <span className="gradient-text">Insights</span>
              </h1>
              <p className="text-muted-foreground">Deep learning recommendations and fraud pattern analysis</p>
            </div>

            {/* AI Metrics Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {aiMetrics.map((metric, index) => {
                const Icon = metric.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="glass-card hover-lift">
                      <CardContent className="pt-6">
                        <div className="flex items-center gap-3 mb-2">
                          <Icon className={`w-5 h-5 ${metric.color}`} />
                          <span className="text-sm text-muted-foreground">{metric.label}</span>
                        </div>
                        <div className={`text-3xl font-bold ${metric.color}`}>
                          {metric.value}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>

            {/* AI Insights Cards */}
            <div className="space-y-6">
              {insights.map((insight, index) => {
                const Icon = insight.icon;
                return (
                  <motion.div
                    key={insight.id}
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.15 }}
                  >
                    <Card className="glass-card hover-lift cursor-pointer group">
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div className="flex items-start gap-4 flex-1">
                            <motion.div
                              className={`w-12 h-12 rounded-lg bg-gradient-to-br ${insight.color} flex items-center justify-center flex-shrink-0`}
                              whileHover={{ scale: 1.1, rotate: 5 }}
                            >
                              <Icon className="w-6 h-6 text-white" />
                            </motion.div>
                            <div className="flex-1">
                              <CardTitle className="text-xl mb-2 group-hover:text-primary transition-colors">
                                {insight.title}
                              </CardTitle>
                              <CardDescription className="text-base">
                                {insight.description}
                              </CardDescription>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-sm text-muted-foreground mb-1">Confidence</div>
                            <div className={`text-3xl font-bold ${
                              insight.score >= 90 ? 'text-red-400' :
                              insight.score >= 70 ? 'text-yellow-400' :
                              'text-blue-400'
                            }`}>
                              {insight.score}%
                            </div>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="p-4 rounded-lg bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/20">
                          <div className="flex items-start gap-3">
                            <Brain className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                            <div>
                              <p className="text-sm font-medium mb-1">AI Recommendation</p>
                              <p className="text-sm text-muted-foreground">
                                {insight.recommendation}
                              </p>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>

            {/* Pattern Analysis */}
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="text-2xl flex items-center gap-2">
                  <Brain className="w-5 h-5 text-primary animate-glow-pulse" />
                  Pattern Analysis Engine
                </CardTitle>
                <CardDescription>Active fraud detection patterns and their performance</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { pattern: "Duplicate Image Detection", accuracy: 98.5, detected: 34 },
                    { pattern: "Timeline Inconsistency", accuracy: 95.2, detected: 22 },
                    { pattern: "Cost Anomaly Detection", accuracy: 92.8, detected: 28 },
                    { pattern: "Photo Metadata Analysis", accuracy: 96.1, detected: 18 },
                    { pattern: "Cross-Reference Matching", accuracy: 94.7, detected: 15 },
                  ].map((pattern, index) => (
                    <motion.div
                      key={index}
                      className="p-4 rounded-lg bg-background/30 border border-white/5 hover:bg-background/50 transition-all"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ x: 5 }}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">{pattern.pattern}</span>
                        <div className="flex items-center gap-4">
                          <span className="text-sm text-muted-foreground">
                            {pattern.detected} cases detected
                          </span>
                          <span className="text-green-400 font-semibold">
                            {pattern.accuracy}%
                          </span>
                        </div>
                      </div>
                      <div className="h-2 bg-background/50 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-gradient-to-r from-primary to-secondary"
                          initial={{ width: 0 }}
                          animate={{ width: `${pattern.accuracy}%` }}
                          transition={{ delay: index * 0.1 + 0.3, duration: 1 }}
                        />
                      </div>
                    </motion.div>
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

export default AIInsights;
