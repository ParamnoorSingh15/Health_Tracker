import React, { createContext, useContext, useState, useEffect } from 'react';
import { HealthEntry } from '../types';
import { calculateHealthScore } from '../utils/healthScoreCalculator';
import { subDays, format } from 'date-fns';

interface HealthContextType {
  entries: HealthEntry[];
  addEntry: (entry: Omit<HealthEntry, 'id' | 'score'>) => void;
  streak: number;
}

const HealthContext = createContext<HealthContextType | undefined>(undefined);

// Generate dummy data for the last 7 days so charts look good out of the box
const generateInitialData = (): HealthEntry[] => {
  const data: HealthEntry[] = [];
  const today = new Date();
  
  for (let i = 6; i >= 0; i--) {
    const d = subDays(today, i);
    const dateStr = format(d, 'yyyy-MM-dd');
    
    // Add some random variation
    const sleepHours = 6.5 + Math.random() * 2;
    const waterIntake = 1.5 + Math.random() * 1.5;
    const steps = 6000 + Math.random() * 5000;
    const screenTime = 3 + Math.random() * 4;
    const mood = Math.round(6 + Math.random() * 4);
    const workoutMinutes = Math.random() > 0.3 ? 20 + Math.random() * 40 : 0;
    
    const entryData = {
      date: dateStr,
      sleepHours,
      waterIntake,
      steps,
      screenTime,
      mood,
      workoutMinutes,
    };
    
    data.push({
      id: `mock-${i}`,
      ...entryData,
      score: calculateHealthScore(entryData),
    });
  }
  
  return data.reverse(); // newest first
};

export const HealthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [entries, setEntries] = useState<HealthEntry[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('health_entries');
    if (saved) {
      setEntries(JSON.parse(saved));
    } else {
      const initial = generateInitialData();
      setEntries(initial);
      localStorage.setItem('health_entries', JSON.stringify(initial));
    }
    setIsLoaded(true);
  }, []);

  const addEntry = (entryData: Omit<HealthEntry, 'id' | 'score'>) => {
    const newEntry: HealthEntry = {
      id: crypto.randomUUID(),
      ...entryData,
      score: calculateHealthScore(entryData),
    };

    // Remove if there's already an entry for this date and replace it, or just add it
    setEntries((prev) => {
      const filtered = prev.filter(e => e.date !== entryData.date);
      const updated = [newEntry, ...filtered].sort(
        (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
      );
      localStorage.setItem('health_entries', JSON.stringify(updated));
      return updated;
    });
  };

  // Calculate streak: consecutive days with score >= 70
  const calculateStreak = () => {
    if (entries.length === 0) return 0;
    let streak = 0;
    let currentDate = new Date();
    
    // Simplistic streak logic: just count backward through entries if they are contiguous days
    for (const entry of entries) {
      if (entry.score >= 70) {
        // We're ignoring strict date diffing for simple streak logic, just counting good entries
        streak++;
      } else {
        break;
      }
    }
    return streak;
  };

  if (!isLoaded) return null;

  return (
    <HealthContext.Provider value={{ entries, addEntry, streak: calculateStreak() }}>
      {children}
    </HealthContext.Provider>
  );
};

export const useHealth = () => {
  const context = useContext(HealthContext);
  if (context === undefined) {
    throw new Error('useHealth must be used within a HealthProvider');
  }
  return context;
};
