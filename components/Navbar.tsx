import React from 'react';
import { Bell, User as UserIcon, Menu } from 'lucide-react';

interface NavbarProps {
  onLogin: () => void;
  isLoggedIn: boolean;
  user?: { name: string } | null;
  onLogout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onLogin, isLoggedIn, user, onLogout }) => {
  return (
    <div className="fixed top-8 left-0 right-0 z-50 flex justify-center px-6 pointer-events-none">
        <nav
          className={`glass-pill rounded-full transition-all duration-500 ease-out flex items-center justify-between pointer-events-auto
            ${isLoggedIn ? 'w-full max-w-7xl px-4 py-2.5' : 'w-full max-w-3xl px-4 py-2.5'}
          `}
        >
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer group pr-4">
            <svg 
              width="32" 
              height="32" 
              viewBox="0 0 256 256" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
              className="transition-transform group-hover:scale-105 shadow-[0_0_15px_rgba(255,255,255,0.3)] rounded-xl"
            >
              <rect x="16" y="16" width="224" height="224" rx="48" fill="black"/>
              <rect x="48" y="48" width="160" height="160" rx="32" stroke="white" strokeWidth="10"/>
              <path d="M108 88L168 128L108 168V88Z" fill="white"/>
              <circle cx="176" cy="80" r="8" fill="white"/>
              <circle cx="196" cy="104" r="6" fill="white"/>
              <circle cx="176" cy="176" r="6" fill="white"/>
            </svg>
            {!isLoggedIn && (
                <span className="text-sm font-bold tracking-wide text-white group-hover:text-gray-200 transition-colors">
                RoFlex
                </span>
            )}
          </div>

          {/* Desktop Links - Centered if not logged in */}
          {!isLoggedIn && (
            <div className="hidden md:flex items-center gap-8 text-xs font-medium text-gray-400">
              <a href="#" className="hover:text-white transition-colors duration-200">Features</a>
              <a href="#" className="hover:text-white transition-colors duration-200">Showcase</a>
              <a href="#" className="hover:text-white transition-colors duration-200">Pricing</a>
            </div>
          )}

          {/* Auth / Profile */}
          <div className="flex items-center gap-2">
            {isLoggedIn ? (
              <>
                <button className="relative p-2 text-gray-400 hover:text-white transition-colors rounded-full hover:bg-white/5">
                  <Bell className="w-4 h-4" />
                  <span className="absolute top-2 right-2.5 w-1 h-1 bg-red-500 rounded-full shadow-[0_0_5px_red]"></span>
                </button>
                <div className="pl-2 border-l border-white/10" onClick={onLogout}>
                   <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-gray-700 to-gray-600 flex items-center justify-center text-[10px] font-bold text-white border border-white/10 ring-2 ring-transparent hover:ring-white/20 transition-all cursor-pointer shadow-lg">
                      {user?.name?.[0] || 'D'}
                   </div>
                </div>
              </>
            ) : (
              <div className="flex items-center gap-3">
                 <button 
                  onClick={onLogin}
                  className="hidden md:block text-xs font-medium text-gray-300 hover:text-white transition-colors px-2"
                 >
                   Log in
                 </button>
                 <button
                  onClick={onLogin}
                  className="text-xs font-bold bg-white text-black px-4 py-2 rounded-full hover:bg-gray-200 transition-all shadow-[0_0_15px_rgba(255,255,255,0.1)] hover:shadow-[0_0_25px_rgba(255,255,255,0.3)]"
                 >
                   Get Started
                 </button>
              </div>
            )}
          </div>
        </nav>
    </div>
  );
};

export default Navbar;