import React from 'react';
import { Link } from 'react-router-dom';

const ServiceCard = ({ title, description, img, features }) => (
  <div className="bg-card-bg border border-border-color rounded-[2.5rem] overflow-hidden group hover:shadow-2xl transition-all duration-500 flex flex-col h-full">
    <div className="aspect-video overflow-hidden relative">
      <img src={img} alt={title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
    </div>
    <div className="p-8 md:p-10 flex flex-col flex-grow">
      <h3 className="text-2xl md:text-3xl font-black text-text-primary mb-4 tracking-tight">{title}</h3>
      <p className="text-text-secondary font-medium leading-relaxed mb-8 flex-grow">
        {description}
      </p>
      <div className="pt-6 border-t border-border-color">
         <div className="grid grid-cols-2 gap-4">
            {features.map((feature, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#00d2ff]"></div>
                <span className="text-[11px] font-bold text-text-primary uppercase tracking-widest opacity-80">{feature}</span>
              </div>
            ))}
         </div>
      </div>
    </div>
  </div>
);

const Services = () => {
  return (
    <div className="min-h-screen pt-[80px] bg-bg-primary transition-colors duration-300">
      <div className="max-w-[1400px] mx-auto px-6 py-12 md:py-24">
        
        {/* Header */}
        <div className="max-w-4xl mb-24">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-border-color bg-card-bg shadow-sm mb-6 text-text-secondary uppercase text-[10px] font-bold tracking-[0.2em]">
            <span>What We Do</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-black text-text-primary leading-[1.05] tracking-tighter mb-8 italic">
            Visual Solutions <br />
            For The <span className="text-gradient">Modern</span> Era.
          </h1>
          <p className="text-text-secondary text-xl font-medium leading-relaxed max-w-2xl">
             We provide comprehensive production and post-production services. From high-energy social media clips to cinematic brand stories, we deliver content that commands attention.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          <ServiceCard
            title="Corporate Video"
            img="https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=800&q=80"
            description="Polished, professional content for internal comms, training, and company showcases."
            features={["Interviews", "B-Roll", "Music Licensing", "Quick Edits"]}
          />
          <ServiceCard
            title="TV Commercials"
            img="https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?auto=format&fit=crop&w=800&q=80"
            description="High-production value spots designed for broadcast and premium digital placement."
            features={["Color Grading", "Sound FX", "Visual FX", "Mastering"]}
          />
          <ServiceCard
            title="Social Media"
            img="https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=800&q=80"
            description="Vertical-first, fast-paced content optimized for TikTok, Instagram Reels, and YouTube Shorts."
            features={["Captions", "Hooks", "Giphy Integration", "Daily Output"]}
          />
          <ServiceCard
            title="Brand Films"
            img="https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=800&q=80"
            description="Cinematic storytelling that dives deep into your brand's mission and core values."
            features={["Storyboarding", "Direction", "Soundscapes", "4K Delivery"]}
          />
          <ServiceCard
            title="Training Videos"
            img="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80"
            description="Clear, educational modules that make learning complex processes simple and engaging."
            features={["Screencasts", "VO Overlays", "Chaptering", "LMS Ready"]}
          />
          <ServiceCard
            title="2D/3D Animation"
            img="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80"
            description="Motion graphics and 3D renders that explain abstract concepts with visual flair."
            features={["Motion FX", "3D Modeling", "Character Design", "Explainer Prep"]}
          />
        </div>

        {/* Closing CTA */}
        <div className="mt-32 p-12 md:p-24 bg-card-bg border border-border-color rounded-[3rem] text-center relative overflow-hidden">
           <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-[#00d2ff]/5 to-[#3a7bd5]/5 pointer-events-none"></div>
           <h2 className="text-4xl md:text-5xl font-black text-text-primary mb-8 relative z-10">Don't see what you need?</h2>
           <p className="text-text-secondary text-lg mb-12 relative z-10 max-w-xl mx-auto font-medium">We specialize in custom solutions for complex production needs. Let's discuss your specific project goals.</p>
           <Link to="/contact" className="inline-block bg-gradient-to-r from-[#00d2ff] to-[#3a7bd5] text-white font-black uppercase tracking-widest px-12 py-5 rounded-full hover:scale-105 transition-all relative z-10 shadow-xl shadow-cyan-400/20">
              Start Your Project
           </Link>
        </div>

      </div>
    </div>
  );
};

export default Services;
