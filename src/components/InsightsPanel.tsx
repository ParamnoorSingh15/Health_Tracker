import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useHealth } from '../context/HealthContext';
import { generateInsights } from '../utils/insightGenerator';
import { Lightbulb, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { cn } from '../lib/utils';

export const InsightsPanel: React.FC = () => {
  const { entries } = useHealth();
  
  const insights = useMemo(() => generateInsights(entries), [entries]);

  if (entries.length === 0) return null;

  return (
    <div className="mb-10">
      <div className="flex items-center gap-2 mb-4">
        <Lightbulb className="text-amber-400" size={20} />
        <h2 className="text-xl font-semibold text-white tracking-tight">Smart Insights</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <AnimatePresence>
          {insights.map((insight, index) => (
            <motion.div
              key={insight.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="p-5 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 relative overflow-hidden group"
            >
              <div className="flex items-start gap-4">
                <div className={cn(
                  "p-2 rounded-xl flex items-center justify-center",
                  insight.type === 'positive' ? "bg-[#00C2A8]/20 text-[#00C2A8]" :
                  insight.type === 'negative' ? "bg-[#6C63FF]/20 text-[#6C63FF]" :
                  "bg-white/10 text-white/70"
                )}>
                  {insight.type === 'positive' ? <TrendingUp size={18} /> :
                   insight.type === 'negative' ? <TrendingDown size={18} /> :
                   <Minus size={18} />}
                </div>
                <p className="text-white/70 text-sm font-medium leading-relaxed">
                  {insight.message}
                </p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};
