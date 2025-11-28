import React from 'react';
import { Activity, BarChart3, Users, LayoutDashboard, Menu } from 'lucide-react';

interface HeaderProps {
  currentView: string;
  onNavigate: (view: string) => void;
}

const Header: React.FC<HeaderProps> = ({ currentView, onNavigate }) => {
  const getLinkClass = (viewName: string) => {
    const baseClass = "flex items-center gap-2 transition-colors cursor-pointer";
    const activeClass = "text-bjorkloven-yellow";
    const inactiveClass = "text-gray-300 hover:text-bjorkloven-yellow";
    
    return `${baseClass} ${currentView === viewName ? activeClass : inactiveClass}`;
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-bjorkloven-border bg-bjorkloven-dark/95 backdrop-blur supports-[backdrop-filter]:bg-bjorkloven-dark/60">
      <div className="container mx-auto flex h-16 items-center px-4 md:px-6">
        <div className="flex items-center gap-2 mr-8 cursor-pointer" onClick={() => onNavigate('dashboard')}>
          <div className="h-8 w-8 bg-bjorkloven-green rounded-full flex items-center justify-center border-2 border-bjorkloven-yellow">
            <span className="text-bjorkloven-yellow font-bold text-lg">B</span>
          </div>
          <span className="hidden md:inline-block font-bold text-white tracking-tight">
            BJÖRKLÖVEN <span className="text-bjorkloven-yellow">ANALYTICS</span>
          </span>
        </div>
        
        <nav className="flex items-center space-x-6 text-sm font-medium">
          <button 
            onClick={() => onNavigate('dashboard')} 
            className={getLinkClass('dashboard')}
          >
            <LayoutDashboard className="h-4 w-4" />
            <span className="hidden sm:inline">Översikt</span>
          </button>
          <button 
            onClick={() => onNavigate('matches')} 
            className={getLinkClass('matches')}
          >
            <Activity className="h-4 w-4" />
            <span className="hidden sm:inline">Matcher</span>
          </button>
          <button 
            onClick={() => onNavigate('players')} 
            className={getLinkClass('players')}
          >
            <Users className="h-4 w-4" />
            <span className="hidden sm:inline">Spelare</span>
          </button>
          <button 
            onClick={() => onNavigate('analysis')} 
            className={getLinkClass('analysis')}
          >
            <BarChart3 className="h-4 w-4" />
            <span className="hidden sm:inline">Analys</span>
          </button>
        </nav>

        <div className="ml-auto flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2 text-xs text-gray-400 bg-black/20 px-3 py-1 rounded-full border border-white/10">
            <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
            Live Feed: Active
          </div>
          <button className="md:hidden text-white">
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;