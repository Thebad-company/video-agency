import React from 'react';

const Clients = () => {
  const clients = [
    { name: 'Adobe', logo: 'https://cdn.worldvectorlogo.com/logos/adobe-2.svg' },
    { name: 'Nike', logo: 'https://cdn.worldvectorlogo.com/logos/nike-11.svg' },
    { name: 'Red Bull', logo: 'https://cdn.worldvectorlogo.com/logos/red-bull-2.svg' },
    { name: 'Spotify', logo: 'https://cdn.worldvectorlogo.com/logos/spotify-1.svg' },
    { name: 'Sony', logo: 'https://cdn.worldvectorlogo.com/logos/sony-logo.svg' },
    { name: 'Coca Cola', logo: 'https://cdn.worldvectorlogo.com/logos/coca-cola-2021.svg' },
    { name: 'Samsung', logo: 'https://cdn.worldvectorlogo.com/logos/samsung-7.svg' },
    { name: 'Netflix', logo: 'https://cdn.worldvectorlogo.com/logos/netflix-3.svg' },
    { name: 'Pepsi', logo: 'https://cdn.worldvectorlogo.com/logos/pepsi-1.svg' },
    { name: 'Lexus', logo: 'https://cdn.worldvectorlogo.com/logos/lexus-2.svg' },
    { name: 'Tesla', logo: 'https://cdn.worldvectorlogo.com/logos/tesla-9.svg' },
    { name: 'Panasonic', logo: 'https://cdn.worldvectorlogo.com/logos/panasonic-1.svg' }
  ];

  return (
    <section className="w-full bg-bg-primary py-24 md:py-32 border-y border-border-color z-20 relative overflow-hidden transition-colors duration-300">
      <div className="max-w-[1600px] mx-auto">
        <div className="px-6 md:px-12 mb-16 text-center md:text-left">
          <span className="text-accent-primary font-bold text-sm uppercase tracking-[0.3em] mb-4 block">Social Proof</span>
          <h2 className="font-impact text-5xl md:text-7xl uppercase text-text-primary leading-tight">
            TRUSTED BY GLOBAL <br className="hidden md:block" /> <span className="text-gradient">STORYTELLERS.</span>
          </h2>
        </div>

        {/* Marquee Background */}
        <div className="marquee-container mb-20 overflow-hidden whitespace-nowrap">
          <div className="marquee-content inline-flex font-impact text-7xl md:text-9xl uppercase text-transparent animate-marquee" style={{ WebkitTextStroke: '1.5px var(--text-primary)', opacity: 0.1 }}>
            {['Adobe', 'Nike', 'Red Bull', 'Spotify', 'Sony', 'Coca Cola', 'Samsung'].map((name, i) => (
              <div key={i} className="px-16">{name}</div>
            ))}
            {['Adobe', 'Nike', 'Red Bull', 'Spotify', 'Sony', 'Coca Cola', 'Samsung'].map((name, i) => (
              <div key={i+7} className="px-16">{name}</div>
            ))}
          </div>
        </div>

        {/* Logo Grid */}
        <div className="px-6 md:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-px bg-border-color border border-border-color rounded-2xl overflow-hidden shadow-2xl">
            {clients.map((client, i) => (
              <div key={i} className="client-card bg-bg-primary aspect-video flex items-center justify-center p-8 transition-colors duration-300">
                <img src={client.logo} alt={client.name} className="max-h-8 md:max-h-12 w-auto object-contain transition-all duration-300" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Clients;
