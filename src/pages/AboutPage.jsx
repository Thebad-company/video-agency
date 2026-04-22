import React from 'react';

const AboutPage = () => {
  return (
    <div className="min-h-screen pt-[80px] bg-bg-primary transition-colors duration-300 relative overflow-hidden">
      
      {/* Background Decals */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-gradient-to-r from-[#00d2ff]/10 to-[#3a7bd5]/10 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="max-w-[1400px] mx-auto px-6 py-12 md:py-24 relative z-10">
        
        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center mb-32">
          <div>
            <h1 className="text-6xl md:text-8xl font-black text-text-primary leading-[1.05] tracking-tighter mb-8">
              We Don't Just Edit. <br />
              We <span className="text-gradient">Architect</span> Growth.
            </h1>
            <p className="text-text-secondary text-xl font-medium leading-relaxed max-w-xl">
              Infinitium was born from a simple observation: creators and brands are burning out on production bottlenecks. We built a subscription service that removes the friction, giving you elite-level production on tap.
            </p>
          </div>
          <div className="relative">
            <div className="aspect-square rounded-[3rem] overflow-hidden rotate-3 shadow-2xl relative z-10">
              <img src="https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?auto=format&fit=crop&w=1200&q=80" alt="Studio" className="w-full h-full object-cover" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-[#00d2ff] to-[#3a7bd5] rounded-[3rem] -rotate-3 -z-0"></div>
          </div>
        </div>

        {/* Vision Rows */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-32">
          {[
            { title: "Efficiency", desc: "Our system is refined to deliver turnaround times that keep your content engine running without a single hiccup." },
            { title: "Quality", desc: "Every frame is scrutinized. We don't settle for 'good enough' because your brand deserves excellence." },
            { title: "Partnership", desc: "We aren't a vendor. We are an extension of your creative team, invested in your channel's success." }
          ].map((item, i) => (
            <div key={i} className="p-10 bg-card-bg border border-border-color rounded-[2.5rem] hover:translate-y-[-10px] transition-all duration-300">
               <div className="text-4xl mb-6">0{i+1}</div>
               <h3 className="text-2xl font-bold text-text-primary mb-4">{item.title}</h3>
               <p className="text-text-secondary font-medium leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Narrative Section */}
        <div className="max-w-4xl">
           <h2 className="text-4xl md:text-6xl font-black text-text-primary mb-12">The <span className="text-gradient">Identity</span> Behind Infinitium</h2>
           <div className="space-y-8 text-xl text-text-secondary font-medium leading-relaxed">
              <p>
                 Behind the screens at Infinitium is a collective of designers, storytellers, and technical editors who live at the intersection of psychology and cinema. We understand that a video isn't just a file—it's an asset designed to perform.
              </p>
              <p>
                 Based on the principles of high-retention editing, we've helped hundreds of clients go from erratic posting schedules to consistent, high-impact visibility. Whether you're a 10M subscriber YouTuber or a boutique brand launching your first ad, we treat your content with the same surgical precision.
              </p>
           </div>
        </div>

      </div>
    </div>
  );
};

export default AboutPage;
