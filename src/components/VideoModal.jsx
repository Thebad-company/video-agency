import React, { useRef, useEffect } from 'react';

const VideoModal = ({ isOpen, onClose, videoUrl = "" }) => {
  const videoRef = useRef(null);

  useEffect(() => {
    if (isOpen && videoRef.current) {
      videoRef.current.play().catch(error => {
        console.log("Video autoplay failed:", error);
      });
    }
  }, [isOpen, videoUrl]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/95 backdrop-blur-xl animate-in fade-in duration-300"
        onClick={onClose}
      />
      
      {/* Modal Container */}
      <div className="relative w-full max-w-6xl aspect-video bg-black rounded-3xl overflow-hidden shadow-[0_0_100px_rgba(0,210,255,0.3)] border border-white/10 animate-in zoom-in-95 duration-300">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 z-50 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center backdrop-blur-md border border-white/10 transition-all text-white group"
        >
          <svg className="w-6 h-6 group-hover:rotate-90 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Video Player */}
        <div className="w-full h-full bg-black flex items-center justify-center">
            {videoUrl ? (
                <video 
                    ref={videoRef}
                    src={videoUrl}
                    className="w-full h-full object-contain"
                    controls
                    autoPlay
                    playsInline
                />
            ) : (
                <div className="w-full h-full flex flex-col items-center justify-center gap-6 p-12 text-center">
                    <div className="w-24 h-24 bg-gradient-to-r from-[#00d2ff] to-[#3a7bd5] rounded-full flex items-center justify-center animate-pulse shadow-[0_0_40px_rgba(0,210,255,0.4)]">
                        <div className="w-0 h-0 border-t-[15px] border-t-transparent border-l-[25px] border-l-white border-b-[15px] border-b-transparent ml-2" />
                    </div>
                    <div>
                        <h3 className="text-white text-3xl md:text-5xl font-impact uppercase tracking-wider mb-2">Production Spotlight</h3>
                        <p className="text-white/50 text-base md:text-lg font-medium">Video Content Loading • Infinitium Visual Architecture</p>
                    </div>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default VideoModal;
