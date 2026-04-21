import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = ({ isDark, toggleTheme }) => {
  return (
    <header className="w-full sticky top-0 z-50 bg-nav-bg backdrop-blur-md border-b border-border-color transition-colors duration-300 h-[80px]">
      <div className="w-full flex justify-between items-stretch h-full px-6 md:px-12 max-w-[1600px] mx-auto">
        
        <div className="flex items-center gap-6 lg:gap-8 h-full">
          <div className="flex items-center h-full border-r-2 border-border-color pr-6">
            <Link to="/" className="text-3xl font-extrabold tracking-tighter text-text-primary uppercase">VA</Link>
          </div>

          <nav className="hidden lg:flex items-center gap-6 xl:gap-8 text-[15px] font-bold text-text-primary tracking-tight h-full">
            <Link to="/about" className="hover:text-accent-primary transition-colors h-full flex items-center">About</Link>
            <Link to="/who-we-help" className="hover:text-accent-primary transition-colors h-full flex items-center">Solutions</Link>

            {/* Services - Mega Menu */}
            <div className="group h-full flex items-center cursor-pointer">
              <div className="hover:text-accent-primary transition-colors flex items-center gap-1.5 h-full font-bold focus:outline-none">
                Services <span className="text-[10px] transform group-hover:rotate-180 transition-transform duration-300">▼</span>
              </div>
              <div className="absolute left-0 top-[80px] w-full bg-[#111] text-white opacity-0 translate-y-4 invisible group-hover:opacity-100 group-hover:translate-y-0 group-hover:visible transition-all duration-300 ease-out shadow-[0_20px_50px_rgba(0,0,0,0.6)] border-t border-white/10">
                <div className="flex flex-col lg:flex-row p-8 lg:p-10 gap-8 lg:gap-12 w-full max-w-[1600px] mx-auto px-6 md:px-12">
                  <div className="w-full lg:w-[22%] flex flex-col items-start gap-3 lg:border-r border-white/10 lg:pr-8">
                    <h2 className="font-impact text-4xl md:text-5xl uppercase tracking-wider text-white mt-2">Services</h2>
                    <p className="text-gray-400 text-sm font-semibold leading-relaxed mb-4 max-w-[250px]">
                      Crafting compelling content - commercials, social, & more.
                    </p>
                    <Link to="/services" className="inline-block bg-gradient-to-r from-[#00d2ff] to-[#3a7bd5] text-white text-[13px] font-black uppercase tracking-widest py-2.5 px-7 rounded-lg hover:scale-105 hover:shadow-[0_0_20px_rgba(255,42,84,0.4)] transition-all duration-300">View All</Link>
                  </div>
                  <div className="w-full lg:w-[78%] grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 xl:gap-6 pt-2">
                    {[
                      { title: 'Corporate Video', img: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=400&q=80' },
                      { title: 'TV Commercial', img: 'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?auto=format&fit=crop&w=400&q=80' },
                      { title: 'Social Media', img: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=400&q=80' },
                      { title: 'Brand Film', img: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=400&q=80' },
                      { title: 'Training Video', img: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=400&q=80' },
                      { title: 'Animation', img: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=400&q=80' }
                    ].map((item, i) => (
                      <a key={i} href="#" className="flex flex-col gap-3 group/item">
                        <div className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-gray-900 border border-white/10 relative">
                          <div className="absolute inset-0 bg-black/20 group-hover/item:bg-transparent transition-colors duration-300 z-10"></div>
                          <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover/item:scale-110 transition-transform duration-500 ease-out opacity-90 group-hover/item:opacity-100 relative z-0" />
                        </div>
                        <h3 className="text-[13px] md:text-[14px] font-bold text-white leading-tight">{item.title}<br />Production</h3>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <Link to="/works" className="hover:text-accent-primary transition-colors h-full flex items-center">Portfolio</Link>
            <a href="#" className="hover:text-accent-primary transition-colors h-full flex items-center">Pricing</a>
            <a href="#" className="hover:text-accent-primary transition-colors h-full flex items-center">Blog</a>
            <Link to="/contact" className="hover:text-accent-primary transition-colors h-full flex items-center">Contact</Link>
          </nav>
        </div>

        <div className="flex items-center gap-4 h-full">
          <button onClick={toggleTheme} className="p-2.5 rounded-xl bg-gray-200/50 dark:bg-gray-800/50 hover:bg-gray-200 dark:hover:bg-gray-800 transition-all duration-300 focus:outline-none border border-border-color group">
            {isDark ? (
              <svg className="w-5 h-5 text-yellow-500 group-hover:rotate-45 transition-transform duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 9H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            ) : (
              <svg className="w-5 h-5 text-indigo-500 group-hover:-rotate-12 transition-transform duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            )}
          </button>
          <a href="#" className="hidden xl:flex items-center bg-[#111] text-white text-[13px] font-black tracking-widest py-3 px-6 rounded-lg hover:bg-black hover:scale-105 transition-all shadow-lg border border-white/10 uppercase">
            Request a Quote
          </a>
          <button className="lg:hidden text-text-primary focus:outline-none flex items-center h-full">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" /></svg>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
