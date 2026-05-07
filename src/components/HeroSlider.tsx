import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import BirdImage from './BirdImage';
import { COMMON_BIRDS } from '../data/birds';
import { BIRD_IMAGES } from '../data/birdImages';

export default function HeroSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const sliderBirds = useMemo(() => {
    // Select 4 random birds for the slider
    const shuffled = [...COMMON_BIRDS].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, 4).map(bird => ({
      id: bird.id,
      name: bird.name,
      fallbackUrl: BIRD_IMAGES[bird.name]
    }));
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % sliderBirds.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [sliderBirds.length]);

  const next = () => setCurrentIndex((prev) => (prev + 1) % sliderBirds.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + sliderBirds.length) % sliderBirds.length);

  return (
    <div className="relative h-[60vh] min-h-[400px] w-full overflow-hidden rounded-3xl mx-auto max-w-7xl bg-sand-100">
      <AnimatePresence mode="popLayout">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="absolute inset-0 w-full h-full"
        >
          <BirdImage 
            birdId={sliderBirds[currentIndex].id}
            birdName={sliderBirds[currentIndex].name}
            fallbackUrl={sliderBirds[currentIndex].fallbackUrl}
            className="w-full h-full object-cover object-[center_30%]"
          />
        </motion.div>
      </AnimatePresence>
      
      {/* Overlay gradient for text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-sage-600/60 to-transparent" />

      <div className="absolute bottom-0 left-0 w-full p-8 md:p-16 text-white text-center md:text-left">
        <motion.h1 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-4xl md:text-6xl font-bold mb-4 tracking-tight"
        >
          Discover UK Garden Birds
        </motion.h1>
        <motion.p 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="text-lg md:text-2xl font-light max-w-2xl text-sand-50/90"
        >
          Explore, track, and protect the incredible wildlife right outside your window.
        </motion.p>
      </div>

      <div className="absolute right-4 bottom-4 md:bottom-8 md:right-8 flex gap-2">
        <button onClick={prev} className="p-3 rounded-full bg-white/20 backdrop-blur-md hover:bg-white/40 transition-colors text-white">
          <ChevronLeft size={24} />
        </button>
        <button onClick={next} className="p-3 rounded-full bg-white/20 backdrop-blur-md hover:bg-white/40 transition-colors text-white">
          <ChevronRight size={24} />
        </button>
      </div>
    </div>
  );
}
