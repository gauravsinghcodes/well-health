import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ANNOUNCEMENTS } from '@/data/products';

export function AnnouncementBar() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % ANNOUNCEMENTS.length);
    }, 4500);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="relative z-50 bg-[#0C1F18] text-[#FAF7F2] h-9 flex items-center justify-center px-4 overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.p
          key={index}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="text-[11px] sm:text-xs font-normal tracking-[0.06em] uppercase text-center text-[#FAF7F2]/90 truncate"
        >
          {ANNOUNCEMENTS[index]}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}
