import React, { useEffect } from 'react';

const Terms = () => {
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
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase mb-6">Terms & <span className="text-gradient">Conditions</span></h1>
          <p className="text-text-secondary text-lg font-medium max-w-2xl">
            Please read these terms carefully before using the Infinitium platform and services.
          </p>
        </header>

        <article className="prose prose-invert prose-h2:text-2xl prose-h2:font-bold prose-h2:uppercase prose-h2:tracking-wider prose-h2:mt-12 prose-h2:mb-6 prose-p:text-text-secondary prose-p:leading-relaxed prose-p:mb-6 max-w-none">
          <h2>1. Acceptance of Terms</h2>
          <p>
            By accessing or using the Infinitium website and services, you agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, you must not use our services.
          </p>

          <h2>2. Services & Subscriptions</h2>
          <p>
            Infinitium provides unlimited video editing services through a monthly subscription model. We reserve the right to modify, suspend, or discontinue any aspect of our services at any time.
          </p>

          <h2>3. Intellectual Property</h2>
          <p>
            You retain all ownership rights to the raw footage and final edited materials provided by us during your subscription. However, by using our services, you grant Infinitium a non-exclusive license to use the final edited content for promotional and portfolio purposes unless otherwise agreed upon in writing.
          </p>

          <h2>4. Payment & Billing</h2>
          <p>
            Subscriptions are billed in advance on a monthly basis. All payments are non-refundable. You may pause or cancel your subscription at any time, but no refunds will be issued for partial months.
          </p>

          <h2>5. Limitation of Liability</h2>
          <p>
            Infinitium shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of our services. We do not guarantee specific marketing results or ROI.
          </p>

          <h2>6. Revisions</h2>
          <p>
             We offer unlimited revisions to ensure project satisfaction. However, multiple simultaneous revision requests for different projects may impact turnaround times.
          </p>

          <h2>7. Termination</h2>
          <p>
            We reserve the right to terminate or suspend your access to our services immediately, without prior notice, for conduct that we believe violates these Terms or is harmful to other users or Infinitium.
          </p>
        </article>

      </div>
    </div>
  );
};

export default Terms;
