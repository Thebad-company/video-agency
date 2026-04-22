import React from 'react';

const ProblemSolution = () => {
  return (
    <section id="solution" className="w-full pt-4 pb-24 md:pt-8 md:pb-32 bg-bg-primary relative overflow-hidden transition-colors duration-300">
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Problems Side */}
            <div className="p-8 md:p-12 rounded-[1.5rem] border border-border-color bg-card-bg transition-all duration-500 hover:scale-[1.02] hover:-translate-y-2 hover:bg-[#050505] hover:border-red-500/30 hover:shadow-[0_30px_60px_rgba(239,68,68,0.15)] group/problem">
              <h3 className="text-xl font-bold text-text-secondary text-center mb-10 group-hover/problem:text-red-400 transition-colors uppercase tracking-widest">Creators Problem</h3>
              <ul className="space-y-6">
                {[
                  "Editing takes me forever.",
                  "I miss uploads trying to finish videos.",
                  "I hate editing. I just want to record.",
                  "My videos don't look pro enough.",
                  "Captions are a pain to add."
                ].map((problem, i) => (
                  <li key={i} className="flex items-center gap-4 group/item">
                    <div className="w-6 h-6 rounded-full bg-red-50 dark:bg-red-900/20 flex items-center justify-center flex-shrink-0 group-hover/problem:bg-red-500/20 transition-colors">
                      <span className="text-red-400 text-[10px] font-black">✕</span>
                    </div>
                    <span className="text-text-secondary font-semibold group-hover/problem:text-white transition-colors">{problem}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Solution Side */}
            <div className="bg-[#111] rounded-[1.5rem] p-8 md:p-12 text-white relative overflow-hidden transition-all duration-500 hover:scale-[1.02] hover:-translate-y-2 hover:border-cyan-400/30 border border-transparent hover:shadow-[0_30px_60px_rgba(0,210,255,0.25)] group/solution">
              {/* Animated glow background */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-400/20 blur-[60px] pointer-events-none transition-opacity opacity-0 group-hover/solution:opacity-100"></div>
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-purple-500/10 blur-[60px] pointer-events-none transition-opacity opacity-0 group-hover/solution:opacity-100"></div>

              <h3 className="text-xl font-bold text-cyan-400 text-center mb-10 uppercase tracking-widest group-hover/solution:drop-shadow-[0_0_10px_rgba(34,211,238,0.8)] transition-all">Our Solution</h3>
              <ul className="space-y-6 relative z-10">
                {[
                  "Done-for-you edits, always on time.",
                  "Fast turnaround",
                  "You record. We handle the rest.",
                  "Cinematic, clean, and branded.",
                  "Burned-in, style-matched captions."
                ].map((solution, i) => (
                  <li key={i} className="flex items-center gap-4 group/item">
                    <div className="w-6 h-6 rounded-full bg-cyan-400 flex items-center justify-center flex-shrink-0 shadow-[0_0_15px_rgba(0,210,255,0.4)] group-hover/solution:scale-110 transition-transform">
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-white font-semibold group-hover/solution:text-cyan-100 transition-colors">{solution}</span>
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
