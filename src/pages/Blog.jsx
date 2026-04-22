import React from 'react';
import { Link } from 'react-router-dom';
import { blogPosts } from '../data/blogData';

const BlogCard = ({ id, category, date, title, excerpt, img, readTime }) => (
  <Link to={`/blog/${id}`} className="group flex flex-col bg-card-bg rounded-[2.5rem] border border-border-color overflow-hidden hover:translate-y-[-10px] transition-all duration-500 hover:shadow-[0_30px_60px_rgba(0,0,0,0.1)] dark:hover:shadow-[0_30px_60px_rgba(0,210,255,0.1)]">
    <div className="aspect-[16/10] overflow-hidden relative">
      <img 
        src={img} 
        alt={title} 
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-90 group-hover:opacity-100" 
      />
      <div className="absolute top-6 left-6 px-4 py-1.5 bg-black/40 backdrop-blur-md rounded-full border border-white/10">
        <span className="text-white text-[10px] font-bold uppercase tracking-widest">{category}</span>
      </div>
    </div>
    <div className="p-8 flex flex-col flex-grow">
      <div className="flex items-center gap-4 mb-4 text-[11px] font-bold text-text-secondary uppercase tracking-widest">
        <span>{date}</span>
        <span className="w-1 h-1 bg-accent-primary rounded-full"></span>
        <span>{readTime}</span>
      </div>
      <h3 className="text-2xl font-black text-text-primary leading-tight mb-4 group-hover:text-accent-primary transition-colors line-clamp-2">
        {title}
      </h3>
      <p className="text-text-secondary text-sm font-medium leading-relaxed mb-8 line-clamp-3">
        {excerpt}
      </p>
      <div className="mt-auto">
        <div className="flex items-center gap-2 text-text-primary font-bold text-xs uppercase tracking-widest group/link">
          Read Article 
          <span className="w-8 h-px bg-text-primary group-hover/link:w-12 transition-all"></span>
        </div>
      </div>
    </div>
  </Link>
);

const Blog = () => {
  return (
    <div className="min-h-screen pt-[80px] bg-bg-primary transition-colors duration-300">
      
      {/* Header Section */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-400/10 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 blur-[120px] rounded-full pointer-events-none"></div>
        
        <div className="max-w-[1400px] mx-auto px-6 relative z-10 text-center">
          <h1 className="text-6xl md:text-8xl font-black text-text-primary tracking-tighter leading-[0.9] mb-8 uppercase">
            The <span className="text-gradient">Architect</span> <br /> Journal
          </h1>
          <p className="text-text-secondary text-xl font-medium max-w-2xl mx-auto leading-relaxed">
            Insights on strategy, production, and the future of visual storytelling from the team at Infinitium.
          </p>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="max-w-[1400px] mx-auto px-6 pb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, i) => (
            <BlogCard key={i} {...post} />
          ))}
        </div>
        
        {/* Pagination/Load More */}
        <div className="mt-20 flex justify-center">
          <button className="px-12 py-4 rounded-full border-2 border-border-color text-text-primary font-black uppercase tracking-widest text-xs hover:bg-text-primary hover:text-bg-primary transition-all duration-300">
            Load More Stories
          </button>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="bg-[#0a0a0a] py-24 md:py-32 px-6">
        <div className="max-w-[1000px] mx-auto bg-gradient-to-r from-[#111] to-[#0a0a0a] rounded-[3rem] p-12 md:p-24 text-center border border-white/5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-400/10 blur-[100px] rounded-full pointer-events-none transition-opacity opacity-50 group-hover:opacity-100"></div>
          
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6 uppercase tracking-tight">Stay Ahead of the <span className="text-cyan-400">Curve.</span></h2>
          <p className="text-gray-400 text-lg font-medium mb-12 max-w-xl mx-auto">Join 1,200+ brands and creators receiving our weekly insights on video growth and strategy.</p>
          
          <form className="flex flex-col md:flex-row gap-4 max-w-xl mx-auto">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="flex-grow bg-[#1a1a1a] border border-white/10 rounded-2xl px-6 py-4 text-white font-medium focus:outline-none focus:border-cyan-400 transition-colors"
            />
            <button className="bg-white text-black px-10 py-4 rounded-2xl font-bold uppercase tracking-widest text-sm hover:bg-cyan-400 transition-colors">
              Subscribe
            </button>
          </form>
          <p className="text-gray-500 text-[10px] uppercase font-bold tracking-widest mt-6">No spam. Just value. Unsubscribe anytime.</p>
        </div>
      </section>
    </div>
  );
};

export default Blog;
