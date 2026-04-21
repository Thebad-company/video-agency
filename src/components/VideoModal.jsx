import React from 'react';

const VideoModal = ({ isOpen, onClose, videoUrl = "" }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/90 backdrop-blur-xl animate-in fade-in duration-300"
        onClick={onClose}
      />
      
      {/* Modal Container */}
      <div className="relative w-full max-w-6xl aspect-video bg-black rounded-3xl overflow-hidden shadow-[0_0_100px_rgba(0,210,255,0.2)] border border-white/10 animate-in zoom-in-95 duration-300">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 z-50 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center backdrop-blur-md border border-white/10 transition-all text-white"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Content Placeholder (Video will go here) */}
        <div className="w-full h-full flex flex-col items-center justify-center gap-6 p-12 text-center">
            <div className="w-24 h-24 bg-gradient-to-r from-[#00d2ff] to-[#3a7bd5] rounded-full flex items-center justify-center animate-pulse shadow-[0_0_40px_rgba(0,210,255,0.4)]">
                <div className="w-0 h-0 border-t-[15px] border-t-transparent border-l-[25px] border-l-white border-b-[15px] border-b-transparent ml-2" />
            </div>
            <div>
                <h3 className="text-white text-3xl md:text-5xl font-impact uppercase tracking-wider mb-2">Production Spotlight</h3>
                <p className="text-white/50 text-base md:text-lg font-medium">Video Player Coming Soon • VA Visual Architecture</p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default VideoModal;
