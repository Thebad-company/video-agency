import React, { useRef, useEffect } from 'react';

const FeatureItem = ({ number, title, subtitle, description, img, reverse = false }) => {
  const imgRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          imgRef.current.style.setProperty('--reveal-progress', entry.intersectionRatio);
        }
      },
      { threshold: Array.from({ length: 101 }, (_, i) => i / 100) }
    );

    if (imgRef.current) observer.observe(imgRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={`flex flex-col ${reverse ? 'md:flex-row-reverse' : 'md:flex-row'} items-center justify-between max-w-[1200px] mx-auto px-6 md:px-12 gap-12 md:gap-20 w-full`}>
      <div className="w-full md:w-1/2 h-[350px] md:h-[500px] relative flex justify-center items-center">
        <div 
          ref={imgRef}
          className="w-full h-full bg-cover bg-center bg-gray-300 brush-reveal-img" 
          style={{ backgroundImage: `url(${img})` }}
        />
      </div>
      <div className="w-full md:w-1/2 max-lg">
        <span className="font-bold text-lg mb-4 block tracking-wider" style={{ color: number === '01' ? '#5E4DFF' : number === '02' ? '#EAB308' : number === '03' ? '#EC4899' : number === '04' ? '#06B6D4' : '#F97316' }}>{number}</span>
        <h2 className="text-4xl md:text-5xl font-normal text-text-primary leading-[1.15] mb-6">
          {title} <br />
          <span className="italic font-semibold" style={{ color: number === '01' ? '#5E4DFF' : number === '02' ? '#EAB308' : number === '03' ? '#EC4899' : number === '04' ? '#06B6D4' : '#F97316' }}>{subtitle}</span>
        </h2>
        <p className="text-text-secondary text-base md:text-lg leading-relaxed">{description}</p>
      </div>
    </div>
  );
};

const Features = () => {
  const features = [
    { number: '01', title: 'Ideas Rooted in', subtitle: 'Strategy', description: "As the expression goes, \"if an incredibly creative idea falls in the forest and no one is around to hear it, it doesn't make a noise.\" In other words, we'll help you nail your strategy so it's the good kind of noisy (read, impactful).", img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80' },
    { number: '02', title: 'Unmatched', subtitle: 'Production', description: "We don't just shoot video. We craft visual experiences. Our production team uses top-tier equipment and cinematic techniques to ensure every frame reflects the quality of your brand and captivates your audience.", img: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=1000&q=80', reverse: true },
    { number: '03', title: 'Data-Driven', subtitle: 'Distribution', description: "A beautiful video means nothing if the right people don't see it. We utilize advanced analytics and targeted distribution strategies to ensure your content reaches its maximum potential and drives measurable ROI.", img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80' },
    { number: '04', title: 'Masterful', subtitle: 'Post-Production', description: "This is where the magic happens. Our award-winning editors, colorists, and sound designers meticulously refine every detail, turning raw footage into a cohesive, scroll-stopping masterpiece.", img: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=1000&q=80', reverse: true },
    { number: '05', title: 'Continuous', subtitle: 'Optimization', description: "We don't just deliver and disappear. We monitor campaign performance, A/B test variations, and iterate on the creative to ensure your videos are always hitting the highest possible conversion rates.", img: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=80' }
  ];

  return (
    <section className="w-full bg-bg-primary py-16 md:py-32 flex flex-col gap-24 md:gap-40 overflow-hidden relative z-20">
      {features.map((f, i) => <FeatureItem key={i} {...f} />)}
    </section>
  );
};

export default Features;
