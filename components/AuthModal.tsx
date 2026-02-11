import React, { useState } from 'react';
import { X, Github, Mail, Loader2, AlertCircle, ArrowRight, Lock, User as UserIcon } from 'lucide-react';
import { authService } from '../services/authService';
import { User } from '../types';

interface AuthModalProps {
  onClose: () => void;
  onSuccess: (user: User) => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ onClose, onSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      if (isLogin) {
        if (!formData.email || !formData.password) throw new Error("Please enter your email and password");
        const user = await authService.login(formData.email, formData.password);
        onSuccess(user);
      } else {
        if (!formData.name || !formData.email || !formData.password) throw new Error("Please fill in all fields");
        if (formData.password.length < 6) throw new Error("Password must be at least 6 characters");
        if (!formData.email.includes('@')) throw new Error("Please enter a valid email address");
        
        const user = await authService.signup(formData.name, formData.email, formData.password);
        onSuccess(user);
      }
    } catch (err: any) {
      setError(err.message || "Authentication failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const switchMode = () => {
      setIsLogin(!isLogin);
      setError(null);
      setFormData({ name: '', email: '', password: '' });
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md transition-opacity duration-300" onClick={onClose}></div>
      
      <div className="relative bg-[#090909] border border-white/10 rounded-3xl w-full max-w-md p-8 shadow-2xl animate-reveal ring-1 ring-white/5 overflow-hidden group">
        
        {/* Ambient background glow */}
        <div className="absolute -top-20 -right-20 w-60 h-60 bg-blue-500/10 blur-[80px] rounded-full pointer-events-none"></div>
        <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-purple-500/10 blur-[80px] rounded-full pointer-events-none"></div>

        <button 
            onClick={onClose}
            className="absolute top-5 right-5 text-gray-500 hover:text-white transition-colors p-1 hover:bg-white/10 rounded-full"
        >
            <X size={20} />
        </button>

        <div className="text-center mb-8 relative z-10">
            <h2 className="text-3xl font-semibold text-white mb-2 tracking-tight">
                {isLogin ? 'Welcome Back' : 'Join RoFlex'}
            </h2>
            <p className="text-gray-500 text-sm">
                {isLogin ? 'Enter your credentials to access your designs.' : 'Create an account to start generating assets.'}
            </p>
        </div>

        {error && (
            <div className="mb-6 bg-red-500/10 border border-red-500/20 text-red-400 p-3 rounded-xl flex items-center gap-3 text-xs animate-shake">
                <AlertCircle size={16} className="shrink-0" />
                <span>{error}</span>
            </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
            {!isLogin && (
                <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-bold text-gray-500 tracking-wider ml-1">Full Name</label>
                    <div className="relative">
                        <UserIcon className="absolute left-4 top-3.5 text-gray-600" size={16} />
                        <input 
                            name="name"
                            type="text" 
                            value={formData.name}
                            onChange={handleChange}
                            className="w-full bg-[#121212] border border-white/5 rounded-xl py-3 pl-11 pr-4 text-white focus:border-white/20 focus:ring-1 focus:ring-white/20 outline-none transition-all placeholder-gray-700 text-sm"
                            placeholder="Roblox Dev"
                        />
                    </div>
                </div>
            )}
            
            <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-bold text-gray-500 tracking-wider ml-1">Email Address</label>
                <div className="relative">
                    <Mail className="absolute left-4 top-3.5 text-gray-600" size={16} />
                    <input 
                        name="email"
                        type="email" 
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full bg-[#121212] border border-white/5 rounded-xl py-3 pl-11 pr-4 text-white focus:border-white/20 focus:ring-1 focus:ring-white/20 outline-none transition-all placeholder-gray-700 text-sm"
                        placeholder="dev@roblox.com"
                    />
                </div>
            </div>

             <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-bold text-gray-500 tracking-wider ml-1">Password</label>
                <div className="relative">
                    <Lock className="absolute left-4 top-3.5 text-gray-600" size={16} />
                    <input 
                        name="password"
                        type="password" 
                        value={formData.password}
                        onChange={handleChange}
                        className="w-full bg-[#121212] border border-white/5 rounded-xl py-3 pl-11 pr-4 text-white focus:border-white/20 focus:ring-1 focus:ring-white/20 outline-none transition-all placeholder-gray-700 text-sm"
                        placeholder="••••••••"
                    />
                </div>
            </div>

            <button 
                type="submit"
                disabled={loading}
                className="w-full bg-white text-black hover:bg-gray-200 rounded-xl p-3.5 font-semibold transition-all mt-6 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed group/btn shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_25px_rgba(255,255,255,0.2)]"
            >
                {loading ? (
                    <Loader2 className="animate-spin" size={18} />
                ) : (
                    <>
                        <span>{isLogin ? 'Sign In' : 'Create Account'}</span>
                        <ArrowRight size={16} className="transition-transform group-hover/btn:translate-x-1" />
                    </>
                )}
            </button>
        </form>

        <div className="flex items-center gap-4 my-6 opacity-50">
            <div className="h-[1px] flex-1 bg-white/10"></div>
            <span className="text-[10px] uppercase text-gray-500">or continue with</span>
            <div className="h-[1px] flex-1 bg-white/10"></div>
        </div>

        <button 
            type="button"
            className="w-full bg-[#151515] hover:bg-[#1A1A1A] border border-white/5 hover:border-white/10 text-gray-300 hover:text-white rounded-xl p-3 flex items-center justify-center gap-3 transition-all text-sm font-medium mb-6"
        >
            <Github size={18} />
            <span>GitHub</span>
        </button>

        <div className="text-center">
            <p className="text-xs text-gray-500">
                {isLogin ? "Don't have an account? " : "Already have an account? "}
                <button 
                    onClick={switchMode}
                    className="text-white hover:underline transition-all font-medium"
                >
                    {isLogin ? 'Sign up' : 'Log in'}
                </button>
            </p>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
