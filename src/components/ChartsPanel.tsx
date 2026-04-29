import React, { useMemo } from 'react';
import { motion } from 'motion/react';
import {
  LineChart, Line, BarChart, Bar, AreaChart, Area, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { useHealth } from '../context/HealthContext';
import { parseISO, format } from 'date-fns';

const ChartCard: React.FC<{ title: string; children: React.ReactNode; delay: number }> = ({ title, children, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay }}
    className="bg-[#111827]/60 backdrop-blur-xl rounded-3xl p-6 border border-white/10 shadow-lg"
  >
    <h3 className="text-lg font-semibold text-white/80 mb-6 font-sans tracking-tight">{title}</h3>
    <div className="h-64 w-full">
      {children}
    </div>
  </motion.div>
);

export const ChartsPanel: React.FC = () => {
  const { entries } = useHealth();

  const chartData = useMemo(() => {
    return [...entries].reverse().map(e => ({
      name: format(parseISO(e.date), 'EEE'), // Mon, Tue, etc.
      fullDate: e.date,
      sleep: Number(e.sleepHours.toFixed(1)),
      steps: e.steps,
      hydration: Number(e.waterIntake.toFixed(1)),
      screenTime: Number(e.screenTime.toFixed(1)),
      workout: e.workoutMinutes,
    }));
  }, [entries]);

  const latestEntry = entries[0];
  const pieData = latestEntry ? [
    { name: 'Sleep', value: latestEntry.sleepHours, color: '#6366f1' },
    { name: 'Screen', value: latestEntry.screenTime, color: '#f43f5e' },
    { name: 'Workout', value: latestEntry.workoutMinutes / 60, color: '#10b981' },
    { name: 'Other', value: Math.max(0, 24 - latestEntry.sleepHours - latestEntry.screenTime - (latestEntry.workoutMinutes / 60)), color: '#94a3b8' }
  ] : [];

  if (entries.length === 0) return null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
      {/* Line Chart - Sleep Trend */}
      <ChartCard title="Sleep Trend" delay={0.1}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: 'rgba(255,255,255,0.4)', fontSize: 10}} dy={10} />
            <YAxis axisLine={false} tickLine={false} tick={{fill: 'rgba(255,255,255,0.4)', fontSize: 10}} dx={-10} />
            <Tooltip 
              contentStyle={{ borderRadius: '16px', border: '1px solid rgba(255,255,255,0.1)', backgroundColor: 'rgba(17,24,39,0.9)', color: '#f8fafc', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.5)' }}
              itemStyle={{ color: '#e2e8f0' }}
            />
            <Line 
              type="monotone" 
              dataKey="sleep" 
              stroke="#6C63FF" 
              strokeWidth={4} 
              dot={{ r: 4, strokeWidth: 2, fill: '#0F172A' }} 
              activeDot={{ r: 6, strokeWidth: 0, fill: '#6C63FF' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* Bar Chart - Steps */}
      <ChartCard title="Weekly Steps" delay={0.2}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} barSize={24}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: 'rgba(255,255,255,0.4)', fontSize: 10}} dy={10} />
            <YAxis axisLine={false} tickLine={false} tick={{fill: 'rgba(255,255,255,0.4)', fontSize: 10}} dx={-10} />
            <Tooltip
              cursor={{ fill: 'rgba(255,255,255,0.05)' }}
              contentStyle={{ borderRadius: '16px', border: '1px solid rgba(255,255,255,0.1)', backgroundColor: 'rgba(17,24,39,0.9)', color: '#f8fafc' }}
            />
            <Bar dataKey="steps" fill="#00C2A8" radius={[12, 12, 12, 12]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* Area Chart - Hydration */}
      <ChartCard title="Hydration Pattern" delay={0.3}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="colorHydration" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#38BDF8" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#38BDF8" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: 'rgba(255,255,255,0.4)', fontSize: 10}} dy={10} />
            <YAxis axisLine={false} tickLine={false} tick={{fill: 'rgba(255,255,255,0.4)', fontSize: 10}} dx={-10} />
            <Tooltip contentStyle={{ borderRadius: '16px', border: '1px solid rgba(255,255,255,0.1)', backgroundColor: 'rgba(17,24,39,0.9)', color: '#f8fafc' }} />
            <Area type="monotone" dataKey="hydration" stroke="#38BDF8" strokeWidth={3} fillOpacity={1} fill="url(#colorHydration)" />
          </AreaChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* Pie Chart - Today's Balance */}
      <ChartCard title="Today's Time Balance" delay={0.4}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
              stroke="none"
            >
              <Cell fill="#6C63FF" />
              <Cell fill="#FACC15" />
              <Cell fill="#00C2A8" />
              <Cell fill="#A855F7" />
            </Pie>
            <Tooltip 
              formatter={(value: number) => [`${value.toFixed(1)} hrs`, '']}
              contentStyle={{ borderRadius: '16px', border: '1px solid rgba(255,255,255,0.1)', backgroundColor: 'rgba(17,24,39,0.9)', color: '#f8fafc' }}
            />
            <Legend iconType="circle" wrapperStyle={{ fontSize: '10px', color: 'rgba(255,255,255,0.4)' }} />
          </PieChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>
  );
};
