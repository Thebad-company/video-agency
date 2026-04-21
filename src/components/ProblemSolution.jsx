import React from 'react';

const ProblemSolution = () => {
  return (
    <section className="w-full py-24 md:py-32 bg-bg-primary relative overflow-hidden transition-colors duration-300">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none" style={{ backgroundImage: 'radial-gradient(currentColor 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>

      <div className="max-w-[1200px] mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16 md:mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-border-color bg-card-bg shadow-sm mb-6">
            <span className="text-cyan-400 font-bold text-[10px]">✕</span>
            <span className="text-text-secondary font-bold text-[10px] tracking-widest uppercase">Our Solution</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-text-primary mb-6">
            Why Most Creators Burn Out
          </h2>
          <p className="text-text-secondary text-lg font-medium max-w-2xl leading-relaxed">
            A quick side-by-side of the struggles you shouldn't have to <br className="hidden md:block" /> deal with and how we make sure you don't.
          </p>
        </div>

        {/* Comparison Card */}
        <div className="bg-card-bg rounded-[2.5rem] p-4 md:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-border-color max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Problems Side */}
            <div className="p-8 md:p-12 rounded-[1.5rem] card-hover-premium">
              <h3 className="text-xl font-bold text-text-secondary text-center mb-10">Creators Problem</h3>
              <ul className="space-y-6">
                {[
                  "Editing takes me forever.",
                  "I miss uploads trying to finish videos.",
                  "I hate editing. I just want to record.",
                  "My videos don't look pro enough.",
                  "Captions are a pain to add."
                ].map((problem, i) => (
                  <li key={i} className="flex items-center gap-4 group">
                    <div className="w-6 h-6 rounded-full bg-red-50 dark:bg-red-900/20 flex items-center justify-center flex-shrink-0 group-hover:bg-red-100 transition-colors">
                      <span className="text-red-400 text-[10px] font-black">✕</span>
                    </div>
                    <span className="text-text-secondary font-semibold">{problem}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Solution Side */}
            <div className="bg-[#111] rounded-[1.5rem] p-8 md:p-12 text-white relative overflow-hidden group">
              {/* Subtle background glow */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-400/10 blur-[60px] pointer-events-none transition-opacity opacity-50 group-hover:opacity-100"></div>
              
              <h3 className="text-xl font-bold text-cyan-400 text-center mb-10">Our Solution</h3>
              <ul className="space-y-6">
                {[
                  "Done-for-you edits, always on time.",
                  "Fast turnaround",
                  "You record. We handle the rest.",
                  "Cinematic, clean, and branded.",
                  "Burned-in, style-matched captions."
                ].map((solution, i) => (
                  <li key={i} className="flex items-center gap-4 group/item">
                    <div className="w-6 h-6 rounded-full bg-cyan-400 flex items-center justify-center flex-shrink-0">
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-white font-semibold group-hover/item:text-cyan-100 transition-colors">{solution}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default ProblemSolution;
