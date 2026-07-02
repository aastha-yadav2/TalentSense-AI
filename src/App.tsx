import { useState, useEffect } from 'react';
import LandingPage from './pages/LandingPage';
import DashboardPage from './pages/DashboardPage';
import CandidatesPage from './pages/CandidatesPage';
import AiRankingPage from './pages/AiRankingPage';
import RecruiterInsightsPage from './pages/RecruiterInsightsPage';
import SubmissionPage from './pages/SubmissionPage';
import SettingsPage from './pages/SettingsPage';
import { 
  LayoutDashboard, 
  Users, 
  Layers, 
  LineChart, 
  FileCheck, 
  Settings, 
  LogOut,
  Brain,
  Sparkles,
  ArrowLeft,
  ChevronRight,
  Clock,
  ExternalLink
} from 'lucide-react';

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<string>('/');

  // Listen to simple back/forward or set up route synchronizer
  useEffect(() => {
    const handleLocationChange = () => {
      const path = window.location.pathname;
      if (path && path !== currentRoute) {
        setCurrentRoute(path);
      }
    };
    window.addEventListener('popstate', handleLocationChange);
    return () => window.removeEventListener('popstate', handleLocationChange);
  }, [currentRoute]);

  const navigateTo = (route: string) => {
    setCurrentRoute(route);
    window.history.pushState(null, '', route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (currentRoute === '/') {
    return <LandingPage onNavigate={navigateTo} />;
  }

  const navItems = [
    { label: 'Dashboard', route: '/dashboard', icon: LayoutDashboard },
    { label: 'Candidates', route: '/candidates', icon: Users },
    { label: 'AI Ranking', route: '/ranking', icon: Layers },
    { label: 'Recruiter Insights', route: '/insights', icon: LineChart },
    { label: 'Submission', route: '/submission', icon: FileCheck },
    { label: 'Settings', route: '/settings', icon: Settings },
  ];

  // Dynamic Page routing
  const renderContent = () => {
    switch (currentRoute) {
      case '/dashboard':
        return <DashboardPage onNavigate={navigateTo} />;
      case '/candidates':
        return <CandidatesPage />;
      case '/ranking':
        return <AiRankingPage />;
      case '/insights':
        return <RecruiterInsightsPage />;
      case '/submission':
        return <SubmissionPage />;
      case '/settings':
        return <SettingsPage />;
      default:
        return <DashboardPage onNavigate={navigateTo} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex text-slate-800 font-sans antialiased">
      {/* Sidebar Navigation */}
      <aside className="w-64 bg-slate-900 text-slate-400 flex flex-col justify-between border-r border-slate-800 shrink-0 select-none">
        <div>
          {/* Brand header */}
          <div className="px-6 py-6 border-b border-slate-800/60 flex items-center gap-3">
            <div className="w-9 h-9 bg-gradient-to-br from-[#2563EB] to-[#7C3AED] rounded-lg flex items-center justify-center text-white">
              <Brain className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <span className="text-base font-extrabold text-white tracking-tight block">TalentSense AI</span>
              <span className="text-[9px] text-[#7C3AED] font-bold uppercase tracking-wider block">Hackathon Portal</span>
            </div>
          </div>

          {/* Navigation Items */}
          <nav className="p-4 space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentRoute === item.route;
              return (
                <button
                  key={item.route}
                  onClick={() => navigateTo(item.route)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold tracking-wide transition-all duration-200 cursor-pointer ${
                    isActive 
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/15' 
                      : 'hover:bg-slate-800/60 hover:text-slate-200'
                  }`}
                >
                  <Icon className={`w-4.5 h-4.5 shrink-0 ${isActive ? 'text-white' : 'text-slate-500 group-hover:text-slate-300'}`} />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-slate-800/60">
          <button 
            onClick={() => navigateTo('/')}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold text-slate-400 hover:bg-slate-800/60 hover:text-slate-200 transition-all cursor-pointer"
          >
            <LogOut className="w-4.5 h-4.5 text-slate-500" />
            Back to Home
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Top Navbar */}
        <header className="h-16 bg-white border-b border-slate-200/80 px-8 flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => navigateTo('/')}
              className="p-1.5 rounded-lg border border-slate-200/60 hover:bg-slate-50 text-slate-500 hover:text-slate-800 transition-all flex items-center gap-1 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="text-[10px] font-bold uppercase tracking-wider pr-1 hidden sm:inline">Home</span>
            </button>
            <div className="h-5 w-px bg-slate-200" />
            <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider">
              {navItems.find(i => i.route === currentRoute)?.label || 'Portal'}
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1 bg-amber-50 border border-amber-100 rounded-full text-amber-700">
              <Clock className="w-3.5 h-3.5" />
              <span className="text-[10px] font-bold uppercase tracking-widest">Active Pipeline Live</span>
            </div>
            <div className="h-5 w-px bg-slate-200" />
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-slate-200 border border-slate-300 flex items-center justify-center font-bold text-xs text-slate-600">
                YA
              </div>
              <span className="text-xs font-semibold text-slate-700 hidden sm:inline">yadavaastha00@gmail.com</span>
            </div>
          </div>
        </header>

        {/* Dynamic Page Router Area */}
        <div className="flex-1 overflow-y-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}
