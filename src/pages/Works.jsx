import React, { useState } from 'react';
import VideoModal from '../components/VideoModal';

const Works = () => {
  const [activeCategory, setActiveCategory] = useState('Corporate');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const categories = ['Corporate', 'Ads', 'Documentary', 'Event', 'Social', 'YouTube'];

  const projects = [
    { title: 'MEDICAL SERVICES', subtitle: 'CORPORATE VIDEO', category: 'Corporate', img: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80' },
    { title: 'MEDICAL SERVICES', subtitle: 'CORPORATE VIDEO', category: 'Corporate', img: 'https://images.unsplash.com/photo-1584515606963-39835377ea72?auto=format&fit=crop&w=800&q=80' },
    { title: 'MANUFACTURING', subtitle: 'PROCESS VIDEO', category: 'Corporate', img: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80' },
    { title: 'CORPORATE', subtitle: 'TRAINING VIDEO', category: 'Corporate', img: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80' },
    { title: 'E-COMMERCE BRAND', subtitle: 'OVERVIEW', category: 'Ads', img: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80' },
    { title: 'FASHION FILM', subtitle: 'SOCIAL MEDIA', category: 'Social', img: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80' },
  ];

  const filteredProjects = projects.filter(p => p.category === activeCategory || activeCategory === 'All');

  return (
    <div className="min-h-screen pt-[80px] bg-bg-primary relative overflow-hidden transition-colors duration-300">
      
      {/* Dynamic Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-[800px] pointer-events-none overflow-hidden opacity-30 dark:opacity-20 transition-opacity">
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-[#00d2ff] blur-[120px] rounded-full" />
        <div className="absolute top-[20%] right-[-10%] w-[50%] h-[50%] bg-[#3a7bd5] blur-[120px] rounded-full" />
        <div className="absolute bottom-0 left-[20%] w-[40%] h-[40%] bg-purple-500 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 py-12 md:py-24">
        
        {/* Page Hero */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-12 mb-24">
          <div className="w-full md:w-1/2">
            <h1 className="text-5xl md:text-7xl font-sans font-bold text-text-primary leading-[1.1] mb-6">
              A Showcase of Our Latest <span className="text-gradient">Work</span>
            </h1>
            <p className="text-text-secondary text-lg mb-8 max-w-md font-medium">
              Consistent quality across every video format we deliver. Crafting high-impact narratives that convert.
            </p>
            <button className="px-8 py-3 rounded-full border-2 border-[#00d2ff] text-[#00d2ff] font-black uppercase tracking-widest text-xs hover:bg-[#00d2ff] hover:text-white transition-all duration-300">
              BOOK A CALL
            </button>
          </div>

          <div className="w-full md:w-1/2 relative h-[400px] md:h-[500px]">
             {/* Overlapping Hero Cards */}
             <div className="absolute right-[5%] top-[10%] w-[220px] md:w-[280px] h-3/4 rounded-3xl overflow-hidden shadow-2xl rotate-[5deg] z-10 border-4 border-white dark:border-white/10 group">
                <img src="https://images.unsplash.com/photo-1493612276216-ee3925520721?auto=format&fit=crop&w=500&q=80" alt="Work 1" className="w-full h-full object-cover" />
                <div className="absolute bottom-4 left-4 text-white font-bold text-xs bg-black/40 px-2 py-1 rounded backdrop-blur-sm">GRAPHICS</div>
             </div>
             <div className="absolute right-[25%] top-[15%] w-[220px] md:w-[280px] h-3/4 rounded-3xl overflow-hidden shadow-2xl rotate-[-2deg] z-20 border-4 border-white dark:border-white/10">
                <img src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=500&q=80" alt="Work 2" className="w-full h-full object-cover" />
                <div className="absolute bottom-4 left-4 text-white font-bold text-xs bg-black/40 px-2 py-1 rounded backdrop-blur-sm text-center">PRODUCT VIDEOS</div>
                <div className="absolute inset-0 flex items-center justify-center">
                   <div className="w-12 h-12 bg-white/30 rounded-full flex items-center justify-center backdrop-blur-md">
                      <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[14px] border-l-white border-b-[8px] border-b-transparent ml-1" />
                   </div>
                </div>
             </div>
             <div className="absolute right-[45%] top-[5%] w-[220px] md:w-[280px] h-3/4 rounded-3xl overflow-hidden shadow-2xl rotate-[-8deg] z-0 border-4 border-white dark:border-white/10 opacity-60">
                <img src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=500&q=80" alt="Work 3" className="w-full h-full object-cover" />
             </div>
          </div>
        </div>

        {/* Categories Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-text-primary mb-4">
            Recent Projects <span className="text-gradient">Crafted</span> By VA
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto mb-10 font-medium leading-relaxed">
            For brands that demand more than just quick cuts and captions. We edit high-impact videos that engage and convert.
          </p>

          <div className="flex flex-wrap justify-center gap-3 mb-16">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-8 py-2.5 rounded-full font-black text-xs uppercase tracking-widest transition-all duration-300 border ${
                  activeCategory === cat 
                  ? 'bg-gradient-to-r from-[#00d2ff] to-[#3a7bd5] text-white border-transparent shadow-lg shadow-cyan-400/20' 
                  : 'bg-card-bg text-text-secondary border-border-color hover:bg-bg-primary'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, i) => (
            <div 
              key={i} 
              onClick={() => setIsModalOpen(true)}
              className="group relative aspect-video rounded-3xl overflow-hidden shadow-xl border border-border-color cursor-pointer bg-card-bg"
            >
              <img src={project.img} alt={project.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-90 group-hover:opacity-100" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-8">
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-md border border-white/30">
                     <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[18px] border-l-white border-b-[10px] border-b-transparent ml-1" />
                  </div>
                </div>
                <h3 className="text-white font-black text-lg leading-none mb-1 tracking-tight">{project.title}</h3>
                <p className="text-[#3a7bd5] font-bold text-[11px] tracking-widest uppercase">{project.subtitle}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
      <VideoModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

export default Works;
