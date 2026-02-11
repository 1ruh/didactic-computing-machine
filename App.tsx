import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import LandingContent from './components/LandingContent';
import Dashboard from './components/Dashboard';
import AuthModal from './components/AuthModal';
import { authService } from './services/authService';
import { User } from './types';

const App: React.FC = () => {
  const [view, setView] = useState<'landing' | 'dashboard'>('landing');
  const [showAuth, setShowAuth] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  // Check for stored session on mount
  useEffect(() => {
    const currentUser = authService.getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
      setView('dashboard');
    }
  }, []);

  const handleLoginSuccess = (loggedInUser: User) => {
    setUser(loggedInUser);
    setShowAuth(false);
    setView('dashboard');
  };

  const handleLogout = () => {
    authService.logout();
    setUser(null);
    setView('landing');
  };

  return (
    <div className="min-h-screen bg-background font-sans text-gray-50 selection:bg-white/20">
      
      {view === 'landing' && (
        <>
          <Navbar 
            onLogin={() => setShowAuth(true)} 
            isLoggedIn={false} 
            onLogout={() => {}} 
          />
          <main className="relative">
            <Hero onGetStarted={() => setShowAuth(true)} />
            <LandingContent />
            
            {/* Footer */}
            <footer className="border-t border-white/5 py-12 bg-black">
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
                    <div className="col-span-2 md:col-span-1">
                        <h4 className="text-white font-bold mb-4">RoFlex AI</h4>
                        <p className="text-gray-500 text-sm">Empowering the next generation of Roblox creators with generative intelligence.</p>
                    </div>
                    <div>
                        <h4 className="text-white font-bold mb-4">Product</h4>
                        <ul className="space-y-2 text-sm text-gray-500">
                            <li className="hover:text-white cursor-pointer transition-colors">Features</li>
                            <li className="hover:text-white cursor-pointer transition-colors">Pricing</li>
                            <li className="hover:text-white cursor-pointer transition-colors">Changelog</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-white font-bold mb-4">Resources</h4>
                        <ul className="space-y-2 text-sm text-gray-500">
                            <li className="hover:text-white cursor-pointer transition-colors">Documentation</li>
                            <li className="hover:text-white cursor-pointer transition-colors">Community</li>
                            <li className="hover:text-white cursor-pointer transition-colors">API</li>
                        </ul>
                    </div>
                     <div>
                        <h4 className="text-white font-bold mb-4">Legal</h4>
                        <ul className="space-y-2 text-sm text-gray-500">
                            <li className="hover:text-white cursor-pointer transition-colors">Privacy</li>
                            <li className="hover:text-white cursor-pointer transition-colors">Terms</li>
                        </ul>
                    </div>
                </div>
            </footer>
          </main>
        </>
      )}

      {view === 'dashboard' && user && (
        <Dashboard user={user} onLogout={handleLogout} />
      )}

      {showAuth && (
        <AuthModal 
            onClose={() => setShowAuth(false)} 
            onSuccess={handleLoginSuccess} 
        />
      )}
    </div>
  );
};

export default App;
