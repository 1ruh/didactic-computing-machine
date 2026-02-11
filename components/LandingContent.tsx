import React, { useEffect, useRef } from 'react';
import { Palette, Image as ImageIcon, Wand2, Zap, Layers, ArrowUpRight, Aperture, Box, Monitor } from 'lucide-react';

const BentoGridItem: React.FC<{ 
    title: string; 
    desc: string; 
    icon: any; 
    className?: string;
    children?: React.ReactNode 
}> = ({ title, desc, icon: Icon, className = "", children }) => (
    <div className={`group relative overflow-hidden rounded-[2rem] bg-[#0A0A0A] border border-white/5 p-10 hover:border-white/10 transition-all duration-700 hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.5)] ${className}`}>
        {/* Subtle Gradient Overlay on Hover */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>
        
        <div className="relative z-10 h-full flex flex-col">
            <div className="flex items-start justify-between mb-6">
                <div className="w-12 h-12 rounded-2xl bg-white/[0.03] flex items-center justify-center border border-white/5 text-white group-hover:scale-110 transition-transform duration-500">
                    <Icon size={22} />
                </div>
                <ArrowUpRight size={20} className="text-gray-700 group-hover:text-white transition-colors opacity-0 group-hover:opacity-100" />
            </div>
            
            <h3 className="text-2xl font-semibold text-white mb-3 tracking-tight">{title}</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-8 max-w-[90%] font-light">{desc}</p>
            
            {children && <div className="mt-auto pt-4">{children}</div>}
        </div>
    </div>
);

const LandingContent: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-reveal');
            }
        });
    }, { threshold: 0.1 });

    const elements = document.querySelectorAll('.scroll-reveal');
    elements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative z-10 w-full bg-[#030303] pb-32">
        
        {/* Bento Grid Features */}
        <div className="max-w-7xl mx-auto px-6 mb-40">
             <div className="text-center mb-24 scroll-reveal opacity-0">
                <h2 className="text-4xl md:text-6xl font-semibold text-white mb-8 tracking-tight">Game art <br/> <span className="text-gray-600">reimagined.</span></h2>
                <p className="text-gray-400 max-w-2xl mx-auto text-lg font-light">Stop struggling with Blender. RoFlex creates professional Roblox GFX, Icons, and Thumbnails instantly.</p>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-6 gap-6 h-auto md:h-[650px]">
                {/* Large Left Card - Composition */}
                <BentoGridItem 
                    title="Smart Composition" 
                    desc="AI that understands the Rule of Thirds and high-CTR layouts. Perfectly positions characters and text for maximum engagement." 
                    icon={Aperture}
                    className="md:col-span-4 md:row-span-2 scroll-reveal opacity-0"
                >
                    <div className="relative w-full h-full min-h-[240px] bg-[#050505] rounded-xl border border-white/10 p-5 font-mono text-xs overflow-hidden shadow-2xl group-hover:border-white/20 transition-colors">
                        <div className="absolute top-0 left-0 right-0 h-10 bg-white/[0.02] border-b border-white/5 flex items-center px-4 gap-2">
                            <span className="text-gray-500">Composition_Layer_Stack</span>
                        </div>
                        <div className="mt-10 space-y-2 text-gray-500 leading-relaxed">
                             <div className="flex items-center gap-3 p-2 bg-white/[0.03] rounded border border-white/5">
                                 <Monitor size={14} className="text-blue-400" />
                                 <span className="text-gray-300">Background: Cyberpunk City</span>
                                 <span className="ml-auto text-[10px] text-gray-600">Blur: 10px</span>
                             </div>
                             <div className="flex items-center gap-3 p-2 bg-white/[0.03] rounded border border-white/5">
                                 <Box size={14} className="text-purple-400" />
                                 <span className="text-gray-300">Subject: R15 Blocky Avatar</span>
                                 <span className="ml-auto text-[10px] text-gray-600">Pose: Action</span>
                             </div>
                             <div className="flex items-center gap-3 p-2 bg-white/[0.03] rounded border border-white/5">
                                 <Zap size={14} className="text-yellow-400" />
                                 <span className="text-gray-300">Effect: Rim Light (SunRay)</span>
                                 <span className="ml-auto text-[10px] text-gray-600">Intensity: 0.8</span>
                             </div>
                             <div className="flex items-center gap-3 p-2 bg-white/[0.03] rounded border border-white/5">
                                 <Layers size={14} className="text-green-400" />
                                 <span className="text-gray-300">Overlay: Vignette</span>
                                 <span className="ml-auto text-[10px] text-gray-600">Opacity: 20%</span>
                             </div>
                        </div>
                    </div>
                </BentoGridItem>

                {/* Right Top - Style Transfer */}
                <BentoGridItem 
                    title="Style Match" 
                    desc="Upload a reference and instantly replicate the lighting and mood." 
                    icon={Palette}
                    className="md:col-span-2 md:row-span-1 scroll-reveal opacity-0"
                />

                {/* Right Bottom - Variations */}
                <BentoGridItem 
                    title="Rapid Variations" 
                    desc="Generate 10 icon variations in seconds. Test what converts." 
                    icon={Layers}
                    className="md:col-span-2 md:row-span-1 scroll-reveal opacity-0"
                />
             </div>
        </div>

        {/* Parallax / Depth Section */}
        <div className="relative py-40 border-t border-white/5 bg-[#050505] overflow-hidden">
             
             <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-24">
                 <div className="flex-1 scroll-reveal opacity-0 z-10">
                     <div className="inline-block px-4 py-1.5 mb-8 text-xs font-mono text-white bg-white/5 border border-white/10 rounded-full tracking-widest uppercase">Visuals 2.0</div>
                     <h2 className="text-5xl md:text-7xl font-semibold text-white mb-8 tracking-tighter">Pixel perfect <br/> <span className="text-gray-600">every time.</span></h2>
                     <p className="text-gray-400 text-lg leading-relaxed mb-10 font-light">
                         RoFlex understands the Roblox aesthetic. From "Future" lighting technology to classic blocky rigs, it generates assets that look native to the platform but polished like a studio render.
                     </p>
                     
                     <ul className="space-y-6">
                         {[
                             "Automatic R15/R6 Rig Styling",
                             "High-resolution 4K Upscaling",
                             "Material-aware rendering (Neon, Plastic)"
                         ].map((item, i) => (
                             <li key={i} className="flex items-center gap-4 text-gray-300 group">
                                 <div className="w-6 h-6 rounded-full bg-white/5 flex items-center justify-center border border-white/10 group-hover:bg-white group-hover:text-black transition-all">
                                     <ArrowUpRight size={12} />
                                 </div>
                                 {item}
                             </li>
                         ))}
                     </ul>
                 </div>

                 {/* Simulated 3D Card Stack */}
                 <div className="flex-1 relative h-[600px] w-full flex items-center justify-center perspective-[2000px] scroll-reveal opacity-0">
                      {/* Glow behind */}
                      <div className="absolute inset-0 bg-purple-500/10 blur-[100px] rounded-full"></div>

                      {/* Card 3 (Back) */}
                      <div className="absolute w-[70%] h-[350px] bg-[#0A0A0A] border border-white/5 rounded-3xl shadow-2xl transform -translate-y-24 translate-z-[-200px] scale-90 opacity-30 animate-float-delayed"></div>
                      
                      {/* Card 2 (Middle) */}
                      <div className="absolute w-[80%] h-[380px] bg-[#0F0F0F] border border-white/5 rounded-3xl shadow-2xl transform -translate-y-12 translate-z-[-100px] scale-95 opacity-60 animate-float backdrop-blur-xl">
                          <div className="p-8 flex items-center justify-center h-full">
                              <ImageIcon size={64} className="text-white/20" />
                          </div>
                      </div>

                      {/* Card 1 (Front) */}
                      <div className="absolute w-[90%] h-[420px] bg-[#141414] border border-white/10 rounded-3xl shadow-[0_50px_100px_-20px_rgba(0,0,0,0.7)] flex flex-col overflow-hidden animate-float z-20 ring-1 ring-white/5">
                          <div className="h-14 border-b border-white/5 bg-[#1A1A1A]/50 flex items-center px-6 gap-3 backdrop-blur-md">
                              <div className="w-3 h-3 rounded-full bg-[#2A2A2A]"></div>
                              <div className="w-3 h-3 rounded-full bg-[#2A2A2A]"></div>
                              <div className="ml-auto text-xs text-gray-500 font-mono bg-black/30 px-3 py-1 rounded-full border border-white/5">Tycoon_Thumb_v4.png</div>
                          </div>
                          <div className="p-8 flex items-center justify-center h-full bg-gradient-to-br from-purple-900/20 to-blue-900/20">
                              <div className="text-center">
                                  <Wand2 size={48} className="mx-auto text-white mb-4" />
                                  <p className="text-gray-400 text-sm">Rendering High Fidelity GFX...</p>
                              </div>
                          </div>
                          {/* Floating Badge */}
                          <div className="absolute bottom-8 right-8 px-5 py-2.5 bg-white text-black text-xs font-bold rounded-full shadow-2xl flex items-center gap-2 transform hover:scale-105 transition-transform cursor-default">
                              <Zap size={14} className="fill-current" />
                              Ready
                          </div>
                      </div>
                 </div>
             </div>
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center px-6 relative overflow-hidden py-20">
            <h2 className="text-[12vw] font-bold text-white/[0.03] tracking-tighter select-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                CREATE
            </h2>
            <div className="relative z-10">
                <p className="text-2xl text-white mb-10 font-medium tracking-tight">Your game deserves iconic art.</p>
                <button className="bg-white text-black px-10 py-5 rounded-full font-bold text-lg hover:bg-gray-100 transition-all shadow-[0_0_40px_rgba(255,255,255,0.2)] hover:shadow-[0_0_80px_rgba(255,255,255,0.4)] hover:-translate-y-1 active:scale-95">
                    Start Designing
                </button>
            </div>
        </div>
    </section>
  );
};

export default LandingContent;