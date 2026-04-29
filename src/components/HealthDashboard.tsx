import React from 'react';
import { motion } from 'motion/react';
import { useHealth } from '../context/HealthContext';
import { Activity, Droplets, Moon, Smile, Smartphone, Trophy } from 'lucide-react';
import { cn } from '../lib/utils';

interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle: string;
  icon: React.ReactNode;
  progress?: number;
  colorClass: string;
  delay?: number;
}

const MetricCard: React.FC<MetricCardProps> = ({ title, value, subtitle, icon, progress, colorClass, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay }}
    whileHover={{ y: -5 }}
    className="relative overflow-hidden bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 transition-all group"
  >
    {/* Decorative background gradient */}
    <div className={cn("absolute -right-10 -top-10 w-32 h-32 rounded-full opacity-10 blur-3xl transition-opacity group-hover:opacity-30", colorClass)} />
    
    <div className="flex justify-between items-start mb-4">
      <div className={cn("p-3 rounded-xl", colorClass, "bg-opacity-20")}>
        {icon}
      </div>
    </div>
    
    <h3 className="text-xs text-white/40 mb-1">{title}</h3>
    <div className="mt-1 flex items-baseline gap-2">
      <span className="text-3xl font-bold text-white tracking-tight">{value}</span>
      <span className="text-sm font-medium text-white/50">{subtitle}</span>
    </div>

    {progress !== undefined && (
      <div className="mt-4 h-1 w-full bg-white/10 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
          transition={{ duration: 1, delay: delay + 0.2, ease: "easeOut" }}
          className={cn("h-full rounded-full bg-gradient-to-r", colorClass)}
        />
      </div>
    )}
  </motion.div>
);

export const HealthDashboard: React.FC = () => {
  const { entries } = useHealth();
  const latestEntry = entries[0];

  if (!latestEntry) {
    return (
      <div className="text-center py-20 text-slate-500">
        No health data logged yet. Add your first entry!
      </div>
    );
  }

  // Calculate some simple stats based on latest entry
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
      <MetricCard
        title="Daily Health Score"
        value={latestEntry.score}
        subtitle="/ 100"
        icon={<Trophy className="text-[#6C63FF]" size={24} />}
        progress={latestEntry.score}
        colorClass="from-[#6C63FF] to-[#00C2A8]"
        delay={0.1}
      />
      <MetricCard
        title="Sleep Duration"
        value={latestEntry.sleepHours.toFixed(1)}
        subtitle="hours"
        icon={<Moon className="text-indigo-500" size={24} />}
        progress={(latestEntry.sleepHours / 8) * 100}
        colorClass="from-indigo-500 to-purple-500"
        delay={0.2}
      />
      <MetricCard
        title="Hydration"
        value={latestEntry.waterIntake.toFixed(1)}
        subtitle="L"
        icon={<Droplets className="text-blue-500" size={24} />}
        progress={(latestEntry.waterIntake / 2.5) * 100}
        colorClass="from-cyan-500 to-blue-500"
        delay={0.3}
      />
      <MetricCard
        title="Activity"
        value={latestEntry.steps.toLocaleString()}
        subtitle="steps"
        icon={<Activity className="text-emerald-500" size={24} />}
        progress={(latestEntry.steps / 10000) * 100}
        colorClass="from-emerald-400 to-teal-500"
        delay={0.4}
      />
      <MetricCard
        title="Mood Level"
        value={latestEntry.mood}
        subtitle="/ 10"
        icon={<Smile className="text-amber-500" size={24} />}
        progress={(latestEntry.mood / 10) * 100}
        colorClass="from-amber-400 to-orange-500"
        delay={0.5}
      />
       <MetricCard
        title="Screen Time"
        value={latestEntry.screenTime.toFixed(1)}
        subtitle="hours"
        icon={<Smartphone className="text-rose-500" size={24} />}
        progress={100 - (Math.max(0, latestEntry.screenTime - 2) / 6) * 100} // Inverse progress for screen time roughly
        colorClass="from-rose-400 to-red-500"
        delay={0.6}
      />
    </div>
  );
};
