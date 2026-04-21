import React from 'react';

const About = () => {
  return (
    <section className="w-full bg-[#0a0a0a] text-white py-32 md:py-40 px-6 flex flex-col items-center justify-center text-center z-20 relative">
      <h2 className="font-geometric font-black text-[16vw] md:text-[11vw] leading-none mb-8 text-sliced-wrap tracking-tight uppercase" data-text="ABOUT US">
        <span className="text-sliced-base">ABOUT US</span>
      </h2>
      <p className="text-gray-300 text-lg md:text-2xl max-w-3xl font-medium leading-relaxed mb-12">
        We create story-driven videos and motion visuals that help<br className="hidden md:block" /> brands connect with their audience.
      </p>
      <a href="#" className="inline-flex items-center gap-3 border border-[#E2FF31] text-[#E2FF31] px-8 py-3 rounded-md hover:bg-[#E2FF31] hover:text-black transition-colors duration-300 font-bold tracking-widest text-xs uppercase shadow-[0_0_15px_rgba(226,255,49,0.15)] hover:shadow-[0_0_25px_rgba(226,255,49,0.4)]">
        <span className="text-lg leading-none mt-[-2px]">{'>'}</span> GET IN TOUCH
      </a>
    </section>
  );
};

export default About;
