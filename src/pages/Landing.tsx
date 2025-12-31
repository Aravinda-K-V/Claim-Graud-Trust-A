import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Shield, Brain, FileCheck, TrendingDown, ArrowRight, Sparkles } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import { useEffect, useState } from "react";

const Landing = () => {
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const features = [
    {
      icon: Brain,
      title: "AI-Powered Detection",
      description: "Advanced machine learning algorithms identify fraudulent patterns instantly",
    },
    {
      icon: FileCheck,
      title: "Real-Time Validation",
      description: "Instant claim verification with intelligent document analysis",
    },
    {
      icon: TrendingDown,
      title: "Reduce Losses",
      description: "Cut fraud-related losses by up to 70% with predictive analytics",
    },
    {
      icon: Shield,
      title: "Secure & Compliant",
      description: "Enterprise-grade security meeting all regulatory requirements",
    },
  ];

  return (
    <div className="min-h-screen overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center">
        {/* Background */}
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url(${heroBg})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background"></div>
        </div>

        {/* Floating Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/20 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
        </div>

        {/* Content */}
        <div className={`relative z-10 container mx-auto px-4 text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="flex items-center justify-center gap-2 mb-6 animate-fade-in">
            <Shield className="w-8 h-8 text-primary animate-glow-pulse" />
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
              Claim<span className="gradient-text">Guard</span>
            </h1>
          </div>
          
          <p className="text-2xl md:text-3xl text-muted-foreground mb-4 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            AI that Thinks. Claims that Speak Truth.
          </p>
          
          <p className="text-lg md:text-xl text-muted-foreground/80 mb-8 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: '0.4s' }}>
            Revolutionary AI-powered fraud detection for vehicle insurance claims. 
            Smarter, faster, and more transparent than ever before.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in" style={{ animationDelay: '0.6s' }}>
            <Button 
              variant="hero" 
              size="lg"
              onClick={() => navigate('/login')}
              className="group"
            >
              Get Started
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              variant="glass" 
              size="lg"
            >
              <Sparkles className="w-5 h-5" />
              Watch Demo
            </Button>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto animate-fade-in" style={{ animationDelay: '0.8s' }}>
            {[
              { value: "99.4%", label: "Detection Accuracy" },
              { value: "70%", label: "Loss Reduction" },
              { value: "<2min", label: "Avg. Processing Time" },
            ].map((stat, index) => (
              <div key={index} className="glass-card p-6 rounded-xl glow-effect">
                <div className="text-4xl font-bold gradient-text mb-2">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Why Choose <span className="gradient-text">ClaimGuard?</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Next-generation fraud detection powered by cutting-edge AI technology
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div 
                  key={index}
                  className="glass-card p-6 rounded-xl glow-effect group hover:scale-105 transition-transform duration-300 animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4 group-hover:shadow-[0_0_30px_hsl(217_91%_60%/0.6)] transition-shadow">
                    <Icon className="w-6 h-6 text-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-secondary/10"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="glass-card p-12 rounded-2xl text-center max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Transform Your Claims Process?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Join leading insurance companies leveraging AI for fraud detection
            </p>
            <Button 
              variant="hero" 
              size="lg"
              onClick={() => navigate('/login')}
              className="group"
            >
              Start Free Trial
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;
