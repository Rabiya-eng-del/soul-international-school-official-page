import { useState, useRef, useEffect } from 'react';
import { Volume2, VolumeX, Music } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const MusicPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showTooltip, setShowTooltip] = useState(true);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Using a royalty-free educational/inspirational music
  const musicUrl = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3";

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowTooltip(false);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <motion.div 
      className="fixed bottom-6 right-6 z-50"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, duration: 0.5 }}
    >
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="absolute right-full mr-3 top-1/2 -translate-y-1/2 glass-card px-4 py-2 rounded-lg whitespace-nowrap"
          >
            <span className="text-sm text-foreground">🎵 Click to play music!</span>
          </motion.div>
        )}
      </AnimatePresence>
      
      <motion.button
        onClick={togglePlay}
        className="relative w-14 h-14 rounded-full bg-gradient-gold flex items-center justify-center shadow-gold"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        {isPlaying && (
          <motion.div
            className="absolute inset-0 rounded-full bg-primary/30"
            animate={{ scale: [1, 1.5, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        )}
        {isPlaying ? (
          <Volume2 className="w-6 h-6 text-primary-foreground relative z-10" />
        ) : (
          <VolumeX className="w-6 h-6 text-primary-foreground relative z-10" />
        )}
        {isPlaying && (
          <motion.div className="absolute -top-1 -right-1">
            <Music className="w-4 h-4 text-primary animate-bounce" />
          </motion.div>
        )}
      </motion.button>
      
      <audio ref={audioRef} loop>
        <source src={musicUrl} type="audio/mpeg" />
      </audio>
    </motion.div>
  );
};

export default MusicPlayer;
