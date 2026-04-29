export interface HealthEntry {
  id: string;
  date: string; // ISO date string (YYYY-MM-DD)
  sleepHours: number;
  waterIntake: number; // liters
  steps: number;
  screenTime: number; // hours
  mood: number; // 1-10
  workoutMinutes: number;
  score: number;
}
