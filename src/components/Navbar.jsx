import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = ({ isDark, toggleTheme }) => {
  return (
    <header className="w-full sticky top-0 z-50 bg-nav-bg backdrop-blur-md border-b border-border-color transition-colors duration-300 h-[80px]">
      <div className="w-full flex justify-between items-center h-full px-6 md:px-12 max-w-[1600px] mx-auto relative">
        
        {/* Logo Section */}
        <div className="flex items-center h-full z-10">
          <Link to="/" className="text-3xl font-extrabold tracking-tighter text-text-primary uppercase">Infinitium</Link>
        </div>

        {/* Centered Navigation */}
        <nav className="hidden lg:flex items-center gap-8 xl:gap-10 text-[14px] font-bold text-text-primary tracking-tight absolute left-1/2 -translate-x-1/2 h-full uppercase">
          <Link to="/about" className="hover:text-accent-primary transition-all duration-300 relative group py-2">
            About
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent-primary transition-all duration-300 group-hover:w-full"></span>
          </Link>
          <Link to="/who-we-help" className="hover:text-accent-primary transition-all duration-300 relative group py-2">
            Solutions
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent-primary transition-all duration-300 group-hover:w-full"></span>
          </Link>

          {/* Services - Mega Menu */}
          <div className="group h-full flex items-center cursor-pointer">
            <div className="hover:text-accent-primary transition-colors flex items-center gap-1.5 h-full font-bold focus:outline-none">
              Services <span className="text-[10px] transform group-hover:rotate-180 transition-transform duration-300">▼</span>
            </div>
            <div className="absolute left-1/2 -translate-x-1/2 top-[80px] w-screen max-w-[1400px] bg-[#111] text-white opacity-0 translate-y-4 invisible group-hover:opacity-100 group-hover:translate-y-0 group-hover:visible transition-all duration-300 ease-out shadow-[0_20px_50px_rgba(0,0,0,0.6)] border border-white/10 rounded-b-3xl">
              <div className="flex flex-col lg:flex-row p-8 lg:p-12 gap-8 lg:gap-16 w-full">
                <div className="w-full lg:w-[25%] flex flex-col items-start gap-4 lg:border-r border-white/10 lg:pr-12">
                  <h2 className="font-impact text-4xl uppercase tracking-wider text-white">Services</h2>
                  <p className="text-gray-400 text-sm font-semibold leading-relaxed mb-4">
                    Crafting compelling content - commercials, social media narratives, and more.
                  </p>
                  <Link to="/services" className="inline-block bg-gradient-to-r from-[#00d2ff] to-[#3a7bd5] text-white text-[11px] font-black uppercase tracking-widest py-3 px-8 rounded-lg hover:scale-105 transition-all">View All Services</Link>
                </div>
                <div className="w-full lg:w-[75%] grid grid-cols-2 md:grid-cols-3 gap-6">
                  {[
                    { title: 'Corporate Video', img: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=400&q=80' },
                    { title: 'TV Commercial', img: 'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?auto=format&fit=crop&w=400&q=80' },
                    { title: 'Social Media', img: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=400&q=80' },
                    { title: 'Brand Film', img: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=400&q=80' }
                  ].map((item, i) => (
                    <a key={i} href="#" className="flex flex-col gap-3 group/item">
                      <div className="aspect-[16/9] w-full overflow-hidden rounded-2xl bg-gray-900 border border-white/10 relative">
                        <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover/item:scale-110 transition-transform duration-500 opacity-80 group-hover/item:opacity-100" />
                      </div>
                      <h3 className="text-[13px] font-bold text-white uppercase tracking-wider">{item.title}</h3>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <Link to="/works" className="hover:text-accent-primary transition-all duration-300 relative group py-2">
            Portfolio
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent-primary transition-all duration-300 group-hover:w-full"></span>
          </Link>
          <Link to="/blog" className="hover:text-accent-primary transition-all duration-300 relative group py-2">
            Blog
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent-primary transition-all duration-300 group-hover:w-full"></span>
          </Link>
          <Link to="/contact" className="hover:text-accent-primary transition-all duration-300 relative group py-2">
            Contact
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent-primary transition-all duration-300 group-hover:w-full"></span>
          </Link>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-6 h-full z-10">
          <button onClick={toggleTheme} className="p-2.5 rounded-xl bg-gray-200/50 dark:bg-gray-800/50 hover:bg-gray-200 dark:hover:bg-gray-800 transition-all duration-300 border border-border-color">
            {isDark ? (
              <svg className="w-5 h-5 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 9H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            ) : (
              <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            )}
          </button>
          <Link to="/contact" className="hidden xl:flex items-center bg-[#111] text-white text-[12px] font-black tracking-widest py-3 px-8 rounded-full hover:bg-black hover:scale-105 transition-all shadow-lg border border-white/10 uppercase">
            Request a Quote
          </Link>
          <button className="lg:hidden text-text-primary">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" /></svg>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
