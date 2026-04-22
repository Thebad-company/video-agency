import React, { useEffect } from 'react';

const Privacy = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen pt-[120px] pb-24 bg-bg-primary text-text-primary transition-colors duration-300">
      <div className="max-w-[1000px] mx-auto px-6">
        
        <header className="mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-border-color bg-card-bg shadow-sm mb-6 text-text-secondary uppercase text-[10px] font-bold tracking-[0.2em]">
            <span>Last Updated: April 22, 2026</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase mb-6">Privacy <span className="text-gradient">Policy</span></h1>
          <p className="text-text-secondary text-lg font-medium max-w-2xl">
            At Infinitium, we take your privacy and the security of your data seriously.
          </p>
        </header>

        <article className="prose prose-invert prose-h2:text-2xl prose-h2:font-bold prose-h2:uppercase prose-h2:tracking-wider prose-h2:mt-12 prose-h2:mb-6 prose-p:text-text-secondary prose-p:leading-relaxed prose-p:mb-6 max-w-none">
          <h2>1. Data Collection</h2>
          <p>
            We collect information that you provide directly to us when you subscribe to our services, create an account, or communicate with our team. This may include your name, email address, billing information, and project assets.
          </p>

          <h2>2. Use of Information</h2>
          <p>
            We use the information we collect to provide, maintain, and improve our services, process payments, and communicate with you about project updates and promotions.
          </p>

          <h2>3. Asset Security</h2>
          <p>
            Your video assets and raw footage are stored securely on encrypted servers. We do not share your private production materials with third parties without your explicit consent.
          </p>

          <h2>4. Cookies & Tracking</h2>
          <p>
            We use cookies and similar technologies to track usage patterns on our website and enhance your user experience. You can control cookie settings through your browser.
          </p>

          <h2>5. Data Redistribution</h2>
          <p>
            Infinitium does not sell or rent your personal information to third parties. We only share data when necessary to provide our services (e.g., with payment processors) or when required by law.
          </p>

          <h2>6. Your Rights</h2>
          <p>
            You have the right to access, update, or delete your personal information at any time. To exercise these rights, please contact our support team at hello@infinitium.com.
          </p>

          <h2>7. Updates to this Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy on this page and updating the 'Last Updated' date.
          </p>
        </article>

      </div>
    </div>
  );
};

export default Privacy;
