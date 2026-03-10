import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, X, Play } from 'lucide-react';
import { Overview } from '../pages/Overview';
import { Monitoring } from '../pages/Monitoring';
import { AppStack } from '../pages/AppStack';
import { QsTACL } from '../pages/QsTACL';
import { Deliverables } from '../pages/Deliverables';

function TitleSlide() {
  return (
    <div className="flex flex-col items-center justify-center h-full min-h-[60vh] text-center space-y-8">
      <div className="w-32 h-32 bg-sky-500/10 rounded-full flex items-center justify-center mb-4 border border-sky-500/20 shadow-[0_0_50px_rgba(14,165,233,0.2)]">
        <div className="w-16 h-16 bg-gradient-to-br from-sky-400 to-blue-600 rounded-lg transform rotate-45"></div>
      </div>
      <h1 className="text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-500 tracking-wider drop-shadow-lg">
        HQ1 PLATFORM
      </h1>
      <p className="text-3xl text-slate-300 max-w-3xl leading-relaxed font-light">
        High-Performance Compute System integrating AMD CPU, FPGA acceleration, and GPU support.
      </p>
      <div className="mt-16 pt-16 border-t border-sky-900/30 text-sky-500/60 uppercase tracking-[0.3em] text-sm font-semibold">
        Requirements & Architecture Draft
      </div>
    </div>
  );
}

const slides = [
  { id: 'title', content: <TitleSlide /> },
  { id: 'overview', content: <Overview /> },
  { id: 'monitoring', content: <Monitoring /> },
  { id: 'appstack', content: <AppStack /> },
  { id: 'qstacl', content: <QsTACL /> },
  { id: 'deliverables', content: <Deliverables /> },
];

export function Presentation({ onClose }: { onClose: () => void }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        setCurrentSlide(s => Math.min(slides.length - 1, s + 1));
      } else if (e.key === 'ArrowLeft') {
        setCurrentSlide(s => Math.max(0, s - 1));
      } else if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div className="fixed inset-0 bg-[#03050a] z-50 flex flex-col font-sans text-slate-200">
      {/* Top bar - visible on hover */}
      <div className="flex justify-between items-center p-6 opacity-0 hover:opacity-100 transition-opacity duration-300 absolute top-0 left-0 right-0 z-50 bg-gradient-to-b from-black/80 to-transparent">
        <div className="text-slate-400 font-medium tracking-wide">
          Slide {currentSlide + 1} of {slides.length}
        </div>
        <button 
          onClick={onClose} 
          className="p-3 bg-slate-800/80 hover:bg-red-500/20 hover:text-red-400 rounded-full text-white transition-colors border border-slate-700/50 hover:border-red-500/50"
          title="Exit Presentation (Esc)"
        >
          <X size={24} />
        </button>
      </div>

      {/* Slide Content */}
      <div className="flex-1 flex items-center justify-center p-12 relative overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, x: 100, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -100, scale: 0.95 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="w-full max-w-7xl max-h-full overflow-y-auto scrollbar-hide"
          >
            {slides[currentSlide].content}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Controls - visible on hover */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center space-x-6 bg-slate-900/90 backdrop-blur-md px-8 py-4 rounded-full border border-sky-900/50 opacity-0 hover:opacity-100 transition-opacity duration-300 shadow-[0_10px_40px_rgba(0,0,0,0.5)] z-50">
        <button 
          onClick={() => setCurrentSlide(s => Math.max(0, s - 1))} 
          disabled={currentSlide === 0} 
          className="p-2 text-slate-400 hover:text-sky-400 disabled:opacity-30 transition-colors"
        >
          <ChevronLeft size={28} />
        </button>
        
        <div className="flex space-x-3">
          {slides.map((_, i) => (
            <button 
              key={i} 
              onClick={() => setCurrentSlide(i)} 
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                i === currentSlide 
                  ? 'bg-sky-400 scale-125 shadow-[0_0_10px_rgba(14,165,233,0.8)]' 
                  : 'bg-slate-600 hover:bg-slate-400'
              }`} 
            />
          ))}
        </div>
        
        <button 
          onClick={() => setCurrentSlide(s => Math.min(slides.length - 1, s + 1))} 
          disabled={currentSlide === slides.length - 1} 
          className="p-2 text-slate-400 hover:text-sky-400 disabled:opacity-30 transition-colors"
        >
          <ChevronRight size={28} />
        </button>
      </div>
    </div>
  );
}
