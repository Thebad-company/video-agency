import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { blogPosts } from '../data/blogData';

const PostPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = blogPosts.find(p => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-bg-primary pt-[80px]">
        <h1 className="text-4xl font-bold mb-8">Post not found</h1>
        <Link to="/blog" className="px-8 py-3 bg-accent-primary text-white rounded-full font-bold">Back to Blog</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg-primary transition-colors duration-300">
      
      {/* Article Hero */}
      <section className="relative h-[60vh] md:h-[80vh] w-full overflow-hidden">
        <img src={post.img} alt={post.title} className="w-full h-full object-cover opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-bg-primary/20 to-transparent"></div>
        
        <div className="absolute inset-0 flex flex-col justify-end pb-20 px-6">
          <div className="max-w-[900px] mx-auto w-full">
            <div className="flex items-center gap-4 mb-6">
               <span className="px-4 py-1 bg-accent-primary text-white text-[10px] font-black uppercase tracking-widest rounded-full">{post.category}</span>
               <span className="text-text-secondary text-[11px] font-bold uppercase tracking-widest">{post.date} • {post.readTime}</span>
            </div>
            <h1 className="text-4xl md:text-7xl font-black text-text-primary leading-[1.05] tracking-tighter uppercase mb-6 drop-shadow-sm">
              {post.title}
            </h1>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <div className="max-w-[1400px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 py-20">
        
        {/* Sidebar Left (Social Share) */}
        <aside className="hidden lg:block lg:col-span-1">
          <div className="sticky top-[120px] flex flex-col gap-6 items-center">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] vertical-text text-text-secondary mb-4">Share Article</p>
            {['Twitter', 'LinkedIn', 'Copy'].map((item, i) => (
              <button key={i} className="w-10 h-10 rounded-full border border-border-color flex items-center justify-center hover:bg-accent-primary hover:border-accent-primary hover:text-white transition-all duration-300">
                <span className="text-[10px] font-bold">{item[0]}</span>
              </button>
            ))}
          </div>
        </aside>

        {/* Main Content Body */}
        <main className="lg:col-span-7">
          <article className="prose prose-lg dark:prose-invert max-w-none 
            prose-h2:text-3xl prose-h2:font-black prose-h2:uppercase prose-h2:tracking-tight prose-h2:mt-12 prose-h2:mb-6
            prose-p:text-text-secondary prose-p:font-medium prose-p:leading-[1.8] prose-p:mb-8
            prose-blockquote:border-l-4 prose-blockquote:border-accent-primary prose-blockquote:pl-6 prose-blockquote:italic prose-blockquote:text-2xl prose-blockquote:font-bold prose-blockquote:my-12 prose-blockquote:text-text-primary
          ">
            <div dangerouslySetInnerHTML={{ __html: post.content }} />
          </article>

          {/* Author Tag */}
          <div className="mt-20 pt-10 border-t border-border-color flex flex-col md:flex-row items-center gap-8">
            <div className="w-20 h-20 rounded-full overflow-hidden bg-gray-200 flex-shrink-0">
               <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80" alt="Author" className="w-full h-full object-cover" />
            </div>
            <div>
               <h4 className="text-xl font-bold text-text-primary mb-2 uppercase tracking-wide">Ben Newcombe</h4>
               <p className="text-text-secondary text-sm font-medium italic">Founder & Head of Vision at Infinitium. Passionate about architecting visual stories that actually drive growth for modern brands.</p>
            </div>
          </div>
        </main>

        {/* Sidebar Right (CTA / Related) */}
        <aside className="lg:col-span-4">
          <div className="sticky top-[120px] flex flex-col gap-10">
            {/* Book a Call CTA */}
            <div className="bg-[#050505] rounded-[2.5rem] p-10 border border-white/5 relative overflow-hidden group">
               <div className="absolute top-0 right-0 w-32 h-32 bg-accent-primary/10 blur-[60px] rounded-full"></div>
               <h3 className="text-2xl font-black text-white mb-4 uppercase tracking-tight">Ready to build your journal?</h3>
               <p className="text-gray-400 text-sm font-medium mb-8 leading-relaxed">Stop managing freelancers and start architecting growth with our elastic production department.</p>
               <Link to="/contact" className="w-full py-4 bg-white text-black font-black uppercase tracking-widest text-xs rounded-xl flex items-center justify-center hover:bg-accent-primary hover:text-white transition-all shadow-xl">
                 Let's Talk →
               </Link>
            </div>

            {/* Related Posts */}
            <div>
              <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-text-secondary mb-8 pl-1 border-l-4 border-accent-primary">Related Reading</h3>
              <div className="flex flex-col gap-8">
                {blogPosts.filter(p => p.id !== id).slice(0, 2).map((p, i) => (
                  <Link key={i} to={`/blog/${p.id}`} className="group flex flex-col gap-3">
                    <div className="aspect-video w-full rounded-2xl overflow-hidden border border-border-color">
                       <img src={p.img} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <h4 className="text-sm font-bold text-text-primary group-hover:text-accent-primary transition-colors leading-tight">{p.title}</h4>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </aside>

      </div>

      {/* Final Navigation Row */}
      <div className="max-w-[1400px] mx-auto px-6 py-12 flex justify-between items-center border-t border-border-color">
         <Link to="/blog" className="text-[11px] font-black uppercase tracking-[0.2em] text-text-secondary hover:text-accent-primary flex items-center gap-2">
           ← All Articles
         </Link>
      </div>

    </div>
  );
};

export default PostPage;
