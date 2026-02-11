import React from 'react';
import { Code2, Image as ImageIcon, Wand2, Zap, LayoutDashboard, Database } from 'lucide-react';

const features = [
  {
    icon: ImageIcon,
    title: "Thumbnail Generator",
    desc: "Create click-worthy Roblox thumbnails with multi-reference support and style transfer.",
    color: "from-purple-500 to-pink-500"
  },
  {
    icon: Code2,
    title: "Luau Architect",
    desc: "Generate full game systems, debug complex scripts, and optimize for 60fps performance.",
    color: "from-blue-500 to-cyan-500"
  },
  {
    icon: Wand2,
    title: "Omnibox Assistant",
    desc: "Your co-pilot for monetization strategies, game loop design, and player retention.",
    color: "from-emerald-500 to-teal-500"
  }
];

const FeatureCards: React.FC = () => {
  return (
    <section className="relative z-10 max-w-7xl mx-auto px-6 py-20">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {features.map((feature, index) => (
          <div 
            key={index}
            className="group relative p-1 rounded-2xl bg-gradient-to-b from-white/10 to-transparent hover:from-white/20 transition-all duration-500 hover:-translate-y-2"
          >
            {/* Inner Card */}
            <div className="relative h-full bg-slate-950/80 backdrop-blur-xl rounded-xl p-8 border border-white/5 overflow-hidden">
              
              {/* Glow Effect on Hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
              
              {/* Icon */}
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 shadow-lg shadow-white/5 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-6 h-6 text-white" />
              </div>

              {/* Text */}
              <h3 className="text-xl font-semibold text-white mb-3 tracking-tight">{feature.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{feature.desc}</p>

              {/* Decorative Lines */}
              <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
            </div>
          </div>
        ))}
      </div>

      {/* Dashboard Preview Section (Brief) */}
      <div className="mt-32 text-center">
         <p className="text-blue-400 text-sm font-semibold uppercase tracking-widest mb-4">The Workflow</p>
         <h2 className="text-3xl md:text-5xl font-serif text-white mb-6">Build smarter, not harder.</h2>
         <p className="text-slate-400 max-w-2xl mx-auto mb-12">
            Experience a frictionless environment designed for the Roblox ecosystem. From asset management to script injection suggestions.
         </p>
         
         <div className="relative mx-auto max-w-5xl rounded-xl border border-white/10 bg-slate-900/50 p-2 shadow-2xl backdrop-blur-sm overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 via-transparent to-purple-500/10 opacity-50"></div>
            <img 
              src="https://picsum.photos/1200/600?grayscale" 
              alt="Dashboard Preview" 
              className="rounded-lg opacity-80 group-hover:opacity-100 transition-opacity duration-700"
            />
            
            {/* Floating Elements simulated */}
            <div className="absolute top-10 left-10 p-4 bg-slate-800/90 backdrop-blur border border-white/10 rounded-lg shadow-xl animate-float">
                <div className="flex items-center gap-3 mb-2">
                    <Database className="w-4 h-4 text-emerald-400" />
                    <span className="text-xs text-white font-mono">DataStore: PlayerData</span>
                </div>
                <div className="h-1.5 w-32 bg-slate-700 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-400 w-3/4"></div>
                </div>
            </div>

            <div className="absolute bottom-10 right-10 p-4 bg-slate-800/90 backdrop-blur border border-white/10 rounded-lg shadow-xl animate-float" style={{animationDelay: '1s'}}>
                <div className="flex items-center gap-3 mb-2">
                    <Zap className="w-4 h-4 text-yellow-400" />
                    <span className="text-xs text-white font-mono">Script: Optimization</span>
                </div>
                <div className="text-[10px] text-slate-400 font-mono">
                    local t = tick()<br/>
                    -- Optimized loop
                </div>
            </div>

         </div>
      </div>
    </section>
  );
};

export default FeatureCards;
