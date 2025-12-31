import { ReactNode } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  LayoutDashboard, 
  FileText, 
  Upload, 
  BarChart3, 
  LogOut,
  Home,
  Menu,
  X
} from "lucide-react";
import { useState } from "react";

interface AppLayoutProps {
  children: ReactNode;
}

const AppLayout = ({ children }: AppLayoutProps) => {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { icon: Home, label: "Home", path: "/" },
    { icon: LayoutDashboard, label: "Overview", path: "/dashboard" },
    { icon: FileText, label: "Claims", path: "/claims" },
    { icon: Upload, label: "Upload Claim", path: "/upload" },
    { icon: BarChart3, label: "Reports", path: "/reports" },
    { icon: LayoutDashboard, label: "AI Insights", path: "/insights" },
  ];

  const handleLogout = () => {
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Top Bar - Desktop */}
      <div className="hidden md:block fixed top-0 left-0 right-0 z-50 glass-card border-b border-white/5 px-6 py-4">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div>
            <h1 className="text-2xl font-bold gradient-text">ClaimGuard Trust AI</h1>
            <p className="text-xs text-muted-foreground mt-0.5">Detect. Verify. Trust.</p>
          </div>
        </div>
      </div>

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex md:flex-col md:w-64 glass-card border-r border-white/5 fixed left-0 top-20 bottom-0 z-40">
        <div className="p-6 border-b border-white/5">
          <h2 className="text-lg font-semibold text-muted-foreground">Navigation</h2>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 group ${
                    isActive
                      ? "bg-primary/20 text-primary shadow-[0_0_20px_rgba(59,130,246,0.3)]"
                      : "text-muted-foreground hover:bg-white/5 hover:text-foreground hover:shadow-[0_0_15px_rgba(59,130,246,0.15)]"
                  }`
                }
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/5">
          <Button
            variant="glass"
            className="w-full justify-start"
            onClick={handleLogout}
          >
            <LogOut className="w-5 h-5 mr-3" />
            Logout
          </Button>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-50 glass-card border-b border-white/5">
        <div className="flex items-center justify-between p-4">
          <h2 className="text-xl font-bold gradient-text">ClaimGuard</h2>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <nav className="p-4 space-y-2 animate-fade-in">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 ${
                      isActive
                        ? "bg-primary/20 text-primary glow-effect"
                        : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
                    }`
                  }
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </NavLink>
              );
            })}
            <Button
              variant="glass"
              className="w-full justify-start mt-4"
              onClick={handleLogout}
            >
              <LogOut className="w-5 h-5 mr-3" />
              Logout
            </Button>
          </nav>
        )}
      </div>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 md:mt-20 pt-16 md:pt-0">
        {children}
      </main>
    </div>
  );
};

export default AppLayout;
