import React from 'react';
import { Link } from 'react-router-dom';

const Badge = ({ text, className = "", isGradient = false }) => (
  <div className={`absolute px-4 py-2 rounded-full text-[10px] md:text-sm font-bold shadow-2xl transition-transform hover:scale-110 whitespace-nowrap ${isGradient ? 'bg-gradient-to-r from-[#00d2ff] to-[#3a7bd5] text-white' : 'bg-[#1a1a1a] text-gray-300 border border-white/10'} ${className}`}>
    {text}
  </div>
);

const FinalCTA = () => {
  return (
    <section className="w-full py-24 pb-32 px-6 bg-white relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>

      <div className="max-w-[1200px] mx-auto relative">
        <div className="bg-[#111] rounded-[3rem] p-12 md:p-24 text-center relative overflow-hidden group">
          
          {/* Background Particles/Stars */}
          <div className="absolute inset-0 opacity-30">
            {[...Array(20)].map((_, i) => (
              <div 
                key={i}
                className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
                style={{ 
                  top: `${Math.random() * 100}%`, 
                  left: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 5}s`,
                  opacity: Math.random()
                }}
              />
            ))}
          </div>

          {/* Glowing Background Glows */}
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-[#00d2ff]/20 blur-[100px] rounded-full group-hover:bg-[#00d2ff]/30 transition-colors duration-700"></div>
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-[#3a7bd5]/20 blur-[100px] rounded-full group-hover:bg-[#3a7bd5]/30 transition-colors duration-700"></div>

          {/* Content */}
          <div className="relative z-20">
            <h2 className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tight">
              Ready to <span className="text-gradient">Level Up?</span>
            </h2>
            <p className="text-gray-400 text-lg md:text-xl font-medium max-w-2xl mx-auto leading-relaxed mb-12">
              Whether it's a one-off edit or a full channel transformation, <br className="hidden md:block" /> we're ready when you are. Let's talk ideas.
            </p>

            <Link to="/contact" className="inline-flex items-center gap-4 bg-white text-black px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-all hover:scale-105 shadow-[0_20px_40px_rgba(255,255,255,0.1)] group/btn">
              Book a Call 
              <div className="w-10 h-10 bg-gradient-to-r from-[#00d2ff] to-[#3a7bd5] rounded-full flex items-center justify-center transition-transform group-hover/btn:translate-x-1">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
            </Link>
          </div>

          {/* Floating Badges */}
          <Badge text="From meh to wow! ✨" className="left-[5%] bottom-[20%] -rotate-12" />
          <Badge text="No Editor? No Problem" className="left-[15%] bottom-[10%] rotate-2" isGradient={true} />
          <Badge text="Watch Time Wins 📈" className="right-[30%] bottom-[12%] rotate-12" />
          <Badge text="Conversion Boost 🔥" className="right-[15%] bottom-[8%] -rotate-2" isGradient={true} />
          <Badge text="Low Views? Fixed 🎬" className="right-[5%] bottom-[25%] rotate-6" />

        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
