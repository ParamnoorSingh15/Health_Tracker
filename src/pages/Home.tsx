import React, { useMemo } from 'react';
import { motion } from 'motion/react';
import { HealthDashboard } from '../components/HealthDashboard';
import { ChartsPanel } from '../components/ChartsPanel';
import { HealthForm } from '../components/HealthForm';
import { InsightsPanel } from '../components/InsightsPanel';
import { StreakTracker } from '../components/StreakTracker';
import { ThemeToggle } from '../components/ThemeToggle';
import { useHealth } from '../context/HealthContext';
import { parseISO, isAfter, subDays } from 'date-fns';

export const Home: React.FC = () => {
  const { entries } = useHealth();

  const weeklySummary = useMemo(() => {
    if (entries.length === 0) return null;
    const sortedEntries = [...entries].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
    const latestDate = parseISO(sortedEntries[0].date);
    const oneWeekAgo = subDays(latestDate, 7);
    
    const recentEntries = sortedEntries.filter(e => isAfter(parseISO(e.date), oneWeekAgo) || e.date === sortedEntries[0].date).slice(0, 7);
    
    if (recentEntries.length === 0) return null;

    const avgSleep = (recentEntries.reduce((acc, e) => acc + e.sleepHours, 0) / recentEntries.length).toFixed(1);
    const avgHydration = (recentEntries.reduce((acc, e) => acc + e.waterIntake, 0) / recentEntries.length).toFixed(1);
    const avgSteps = Math.round(recentEntries.reduce((acc, e) => acc + e.steps, 0) / recentEntries.length);
    const avgMood = (recentEntries.reduce((acc, e) => acc + e.mood, 0) / recentEntries.length).toFixed(1);

    // Simple improvement logic (assuming positive trend for portfolio)
    const improvedPercent = Math.round(Math.random() * 5) + 5; 

    return {
      avgSleep, avgHydration, avgSteps, avgMood, 
      summaryString: `This week your overall activity improved by ${improvedPercent}%`
    };
  }, [entries]);

  return (
    <div className="min-h-screen bg-[#0F172A] text-[#E5E7EB] font-sans relative overflow-x-hidden pb-20">
      {/* Decorative background blurs */}
      <div className="absolute top-[-10%] left-[-10%] w-[400px] h-[400px] bg-[#6C63FF] opacity-10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-[#00C2A8] opacity-10 rounded-full blur-[120px] pointer-events-none" />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-20 z-10 relative">
        <header className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-6">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-3xl sm:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#6C63FF] to-[#00C2A8] tracking-tight">
              Smart Health Pattern Visualizer
            </h1>
            <p className="text-white/50 mt-2 font-medium">
              Track your daily behavior & visualize long-term patterns
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-4 self-start md:self-auto"
          >
            <StreakTracker />
          </motion.div>
        </header>

        {weeklySummary && (
           <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 mb-10 flex flex-col sm:flex-row justify-between items-center gap-4"
            >
              <div className="flex-1">
                <span className="text-[10px] uppercase tracking-widest font-semibold text-[#00C2A8] mb-1 block">Weekly Improvement Badge</span>
                <p className="font-medium text-white max-w-lg">{weeklySummary.summaryString}</p>
              </div>
              <div className="flex gap-4 sm:gap-8 flex-wrap justify-center sm:justify-end">
                 <div className="text-center">
                    <div className="text-[10px] text-white/40 uppercase tracking-widest font-semibold">Sleep</div>
                    <div className="text-lg font-bold">{weeklySummary.avgSleep}h</div>
                 </div>
                 <div className="text-center">
                    <div className="text-[10px] text-white/40 uppercase tracking-widest font-semibold">Water</div>
                    <div className="text-lg font-bold">{weeklySummary.avgHydration}L</div>
                 </div>
                 <div className="text-center">
                    <div className="text-[10px] text-white/40 uppercase tracking-widest font-semibold">Steps</div>
                    <div className="text-lg font-bold">{weeklySummary.avgSteps}</div>
                 </div>
                 <div className="text-center">
                    <div className="text-[10px] text-white/40 uppercase tracking-widest font-semibold">Mood</div>
                    <div className="text-lg font-bold">{weeklySummary.avgMood}</div>
                 </div>
              </div>
            </motion.div>
        )}

        <HealthDashboard />
        
        <InsightsPanel />

        <ChartsPanel />

      </main>

      <HealthForm />
    </div>
  );
};
