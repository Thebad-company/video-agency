import React, { useEffect, useRef } from 'react';

const Unforgettable = () => {
  const containerRef = useRef(null);
  const clipRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current || !clipRef.current) return;
      
      const rect = containerRef.current.getBoundingClientRect();
      const scrollProgress = Math.max(0, Math.min(1, -rect.top / rect.height));
      
      // Scale circle from 0 to 150vmax
      const radius = scrollProgress * 150;
      clipRef.current.style.clipPath = `circle(${radius}vmax at center)`;
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section ref={containerRef} className="relative h-[200vh] bg-[#111] z-30">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center bg-grain">
        
        {/* Base Layer */}
        <h2 className="font-impact text-[23vw] md:text-[22.5vw] tracking-tighter leading-none whitespace-nowrap text-[#00d2ff] z-0">
          UNFORGETTABLE
        </h2>

        {/* Clip Layer */}
        <div 
          ref={clipRef}
          className="absolute inset-0 bg-[#00d2ff] z-10 flex items-center justify-center overflow-hidden" 
          style={{ clipPath: 'circle(0vmax at center)' }}
        >
          <div className="relative flex flex-col items-center justify-center h-full w-full">
            <h2 className="font-impact text-outline-dark text-[23vw] md:text-[22.5vw] tracking-tighter leading-none whitespace-nowrap absolute bottom-[72%]">
              UNFOR
            </h2>
            <h2 className="font-impact text-outline-dark text-[23vw] md:text-[22.5vw] tracking-tighter leading-none whitespace-nowrap relative">
              UNFORGETTABLE
            </h2>
            <h2 className="font-impact text-outline-dark text-[23vw] md:text-[22.5vw] tracking-tighter leading-none whitespace-nowrap absolute top-[72%]">
              FORG
            </h2>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Unforgettable;
