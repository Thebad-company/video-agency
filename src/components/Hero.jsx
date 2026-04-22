import React, { useEffect, useRef, useState } from 'react';
import VideoModal from './VideoModal';

// Import Video Assets for Hero
import montra1Vp from '../assets/video/montra1.mp4';
import boxofficeVp from '../assets/video/boxoffice.mp4';
import tikovaVp from '../assets/video/tikova.mp4';

const Hero = () => {
  const heroRef = useRef(null);
  const [scrollRange, setScrollRange] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState("");
  const spreadProgress = Math.min(Math.max(scrollRange / 0.4, 0), 1);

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

  const openVideo = (videoUrl) => {
    setSelectedVideo(videoUrl);
    setIsModalOpen(true);
  };

  return (
    <main className="relative w-full overflow-x-hidden transition-colors duration-300">
      <section ref={heroRef} className="relative h-[130vh] w-full">
        <div className="sticky top-[80px] flex w-full items-start justify-center overflow-hidden px-4 pb-8 pt-4 md:px-6 md:pt-6">
          <div className="relative flex w-full max-w-[1600px] flex-col items-center">
            <div
              className="relative z-0 w-full px-2 text-center transition-all duration-300"
              style={{
                transform: `translateY(${-8 * scrollRange}px)`,
                opacity: `${1 - (scrollRange * 0.12)}`
              }}
            >
              <h1 className="font-impact headline-text mb-0 pb-0 uppercase text-glow-black">
                Visual Architects
              </h1>
              <h1 className="font-impact headline-text mt-0 pt-0 uppercase text-glow-black">
                For Modern Brands
              </h1>
            </div>

            <div className="pointer-events-none relative z-10 mt-4 flex h-[340px] w-full max-w-6xl items-center justify-center md:-mt-12 md:h-[480px]">
              <div
                onClick={(e) => {
                  e.stopPropagation();
                  openVideo(montra1Vp);
                }}
                className="interactive-card absolute h-[220px] w-[150px] cursor-pointer overflow-hidden rounded-[2rem] border-[6px] border-black shadow-[0_40px_80px_rgba(0,0,0,0.5)] transition-all duration-200 pointer-events-auto md:h-[390px] md:w-[270px] md:border-[10px] group"
                style={{
                  transform: `translate3d(${(-28) + (spreadProgress * -320)}px, ${(18) + (spreadProgress * 110)}px, 0) rotate(${-11 + (spreadProgress * -3)}deg) scale(${0.94 - (spreadProgress * 0.04)})`,
                  zIndex: 10
                }}
              >
                <video src={montra1Vp} autoPlay muted loop playsInline className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                   <div className="w-12 h-12 bg-white/30 rounded-full flex items-center justify-center backdrop-blur-md">
                      <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[14px] border-l-white border-b-[8px] border-b-transparent ml-1" />
                   </div>
                </div>
              </div>

              <div
                onClick={(e) => {
                  e.stopPropagation();
                  openVideo(boxofficeVp);
                }}
                className="interactive-card absolute h-[240px] w-[165px] cursor-pointer overflow-hidden rounded-[2rem] border-[6px] border-black shadow-[0_40px_80px_rgba(0,0,0,0.5)] transition-all duration-200 pointer-events-auto md:h-[420px] md:w-[300px] md:border-[10px] group"
                style={{
                  transform: `translate3d(0, ${-10 + (spreadProgress * 65)}px, 0) rotate(${-3 + (spreadProgress * 1)}deg) scale(${0.97 - (spreadProgress * 0.03)})`,
                  zIndex: 20
                }}
              >
                <video src={boxofficeVp} autoPlay muted loop playsInline className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                   <div className="w-16 h-16 bg-white/30 rounded-full flex items-center justify-center backdrop-blur-md">
                      <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[18px] border-l-white border-b-[10px] border-b-transparent ml-1" />
                   </div>
                </div>
              </div>

              <div
                onClick={(e) => {
                  e.stopPropagation();
                  openVideo(tikovaVp);
                }}
                className="interactive-card absolute h-[260px] w-[180px] cursor-pointer overflow-hidden rounded-[2rem] border-[6px] border-black shadow-[0_40px_80px_rgba(0,0,0,0.5)] transition-all duration-200 pointer-events-auto md:h-[455px] md:w-[325px] md:border-[10px] group"
                style={{
                  transform: `translate3d(${28 + (spreadProgress * 320)}px, ${14 + (spreadProgress * 110)}px, 0) rotate(${9 + (spreadProgress * 3)}deg) scale(${1 - (spreadProgress * 0.05)})`,
                  zIndex: 30
                }}
              >
                <video src={tikovaVp} autoPlay muted loop playsInline className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                   <div className="w-12 h-12 bg-white/30 rounded-full flex items-center justify-center backdrop-blur-md">
                      <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[14px] border-l-white border-b-[8px] border-b-transparent ml-1" />
                   </div>
                </div>
              </div>
            </div>

            <div
              className="relative z-20 mt-6 flex w-full max-w-3xl flex-col items-center px-4 text-center transition-all duration-300 md:mt-8"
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

      <VideoModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} videoUrl={selectedVideo} />
    </main>
  );
};

export default Hero;
