import React, { useState, useEffect } from 'react';
import { ArrowRight, Command, Zap } from 'lucide-react';

interface HeroProps {
    onGetStarted: () => void;
}

const Hero: React.FC<HeroProps> = ({ onGetStarted }) => {
  const [placeholder, setPlaceholder] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    const handleTyping = () => {
      const texts = [
        "Generate a viral simulator icon...",
        "Create a tycoon thumbnail with neon lights...",
        "Render a blocky anime character...",
        "Design a game pass badge in gold..."
      ];
      const i = loopNum % texts.length;
      const currentText = texts[i];

      if (isDeleting) {
        setPlaceholder(currentText.substring(0, placeholder.length - 1));
        setTypingSpeed(40);
      } else {
        setPlaceholder(currentText.substring(0, placeholder.length + 1));
        setTypingSpeed(80);
      }

      if (!isDeleting && placeholder === currentText) {
        setTimeout(() => setIsDeleting(true), 2500);
      } else if (isDeleting && placeholder === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [placeholder, isDeleting, loopNum, typingSpeed]);

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center pt-32 pb-20 overflow-hidden bg-[#030303]">
      
      {/* Cinematic Lighting */}
      <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[1200px] h-[600px] bg-white/[0.04] blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-[-20%] left-0 w-[800px] h-[600px] bg-blue-500/[0.03] blur-[150px] rounded-full pointer-events-none"></div>
      <div className="absolute top-[20%] right-[-10%] w-[600px] h-[600px] bg-purple-500/[0.03] blur-[150px] rounded-full pointer-events-none"></div>
      
      {/* Grid */}
      <div className="absolute inset-0 bg-background pointer-events-none">
        <div className="absolute inset-0 hero-grid opacity-30 mix-blend-overlay"></div>
      </div>

      <div className="relative z-10 text-center max-w-5xl mx-auto px-6">
        
        {/* Headline */}
        <h1 className="text-6xl md:text-9xl font-semibold tracking-tighter mb-8 leading-[0.95] text-white animate-slide-up" style={{ animationDelay: '0.1s' }}>
          Design Iconic <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-b from-gray-400 to-gray-800">Assets.</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed font-light animate-slide-up" style={{ animationDelay: '0.2s' }}>
          The AI artist architected for <span className="text-white font-medium">Roblox</span>. 
          Generate high-CTR thumbnails, game icons, and GFX renders instantly.
        </p>

        {/* Interactive Omnibox */}
        <div className="w-full max-w-3xl mx-auto relative group animate-slide-up perspective-[1000px]" style={{ animationDelay: '0.3s' }}>
          {/* Outer Glow */}
          <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 via-blue-400 to-purple-600 rounded-2xl blur opacity-10 group-hover:opacity-30 transition duration-1000"></div>
          
          <div className="relative flex items-center bg-[#080808] border border-white/10 rounded-2xl p-2 shadow-2xl overflow-hidden ring-1 ring-white/5 group-hover:ring-white/10 transition-all backdrop-blur-xl">
            <input 
              type="text" 
              readOnly
              value={placeholder}
              className="flex-1 bg-transparent border-none outline-none text-white placeholder-gray-600 px-5 py-4 text-lg font-light font-mono tracking-wide min-w-0"
            />
            <div className="pr-1">
                <button 
                    onClick={onGetStarted}
                    className="fly-button"
                >
                    <div className="svg-wrapper-1">
                        <div className="svg-wrapper">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            width="24"
                            height="24"
                        >
                            <path fill="none" d="M0 0h24v24H0z"></path>
                            <path
                            fill="currentColor"
                            d="M1.946 9.315c-.522-.174-.527-.455.01-.634l19.087-6.362c.529-.176.832.12.684.638l-5.454 19.086c-.15.529-.455.547-.679.045L12 14l6-8-8 6-8.054-2.685z"
                            ></path>
                        </svg>
                        </div>
                    </div>
                    <span>Design</span>
                </button>
            </div>
          </div>
          
          {/* Tags */}
          <div className="flex flex-wrap justify-center gap-3 mt-8">
             {['Game Icons', 'Thumbnails', 'Game Passes', 'UI Assets'].map((tag, i) => (
                 <span key={tag} className="text-xs font-medium tracking-wider text-gray-500 bg-white/[0.03] border border-white/5 px-4 py-1.5 rounded-full uppercase hover:border-white/20 hover:text-white hover:bg-white/[0.05] transition-all cursor-default backdrop-blur-sm">
                    {tag}
                 </span>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;