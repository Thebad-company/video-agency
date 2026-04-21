import React, { useState } from 'react';

const AccordionItem = ({ question, answer, isOpen, onClick }) => {
  return (
    <div className={`mb-4 rounded-2xl overflow-hidden transition-all duration-300 border ${isOpen ? 'bg-card-bg border-transparent shadow-xl' : 'bg-bg-primary border-border-color shadow-sm'}`}>
      <button 
        onClick={onClick}
        className="w-full flex justify-between items-center p-6 text-left focus:outline-none"
      >
        <span className={`text-lg font-bold ${isOpen ? 'text-cyan-400' : 'text-text-primary'}`}>{question}</span>
        <span className={`transform transition-transform duration-300 ${isOpen ? 'rotate-180 text-cyan-400' : 'text-text-primary'}`}>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" /></svg>
        </span>
      </button>
      <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="p-6 pt-0 text-text-secondary font-medium leading-relaxed italic">
          {answer}
        </div>
      </div>
    </div>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: "What types of videos do you edit?",
      answer: "We specialize in YouTube content — from tech reviews and vlogs to shorts, tutorials, podcasts, and cinematic storytelling. If it's for YouTube, we've got it covered."
    },
    {
      question: "How fast is the delivery?",
      answer: "Most first drafts are delivered within 48-72 hours. We prioritize speed without compromising on the quality you expect for your brand."
    },
    {
      question: "Can I request revisions?",
      answer: "Absolutely. We offer unlimited revisions until you're 100% happy with the result. Our goal is to make sure your vision is perfectly realized."
    },
    {
      question: "Do I need to provide all the footage and assets?",
      answer: "Yes, you provide the raw footage and any specific brand assets. We handle the assembly, color grading, sound design, and all the polish."
    },
    {
      question: "What if I'm not happy with the result?",
      answer: "We stand by our work. If you're not satisfied, we'll keep working on it or offer a money-back guarantee for first-time orders if we can't get it right."
    }
  ];

  return (
    <section className="w-full py-24 md:py-32 bg-bg-primary relative overflow-hidden transition-colors duration-300">
       {/* Background Grid Pattern */}
       <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none" style={{ backgroundImage: 'radial-gradient(currentColor 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>

      <div className="max-w-[1240px] mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          
          {/* Left Column */}
          <div className="w-full lg:w-[40%]">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-border-color bg-card-bg shadow-sm mb-6">
              <span className="text-cyan-400 font-bold text-[10px]">+</span>
              <span className="text-text-secondary font-bold text-[10px] tracking-widest uppercase">FAQ</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-bold text-text-primary leading-[1.1] mb-8">
              Got Questions? <br />
              We Got Answers
            </h2>
            <p className="text-text-secondary text-lg font-medium leading-relaxed max-w-sm">
              Straightforward, no-fluff answers to help you feel confident about working with us.
            </p>
          </div>

          {/* Right Column (Accordion) */}
          <div className="w-full lg:w-[60%]">
            {faqs.map((faq, i) => (
              <AccordionItem 
                key={i}
                {...faq}
                isOpen={openIndex === i}
                onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default FAQ;
