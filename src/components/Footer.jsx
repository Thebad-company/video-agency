import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="w-full bg-bg-primary pt-24 pb-12 px-6 md:px-12 relative overflow-hidden text-text-primary transition-colors duration-300">
      {/* Background Large Text */}
      <div className="absolute left-1/2 bottom-32 -translate-x-1/2 w-full text-center pointer-events-none opacity-[0.03] select-none">
        <h2 className="font-impact text-[20vw] leading-none whitespace-nowrap uppercase tracking-tighter">
          VA VIDEO
        </h2>
      </div>

      <div className="max-w-[1400px] mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-24">
          
          {/* Logo & Info */}
          <div className="lg:col-span-1">
            <Link to="/" className="text-2xl font-black tracking-tighter mb-6 block uppercase">VA</Link>
            <p className="text-sm font-medium text-gray-500 max-w-xs leading-relaxed mb-6">
               VA provides unlimited, on-demand video editing through a flexible monthly subscription for agencies and brands.
            </p>
            <div className="flex gap-3">
              {[
                { icon: 'instagram', color: '#9333EA' },
                { icon: 'linkedin', color: '#9333EA' },
                { icon: 'twitter', color: '#9333EA' },
                { icon: 'facebook', color: '#9333EA' }
              ].map((social, i) => (
                <div key={i} className="w-8 h-8 rounded-full flex items-center justify-center transition-transform hover:scale-110 cursor-pointer text-white" style={{ backgroundColor: social.color }}>
                  <span className="text-[10px] uppercase font-bold">{social.icon[0]}</span>
                </div>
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
              <li><a href="#" className="hover:text-accent-primary transition-colors">FAQs</a></li>
            </ul>
          </div>

          {/* Links Column 2 */}
          <div>
            <h3 className="font-bold text-lg mb-6 text-text-primary uppercase tracking-wider">Quick Links</h3>
            <ul className="space-y-4 text-sm font-semibold text-text-secondary">
              <li><Link to="/contact" className="hover:text-accent-primary transition-colors">Pricing</Link></li>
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
          <p className="text-xs font-bold text-text-secondary">© 2025 VA VIDEO</p>
          <div className="flex gap-8 text-xs font-bold text-text-secondary">
            <a href="#" className="hover:text-accent-primary">Terms & conditions</a>
            <a href="#" className="hover:text-accent-primary">Privacy policy</a>
            <a href="#" className="hover:text-accent-primary">Cookies settings</a>
          </div>
        </div>

        {/* Final Paragraph */}
        <div className="text-[10px] md:text-[11px] leading-relaxed text-text-secondary opacity-60 max-w-[1400px]">
          VA is a premium video editing subscription service built for agencies, brands, and fast-growing businesses that need consistent, high-quality content at scale. We specialize in on-demand video editing with a simple monthly flat-rate model, eliminating the cost and complexity of hiring in-house editors or managing unreliable freelancers. From social media videos and marketing campaigns to YouTube content and ads, our experienced editors deliver fast turnaround times while maintaining brand consistency and creative precision. VA is designed for flexibility—allowing you to submit unlimited requests, scale production effortlessly, and pause or cancel anytime. With a focus on reliability, quality, and efficiency, we help creative teams move faster, reduce overhead, and produce impactful video content without compromise.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
