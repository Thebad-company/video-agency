import React, { useState } from 'react';
import VideoModal from './VideoModal';

// Import Video Asset for Testimonial
import montra4Vp from '../assets/video/montra4.mp4';

const TestimonialCard = ({ name, role, text, avatar, className = "" }) => (
  <div className={`bg-card-bg p-8 rounded-[2rem] shadow-sm flex flex-col gap-6 border border-border-color card-hover-premium ${className}`}>
    <div className="flex items-center gap-4">
      <img src={avatar} alt={name} className="w-12 h-12 rounded-full object-cover grayscale dark:grayscale-0 dark:brightness-90" />
      <div>
        <h4 className="font-bold text-text-primary text-sm leading-tight">{name}</h4>
        <p className="text-text-secondary text-[11px] font-medium">{role}</p>
      </div>
    </div>
    <p className="text-[13px] font-medium text-text-secondary leading-relaxed">
      {text}
    </p>
  </div>
);

const Testimonials = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState("");

  const testimonials = [
    { name: 'Tuhin Parvez', role: 'Founder, Personify AI', text: 'We needed a long-term editing partner, not just another service provider. Infinitium truly feels like an extension of our team. They understand our goals, adapt quickly, and consistently deliver high-quality edits that meet agency-level standards.', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80' },
    { name: 'Amy Matsushima', role: 'Founder, Metators', text: 'From onboarding to delivery, everything has been seamless. Infinitium removed the friction from video editing and allowed our team to focus on strategy and growth. The subscription model is flexible, transparent, and perfectly suited for fast-moving teams.', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80' },
    { name: 'Sage', role: 'Founder of SVRN', text: 'Infinitium helped us dramatically increase our video output without increasing our internal workload. Their edits are clean, on-brand, and always delivered faster than expected. The process is simple, efficient, and built for teams that need speed.', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80' },
    { name: 'Sage', role: 'Founder of SVRN', text: 'What stood out most was the reliability. No missed deadlines, no quality drop-offs. Infinitium integrated seamlessly into our workflow and quickly became a core part of our production pipeline. We finally feel confident taking on more video projects.', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80' },
    { name: 'Tuhin Parvez', role: 'Founder, Personify AI', text: 'Hiring full-time editors wasn\'t an option for us, and freelancers were too inconsistent. Infinitium gave us the perfect middle ground—professional, fast, and scalable video editing with a predictable monthly cost. The value they deliver is outstanding.', avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=100&q=80' },
    { name: 'Tuhin Parvez', role: 'Founder, Personify AI', text: 'We were struggling with unreliable freelancers before switching to Infinitium. Now our videos are delivered on time, every time, and the edits match our brand perfectly. The subscription model makes budgeting easy and removes all the usual production stress.', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=100&q=80' },
    { name: 'Sharoj Amin Sihder', role: 'Founder & CEO, Niyot', text: 'As a growing agency, scaling video editing was always a challenge. Infinitium solved that instantly. Their team understands our style, follows our processes, and delivers polished edits consistently. It\'s been a game-changer for both our team and our clients.', avatar: 'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?auto=format&fit=crop&w=100&q=80' },
    { name: 'Sage', role: 'Founder of SVRN', text: 'Infinitium completely transformed our post-production workflow. Their turnaround time is fast, communication is smooth, and the quality stays consistent across every project. It feels like having an in-house editing team—without the hiring costs or management overhead.', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=100&q=80' },
  ];

  const openVideo = (videoUrl) => {
    setSelectedVideo(videoUrl);
    setIsModalOpen(true);
  };

  return (
    <section className="w-full py-24 md:py-32 bg-bg-primary overflow-hidden transition-colors duration-300">
      <div className="max-w-[1400px] mx-auto px-6">
        
        {/* Header */}
        <div className="text-center mb-16 md:mb-24">
          <h2 className="text-5xl md:text-7xl font-sans font-bold text-text-primary mb-4">
            Trusted by <span className="text-cyan-400">Agencies & Brands</span> Worldwide
          </h2>
          <p className="text-text-secondary text-lg font-medium mb-10">Proof that the right hire changes everything</p>
          <button className="px-8 py-3 rounded-full border-2 border-border-color text-text-primary font-bold text-xs uppercase tracking-widest hover:bg-text-primary hover:text-bg-primary transition-all duration-300">
            VIEW ALL REVIEWS
          </button>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          
          {/* Top Left */}
          <TestimonialCard {...testimonials[0]} />
          
          {/* Top Center */}
          <TestimonialCard {...testimonials[1]} />
          
          {/* Top Right */}
          <TestimonialCard {...testimonials[2]} />

          {/* Middle Left */}
          <TestimonialCard {...testimonials[3]} />
          
          {/* Center Video Card */}
          <div 
            onClick={() => openVideo(montra4Vp)}
            className="relative group rounded-[2rem] overflow-hidden shadow-2xl h-[400px] lg:h-auto cursor-pointer"
          >
            <img 
               src="https://images.unsplash.com/photo-1556157382-97dee2dcb74c?auto=format&fit=crop&w=800&q=80" 
               alt="Nikhil Sharma"
               className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-8">
              <div className="absolute top-6 right-6 w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-md border border-white/30">
                <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[14px] border-l-white border-b-[8px] border-b-transparent ml-1" />
              </div>
              <div className="flex flex-col gap-2">
                 <div className="text-white text-4xl mb-2 italic">❞</div>
                 <h3 className="text-white text-3xl font-bold leading-tight">Rahul Sharma</h3>
                 <p className="text-white/70 text-sm font-semibold uppercase tracking-wider">Founder at Infinitium</p>
              </div>
            </div>
          </div>
          
          {/* Middle Right */}
          <TestimonialCard {...testimonials[4]} />

          {/* Bottom Left */}
          <TestimonialCard {...testimonials[5]} />
          
          {/* Bottom Center */}
          <TestimonialCard {...testimonials[6]} />
          
          {/* Bottom Right */}
          <TestimonialCard {...testimonials[7]} />

        </div>
      </div>
      <VideoModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} videoUrl={selectedVideo} />
    </section>
  );
};

export default Testimonials;
