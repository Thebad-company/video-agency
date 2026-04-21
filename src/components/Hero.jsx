import React, { useEffect, useRef, useState } from 'react';
import VideoModal from './VideoModal';

const Hero = () => {
  const heroRef = useRef(null);
  const [scrollRange, setScrollRange] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const spreadProgress = Math.min(Math.max((scrollRange - 0.08) / 0.72, 0), 1);

  useEffect(() => {
    const handleScroll = () => {
      if (!heroRef.current) return;

      const rect = heroRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const totalTravel = Math.max(rect.height - viewportHeight, 1);
      const travelled = Math.min(Math.max(-rect.top, 0), totalTravel);
      const progress = travelled / totalTravel;

      setScrollRange(progress);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <main className="relative w-full overflow-x-hidden transition-colors duration-300">
      <section ref={heroRef} className="relative h-[170vh] w-full">
        <div className="sticky top-[80px] flex h-[calc(100vh-80px)] w-full items-start justify-center overflow-hidden px-4 pb-10 pt-8 md:px-6 md:pt-10">
          <div className="relative flex w-full max-w-[1600px] flex-col items-center">
            <div
              className="relative z-0 w-full px-2 text-center transition-all duration-300"
              style={{
                transform: `translateY(${-22 * scrollRange}px)`,
                opacity: `${1 - (scrollRange * 0.18)}`
              }}
            >
              <h1 className="font-impact headline-text mb-0 pb-0 uppercase text-glow-black">
                The Video Agency You've
              </h1>
              <h1 className="font-impact headline-text mt-0 pt-0 uppercase text-glow-black">
                Been Looking For
              </h1>
            </div>

            <div className="pointer-events-none relative z-10 mt-4 flex h-[340px] w-full max-w-6xl items-center justify-center md:-mt-4 md:h-[560px]">
              <div
                onClick={(e) => {
                  e.stopPropagation();
                  setIsModalOpen(true);
                }}
                className="interactive-card absolute h-[220px] w-[150px] cursor-pointer overflow-hidden rounded-[2rem] border-[6px] border-card-border shadow-2xl transition-all duration-200 pointer-events-auto md:h-[390px] md:w-[270px] md:border-[10px]"
                style={{
                  transform: `translate3d(${(-28) + (spreadProgress * -320)}px, ${(18) + (spreadProgress * 12)}px, 0) rotate(${-11 + (spreadProgress * -3)}deg) scale(${0.94 + (spreadProgress * 0.06)})`,
                  zIndex: 10
                }}
              >
                <img
                  src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80"
                  alt="Work 1"
                  className="h-full w-full object-cover"
                />
              </div>

              <div
                onClick={(e) => {
                  e.stopPropagation();
                  setIsModalOpen(true);
                }}
                className="interactive-card absolute h-[240px] w-[165px] cursor-pointer overflow-hidden rounded-[2rem] border-[6px] border-card-border shadow-2xl transition-all duration-200 pointer-events-auto md:h-[420px] md:w-[300px] md:border-[10px]"
                style={{
                  transform: `translate3d(0, ${-10 + (spreadProgress * -26)}px, 0) rotate(${-3 + (spreadProgress * 1)}deg) scale(${0.97 + (spreadProgress * 0.03)})`,
                  zIndex: 20
                }}
              >
                <img
                  src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80"
                  alt="Work 2"
                  className="h-full w-full object-cover"
                />
              </div>

              <div
                onClick={(e) => {
                  e.stopPropagation();
                  setIsModalOpen(true);
                }}
                className="interactive-card absolute h-[260px] w-[180px] cursor-pointer overflow-hidden rounded-[2rem] border-[6px] border-black shadow-[0_40px_80px_rgba(0,0,0,0.5)] transition-all duration-200 pointer-events-auto md:h-[455px] md:w-[325px] md:border-[10px]"
                style={{
                  transform: `translate3d(${28 + (spreadProgress * 320)}px, ${14 + (spreadProgress * 12)}px, 0) rotate(${9 + (spreadProgress * 3)}deg) scale(${1 - (spreadProgress * 0.03)})`,
                  zIndex: 30
                }}
              >
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80"
                  alt="Work 3"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div
              className="relative z-20 mt-12 flex w-full max-w-3xl flex-col items-center px-4 text-center transition-all duration-300 md:mt-16"
              style={{
                opacity: `${0.78 + (scrollRange * 0.22)}`,
                transform: `translateY(${28 - (scrollRange * 12)}px)`
              }}
            >
              <div className="mb-5 flex flex-col items-center justify-center">
                <h2 className="text-center text-2xl font-impact uppercase tracking-normal md:text-5xl">
                  <span className="text-[#00d2ff]">Let's Talk</span>
                </h2>
                <span className="my-1 text-2xl text-text-primary md:my-2 md:text-4xl">↓</span>
                <h2 className="text-center text-2xl font-impact uppercase tracking-normal text-text-primary md:text-5xl">
                  View Our Work
                </h2>
              </div>
              <p className="max-w-xl text-sm font-bold leading-relaxed text-text-primary opacity-70 md:text-xl">
                From startups to the world's biggest brands, we've helped bring their stories to life - real projects, real results.
              </p>
            </div>
          </div>
        </div>
      </section>

      <VideoModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </main>
  );
};

export default Hero;
