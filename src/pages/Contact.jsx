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
                <p className="text-xl font-bold text-text-primary">hello@vavideo.com</p>
              </div>
              <div>
                <h4 className="text-sm font-bold text-text-primary uppercase tracking-widest mb-2">Book a Demo</h4>
                <p className="text-xl font-bold text-text-primary">calendly.com/va-video</p>
              </div>
              <div className="flex gap-4">
                 {[
                   { name: 'IG', color: '#9333EA' },
                   { name: 'LI', color: '#9333EA' },
                   { name: 'TW', color: '#9333EA' }
                 ].map((social, i) => (
                    <div key={i} className="w-12 h-12 rounded-full border border-border-color flex items-center justify-center font-bold text-xs hover:bg-gradient-to-r from-[#00d2ff] to-[#3a7bd5] hover:text-white transition-all cursor-pointer">
                       {social.name}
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
