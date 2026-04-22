import React, { useEffect, useRef } from 'react';

const Unforgettable = () => {
  const containerRef = useRef(null);
  const clipRef = useRef(null);
  const upperRef = useRef(null);
  const lowerRef = useRef(null);
  const upperRevealRef = useRef(null);
  const lowerRevealRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current || !clipRef.current) return;
      
      const rect = containerRef.current.getBoundingClientRect();
      const scrollProgress = Math.max(0, Math.min(1, -rect.top / rect.height));
      
      // Scale circle from 0 to 150vmax
      const radius = scrollProgress * 150;
      clipRef.current.style.clipPath = `circle(${radius}vmax at center)`;

      // Fade in upper and lower parts
      const opacity = Math.max(0, Math.min(0.4, scrollProgress * 2)); // Fade to 0.4 opacity
      if (upperRef.current) upperRef.current.style.opacity = opacity;
      if (lowerRef.current) lowerRef.current.style.opacity = opacity;
      if (upperRevealRef.current) upperRevealRef.current.style.opacity = opacity;
      if (lowerRevealRef.current) lowerRevealRef.current.style.opacity = opacity;
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section ref={containerRef} className="relative h-[200vh] bg-[#111] z-30">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center bg-grain">
        
        {/* Base Layer (Solid Cyan) */}
        <div className="flex flex-col items-center justify-center gap-2 z-0">
          <h2 ref={upperRef} className="font-impact text-[10vw] tracking-tighter leading-none whitespace-nowrap text-[#00d2ff] opacity-0 transition-opacity duration-300">
            YOU WILL GET
          </h2>
          <h2 className="font-impact text-[14vw] tracking-tighter leading-none whitespace-nowrap text-[#00d2ff]">
            AN UNFORGETTABLE
          </h2>
          <h2 ref={lowerRef} className="font-impact text-[16vw] tracking-tighter leading-none whitespace-nowrap text-[#00d2ff] opacity-0 transition-opacity duration-300">
            EXPERIENCE
          </h2>
        </div>

        {/* Reveal Layer (Outline Text on Cyan Background) */}
        <div 
          ref={clipRef}
          className="absolute inset-0 bg-[#00d2ff] z-10 flex items-center justify-center overflow-hidden" 
          style={{ clipPath: 'circle(0vmax at center)' }}
        >
          <div className="relative flex flex-col items-center justify-center h-full w-full gap-2">
            <h2 ref={upperRevealRef} className="font-impact text-outline-dark text-[10vw] tracking-tighter leading-none whitespace-nowrap opacity-0 transition-opacity duration-300">
              YOU WILL GET
            </h2>
            <h2 className="font-impact text-outline-dark text-[14vw] tracking-tighter leading-none whitespace-nowrap">
              AN UNFORGETTABLE
            </h2>
            <h2 ref={lowerRevealRef} className="font-impact text-outline-dark text-[16vw] tracking-tighter leading-none whitespace-nowrap opacity-0 transition-opacity duration-300">
              EXPERIENCE
            </h2>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Unforgettable;
