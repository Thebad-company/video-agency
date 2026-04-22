import React from 'react';

const Contact = () => {
  return (
    <div className="min-h-screen pt-[80px] bg-bg-primary transition-colors duration-300 relative overflow-hidden">
      
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[50%] h-full bg-card-bg/50 border-l border-border-color hidden lg:block -z-0"></div>

      <div className="max-w-[1400px] mx-auto px-6 py-12 md:py-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          
          {/* Left Side: Text */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-border-color bg-card-bg shadow-sm mb-6">
              <span className="text-cyan-400 font-bold text-[10px]">+</span>
              <span className="text-text-secondary font-bold text-[10px] tracking-widest uppercase">Get in touch</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-black text-text-primary leading-[1.05] tracking-tighter mb-8">
              Let's Build <br />
              Something <span className="text-gradient">Iconic.</span>
            </h1>
            <p className="text-text-secondary text-xl font-medium leading-relaxed max-w-sm mb-12">
              Ready to automate your production? Fill out the form and we'll be in touch within 24 hours.
            </p>

            <div className="space-y-8">
              <div>
                <h4 className="text-sm font-bold text-text-primary uppercase tracking-widest mb-2">General Inquiries</h4>
                <p className="text-xl font-bold text-text-primary">hello@infinitium.com</p>
              </div>
              <div>
                <h4 className="text-sm font-bold text-text-primary uppercase tracking-widest mb-2">Book a Demo</h4>
                <p className="text-xl font-bold text-text-primary">calendly.com/infinitium</p>
              </div>
              <div className="flex gap-4">
                 {[
                   { 
                     name: 'Instagram', 
                     icon: (
                       <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                         <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                         <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                         <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                       </svg>
                     )
                   },
                   { 
                     name: 'LinkedIn', 
                     icon: (
                       <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                         <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                       </svg>
                     )
                   },
                   { 
                     name: 'Facebook', 
                     icon: (
                       <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                         <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                       </svg>
                     )
                   }
                 ].map((social, i) => (
                    <div key={i} className="w-12 h-12 rounded-full border border-border-color flex items-center justify-center font-bold text-xs hover:bg-gradient-to-r from-[#00d2ff] to-[#3a7bd5] hover:text-white transition-all cursor-pointer shadow-lg" title={social.name}>
                       {social.icon}
                    </div>
                 ))}
              </div>
            </div>
          </div>

          {/* Right Side: Form */}
          <div className="bg-card-bg border border-border-color p-8 md:p-12 rounded-[3rem] shadow-2xl">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-text-primary uppercase tracking-widest mb-3">Your Name</label>
                  <input type="text" placeholder="John Doe" className="w-full bg-bg-primary border border-border-color rounded-xl px-6 py-4 text-text-primary focus:outline-none focus:border-[#00d2ff] transition-colors" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-text-primary uppercase tracking-widest mb-3">Email Address</label>
                  <input type="email" placeholder="john@company.com" className="w-full bg-bg-primary border border-border-color rounded-xl px-6 py-4 text-text-primary focus:outline-none focus:border-[#00d2ff] transition-colors" />
                </div>
              </div>
              
              <div>
                <label className="block text-xs font-bold text-text-primary uppercase tracking-widest mb-3">Service Interest</label>
                <select className="w-full bg-bg-primary border border-border-color rounded-xl px-6 py-4 text-text-primary focus:outline-none focus:border-[#00d2ff] transition-colors appearance-none">
                  <option>Monthly Video Subscription</option>
                  <option>One-off Production</option>
                  <option>Agency Partner</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-text-primary uppercase tracking-widest mb-3">Message</label>
                <textarea rows="4" placeholder="Tell us about your project..." className="w-full bg-bg-primary border border-border-color rounded-xl px-6 py-4 text-text-primary focus:outline-none focus:border-[#00d2ff] transition-colors"></textarea>
              </div>

              <button className="w-full bg-gradient-to-r from-[#00d2ff] to-[#3a7bd5] text-white font-black uppercase tracking-widest py-5 rounded-xl hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-cyan-400/20">
                Send Message
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;
