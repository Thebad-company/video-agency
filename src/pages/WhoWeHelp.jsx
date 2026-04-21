import React from 'react';

const AudienceCard = ({ title, description, points, img }) => (
  <div className="bg-card-bg border border-border-color rounded-[2.5rem] overflow-hidden group hover:shadow-2xl transition-all duration-500">
    <div className="aspect-[16/10] overflow-hidden">
      <img src={img} alt={title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
    </div>
    <div className="p-8 md:p-12">
      <h3 className="text-3xl font-bold text-text-primary mb-6">{title}</h3>
      <p className="text-text-secondary font-medium leading-relaxed mb-8">{description}</p>
      <ul className="space-y-4">
        {points.map((point, i) => (
          <li key={i} className="flex items-center gap-3">
            <div className="w-5 h-5 rounded-full bg-gradient-to-r from-[#00d2ff] to-[#3a7bd5] flex items-center justify-center flex-shrink-0">
              <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
            </div>
            <span className="text-text-primary font-bold text-sm tracking-tight">{point}</span>
          </li>
        ))}
      </ul>
    </div>
  </div>
);

const WhoWeHelp = () => {
  return (
    <div className="min-h-screen pt-[80px] bg-bg-primary transition-colors duration-300">
      <div className="max-w-[1400px] mx-auto px-6 py-12 md:py-24">
        
        {/* Header */}
        <div className="max-w-3xl mb-24">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-border-color bg-card-bg shadow-sm mb-6">
            <span className="text-cyan-400 font-bold text-[10px]">+</span>
            <span className="text-text-secondary font-bold text-[10px] tracking-widest uppercase">Target Audience</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-sans font-black text-text-primary leading-[1.1] mb-8">
            Built For <span className="text-gradient">Ambitious</span> Growth
          </h1>
          <p className="text-text-secondary text-xl font-medium leading-relaxed">
            We partner with agencies, brands, and creators who value high-impact visual storytelling and need production that scales as fast as they do.
          </p>
        </div>

        {/* Audience Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <AudienceCard 
            title="Agencies"
            img="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80"
            description="White-label editing that feels like your in-house team. We help you scale your deliverables without the overhead of more hires."
            points={["Consistent Turnaround", "Direct Slack Access", "White-Label Delivery", "Unlimited Revisions"]}
          />
          <AudienceCard 
            title="E-commerce Brands"
            img="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80"
            description="Stop scrolling and start selling. We turn your product footage into high-converting ads and social-ready content."
            points={["Ad Content Strategy", "Style-Matched Captions", "Color Grading", "Hook Optimization"]}
          />
          <AudienceCard 
            title="Content Creators"
            img="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1200&q=80"
            description="Focus on recording, let us handle the timeline. We specialize in YouTube vlogs, documentaries, and short-form shorts."
            points={["Pacing & Retention", "Sound Design", "Graphic Overlays", "B-Roll Mastering"]}
          />
          <AudienceCard 
            title="SaaS & Tech"
            img="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80"
            description="Clear, cinematic demos and brand films that explain your tech as perfectly as it's built."
            points={["Product Walkthroughs", "Animated Overlays", "Case Study Videos", "Brand Guidelines"]}
          />
        </div>

      </div>
    </div>
  );
};

export default WhoWeHelp;
