import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Shield, User, Lock, ArrowLeft, Eye, EyeOff } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import aiBrain from "@/assets/ai-brain.jpg";

type UserRole = "officer" | "agent" | "admin";

const Login = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const roles = [
    { id: "officer" as UserRole, title: "Insurance Officer", icon: User },
    { id: "agent" as UserRole, title: "Field Agent", icon: Shield },
    { id: "admin" as UserRole, title: "Administrator", icon: Lock },
  ];

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      toast({
        title: "Error",
        description: "Please fill in all fields",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Success",
      description: `Logged in as ${selectedRole}`,
    });

    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side */}
      <div
        className="hidden lg:flex lg:w-1/2 relative items-center justify-center"
        style={{
          backgroundImage: `url(${aiBrain})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-background to-background/50"></div>
        <div className="relative z-10 p-12 text-left max-w-xl">
          <Shield className="w-16 h-16 text-primary mb-6 animate-glow-pulse" />
          <h1 className="text-5xl font-bold mb-4">
            Claim<span className="gradient-text">Guard</span>
          </h1>
          <p className="text-xl text-muted-foreground">
            AI that Thinks. Claims that Speak Truth.
          </p>
        </div>
      </div>

      {/* Right Side */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md space-y-8 animate-fade-in">
          <Button variant="ghost" onClick={() => navigate("/")} className="mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>

          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-2">Welcome Back</h2>
            <p className="text-muted-foreground">
              Select your role to continue
            </p>
          </div>

          {!selectedRole ? (
            <div className="grid gap-4">
              {roles.map((role) => {
                const Icon = role.icon;
                return (
                  <Card
                    key={role.id}
                    className="glass-card cursor-pointer glow-effect hover:scale-105 transition-all duration-300"
                    onClick={() => setSelectedRole(role.id)}
                  >
                    <CardHeader className="flex flex-row items-center gap-4 pb-3">
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                        <Icon className="w-6 h-6 text-foreground" />
                      </div>
                      <CardTitle className="text-xl">{role.title}</CardTitle>
                    </CardHeader>
                  </Card>
                );
              })}
            </div>
          ) : (
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="text-2xl">
                  Login as {roles.find((r) => r.id === selectedRole)?.title}
                </CardTitle>
                <CardDescription>
                  Enter your credentials to access the dashboard
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="name@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="bg-background/50 border-white/10"
                    />
                  </div>

                  {/* Password with show/hide toggle */}
                  <div className="space-y-2 relative">
                    <Label htmlFor="password">Password</Label>
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="bg-background/50 border-white/10 pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-9 text-gray-400 hover:text-gray-200"
                    >
                      {showPassword ? (
                        <EyeOff className="w-5 h-5" />
                      ) : (
                        <Eye className="w-5 h-5" />
                      )}
                    </button>
                  </div>

                  <div className="text-right">
                    <button
                      type="button"
                      onClick={() => navigate("/forgot-password")}
                      className="text-sm text-blue-500 hover:underline"
                    >
                      Forgot Password?
                    </button>
                  </div>

                  <div className="flex gap-4 pt-4">
                    <Button
                      type="button"
                      variant="ghost"
                      className="flex-1"
                      onClick={() => setSelectedRole(null)}
                    >
                      Back
                    </Button>
                    <Button type="submit" variant="hero" className="flex-1">
                      Login
                    </Button>
                  </div>

                  <div className="text-center mt-4">
                    <p className="text-sm text-muted-foreground">
                      Don’t have an account?{" "}
                      <button
                        type="button"
                        onClick={() => navigate("/register")}
                        className="text-blue-500 hover:underline"
                      >
                        Register here
                      </button>
                    </p>
                  </div>
                </form>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
