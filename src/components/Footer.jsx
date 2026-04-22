import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="w-full bg-bg-primary pt-24 pb-12 px-6 md:px-12 relative overflow-hidden text-text-primary transition-colors duration-300">
      {/* Background Large Text */}
      <div className="absolute left-1/2 bottom-32 -translate-x-1/2 w-full text-center pointer-events-none opacity-[0.03] select-none">
        <h2 className="font-impact text-[20vw] leading-none whitespace-nowrap uppercase tracking-tighter">
          Infinitium
        </h2>
      </div>

      <div className="max-w-[1400px] mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-24">

          {/* Logo & Info */}
          <div className="lg:col-span-1">
            <Link to="/" className="text-2xl font-black tracking-tighter mb-6 block uppercase">Infinitium</Link>
            <p className="text-sm font-medium text-gray-500 max-w-xs leading-relaxed mb-6">
              Infinitium provides unlimited, on-demand video editing through a flexible monthly subscription for agencies and brands.
            </p>
            <div className="flex gap-4">
              {[
                { 
                  name: 'Instagram', 
                  icon: (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                    </svg>
                  )
                },
                { 
                  name: 'LinkedIn', 
                  icon: (
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                    </svg>
                  )
                },
                { 
                  name: 'Facebook', 
                  icon: (
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                  )
                }
              ].map((social, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 cursor-pointer text-white bg-[#9333EA] hover:bg-accent-primary shadow-lg" title={social.name}>
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links Column 1 */}
          <div>
            <h3 className="font-bold text-lg mb-6 text-text-primary uppercase tracking-wider">Resources</h3>
            <ul className="space-y-4 text-sm font-semibold text-text-secondary">
              <li><Link to="/" className="hover:text-accent-primary transition-colors">Home</Link></li>
              <li><Link to="/services" className="hover:text-accent-primary transition-colors">Services</Link></li>
              <li><Link to="/works" className="hover:text-accent-primary transition-colors">Portfolio</Link></li>
              <li><Link to="/blog" className="hover:text-accent-primary transition-colors">Blog</Link></li>
              <li><a href="#" className="hover:text-accent-primary transition-colors">FAQs</a></li>
            </ul>
          </div>

          {/* Links Column 2 */}
          <div>
            <h3 className="font-bold text-lg mb-6 text-text-primary uppercase tracking-wider">Quick Links</h3>
            <ul className="space-y-4 text-sm font-semibold text-text-secondary">
              <li><Link to="/contact" className="hover:text-accent-primary transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Links Column 3 */}
          <div>
            <h3 className="font-bold text-lg mb-6 text-text-primary uppercase tracking-wider">Help & Support</h3>
            <ul className="space-y-4 text-sm font-semibold text-text-secondary">
              <li><a href="#" className="hover:text-accent-primary transition-colors">Help</a></li>
              <li><a href="#" className="hover:text-accent-primary transition-colors">Community</a></li>
            </ul>
          </div>

        </div>

        {/* Legal Row */}
        <div className="flex flex-col md:flex-row justify-between items-center border-b border-border-color pb-12 mb-12 gap-6">
          <p className="text-xs font-bold text-text-secondary">© 2026 Infinitium</p>
          <div className="flex gap-8 text-xs font-bold text-text-secondary">
            <Link to="/terms" className="hover:text-accent-primary">Terms & conditions</Link>
            <Link to="/privacy" className="hover:text-accent-primary">Privacy policy</Link>
          </div>
        </div>

        {/* Final Paragraph */}
        <div className="text-[10px] md:text-[11px] leading-relaxed text-text-secondary opacity-60 max-w-[1400px]">
          Infinitium is a premium video editing subscription service built for agencies, brands, and fast-growing businesses that need consistent, high-quality content at scale. We specialize in on-demand video editing with a simple monthly flat-rate model, eliminating the cost and complexity of hiring in-house editors or managing unreliable freelancers. From social media videos and marketing campaigns to YouTube content and ads, our experienced editors deliver fast turnaround times while maintaining brand consistency and creative precision. Infinitium is designed for flexibility—allowing you to submit unlimited requests, scale production effortlessly, and pause or cancel anytime. With a focus on reliability, quality, and efficiency, we help creative teams move faster, reduce overhead, and produce impactful video content without compromise.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
