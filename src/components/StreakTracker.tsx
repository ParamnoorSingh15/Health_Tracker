import React from 'react';
import { motion } from 'motion/react';
import { Flame } from 'lucide-react';
import { useHealth } from '../context/HealthContext';

export const StreakTracker: React.FC = () => {
  const { streak } = useHealth();

  if (streak === 0) return null;

  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="bg-gradient-to-br from-[#6C63FF] to-[#00C2A8] px-4 py-2 rounded-xl flex items-center gap-2 shadow-lg shadow-[#6C63FF]/20"
    >
      <motion.div
        animate={{ 
          scale: [1, 1.2, 1],
          rotate: [0, -5, 5, 0]
        }}
        transition={{ 
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <Flame className="text-white fill-white" size={20} />
      </motion.div>
      <div className="flex flex-col">
          <span className="text-[10px] font-bold text-white uppercase tracking-wider leading-none">Current Streak</span>
          <span className="font-extrabold text-white leading-tight">
            {streak} DAYS
          </span>
      </div>
    </motion.div>
  );
};
