import * as React from "react";
import { 
  LayoutDashboard, 
  BarChart3, 
  Search, 
  Users, 
  ShieldCheck, 
  Settings, 
  Menu,
  TrendingUp,
  Activity,
  LogOut,
  Bell,
  Sun,
  Moon
} from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "./ui/dropdown-menu";
import { Separator } from "./ui/separator";
import { motion, AnimatePresence } from "motion/react";
import { useAuth } from "./auth-context";

interface SidebarItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick?: () => void;
}

const SidebarItem = ({ icon, label, active, onClick }: SidebarItemProps) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
      active 
        ? "bg-primary text-primary-foreground font-medium shadow-sm" 
        : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
    }`}
  >
    {icon}
    <span className="text-sm">{label}</span>
  </button>
);

export function MainLayout({ 
  children, 
  activeTab, 
  onNav 
}: { 
  children: React.ReactNode, 
  activeTab: string, 
  onNav: (tab: string) => void 
}) {
  const { user, logout } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(true);
  const [darkMode, setDarkMode] = React.useState(false);

  const handleTabClick = (tab: string) => {
    onNav(tab);
  };

  React.useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden font-sans">
      {/* Sidebar */}
      <AnimatePresence mode="wait">
        {isSidebarOpen && (
          <motion.aside 
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 240, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            className="border-right bg-card flex flex-col h-full border-r"
          >
            <div className="p-6 flex items-center gap-2 cursor-pointer" onClick={() => handleTabClick("Dashboard")}>
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <TrendingUp className="text-white w-5 h-5" />
              </div>
              <span className="font-display font-bold text-xl tracking-tight">Nifty100</span>
            </div>

            <div className="flex-1 px-4 space-y-1">
              <SidebarItem 
                icon={<LayoutDashboard size={18} />} 
                label="Dashboard" 
                active={activeTab === "Dashboard"} 
                onClick={() => handleTabClick("Dashboard")}
              />
              <SidebarItem 
                icon={<BarChart3 size={18} />} 
                label="Screener" 
                active={activeTab === "Screener"}
                onClick={() => handleTabClick("Screener")}
              />
              <SidebarItem 
                icon={<Users size={18} />} 
                label="Peer Comparison" 
                active={activeTab === "Peer Comparison"}
                onClick={() => handleTabClick("Peer Comparison")}
              />
              <SidebarItem 
                icon={<ShieldCheck size={18} />} 
                label="Partner API" 
                active={activeTab === "Partner API"}
                onClick={() => handleTabClick("Partner API")}
              />
            </div>

            <div className="p-4 mt-auto space-y-1">
              <Separator className="mb-4" />
              <SidebarItem icon={<Settings size={18} />} label="Settings" />
              <SidebarItem 
                icon={<LogOut size={18} />} 
                label="Logout" 
                onClick={logout}
              />
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-16 border-b flex items-center justify-between px-6 bg-card/50 backdrop-blur-sm z-10">
          <div className="flex items-center gap-4 flex-1">
            <Button variant="ghost" size="icon" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
              <Menu size={20} />
            </Button>
            <div className="relative w-full max-w-md hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
              <Input 
                placeholder="Search companies, sectors, metrics..." 
                className="pl-10 bg-muted/50 border-none focus-visible:ring-1"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={() => setDarkMode(!darkMode)}>
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </Button>
            <Button variant="ghost" size="icon" className="relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-brand-red rounded-full"></span>
            </Button>
            <Separator orientation="vertical" className="h-6 mx-2" />
            <div className="flex items-center gap-3 pl-2">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-medium">{user && 'isGuest' in user ? 'Guest Partner' : (user as any)?.displayName || 'Finance Partner'}</p>
                <p className="text-xs text-muted-foreground">{user && 'isGuest' in user ? 'Limited Access' : 'Pro Account'}</p>
              </div>
              <div className="w-8 h-8 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center font-bold text-primary uppercase">
                {user && 'isGuest' in user ? 'G' : (user as any)?.displayName?.[0] || 'P'}
              </div>
            </div>
          </div>
        </header>

        {/* Live Ticker */}
        <div className="bg-brand-dark text-white h-10 flex items-center overflow-hidden whitespace-nowrap border-y">
            <div className="flex gap-8 animate-infinite-scroll py-2 px-4">
               {["RELIANCE +1.2%", "TCS -0.4%", "HDFCBANK +2.1%", "INFY +0.8%", "ICICIBANK +1.5%", "HINDUNILVR -0.2%", "ITC +3.4%"].map((ticker, idx) => (
                 <div key={idx} className="flex items-center gap-2 text-xs font-mono">
                    <Activity size={12} className={ticker.includes('+') ? "text-brand-green" : "text-brand-red"} />
                    {ticker}
                 </div>
               ))}
            </div>
        </div>

        {/* Page Content */}
        <div className="flex-1 overflow-y-auto bg-background/50">
          {children}
        </div>
      </main>
    </div>
  );
}
