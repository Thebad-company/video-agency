import React from 'react';

const Clients = () => {
  const clients = [
    { 
      name: 'MONTRA', 
      logo: '/clients/montra.svg', 
      darkLogo: '/clients/montra_dark_logo.png' 
    },
    { name: 'ROCKMAN', logo: '/clients/rockman.png' },
    { name: 'OXXY', logo: '/clients/oxxy_logo.png' },
    { 
      name: 'WISHTUNE', 
      logo: '/clients/wishtune.png', 
      darkLogo: '/clients/wishtune_dark_logo.png' 
    }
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
            {clients.map((client, i) => (
              <div key={i} className="px-16">{client.name}</div>
            ))}
            {clients.map((client, i) => (
              <div key={i + clients.length} className="px-16">{client.name}</div>
            ))}
          </div>
        </div>

        {/* Logo Grid */}
        <div className="px-6 md:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-border-color border border-border-color rounded-2xl overflow-hidden shadow-2xl">
            {clients.map((client, i) => (
              <div key={i} className="client-card bg-bg-primary aspect-video flex items-center justify-center p-8 transition-colors duration-300">
                {client.darkLogo ? (
                  <>
                    <img 
                      src={client.darkLogo} 
                      alt={client.name} 
                      className={`w-auto object-contain transition-all duration-300 pointer-events-none dark:hidden block
                        ${client.name === 'WISHTUNE' ? 'max-h-16 md:max-h-24' : 'max-h-8 md:max-h-12'}`} 
                    />
                    <img 
                      src={client.logo} 
                      alt={client.name} 
                      className={`w-auto object-contain transition-all duration-300 pointer-events-none hidden dark:block
                        ${client.name === 'WISHTUNE' ? 'max-h-16 md:max-h-24' : 'max-h-8 md:max-h-12'}`} 
                    />
                  </>
                ) : (
                  <img 
                    src={client.logo} 
                    alt={client.name} 
                    className={`w-auto object-contain transition-all duration-300 pointer-events-none 
                      ${client.name === 'WISHTUNE' ? 'max-h-16 md:max-h-24' : 'max-h-8 md:max-h-12'} 
                      ${client.name === 'ROCKMAN' ? 'brightness-100 dark:brightness-0 dark:invert' : ''}`} 
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Clients;
