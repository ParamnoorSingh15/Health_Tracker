import { HealthEntry } from '../types';

export function calculateHealthScore(entry: Omit<HealthEntry, 'id' | 'score'>): number {
  const { sleepHours, waterIntake, steps, mood, workoutMinutes, screenTime } = entry;

  // Sleep (30%): Optimal between 7 to 9 hours
  let sleepScore = 0;
  if (sleepHours >= 7 && sleepHours <= 9) {
    sleepScore = 30;
  } else if (sleepHours < 7) {
    sleepScore = (sleepHours / 7) * 30;
  } else {
    sleepScore = Math.max(0, 30 - (sleepHours - 9) * 5);
  }

  // Hydration (20%): Optimal 2.5L
  const hydrationScore = Math.min((waterIntake / 2.5) * 20, 20);

  // Steps (20%): Optimal 10,000 steps
  const stepsScore = Math.min((steps / 10000) * 20, 20);

  // Mood (15%): 1-10 scale
  const moodScore = (mood / 10) * 15;

  // Workout (10%): Optimal 30 minutes
  const workoutScore = Math.min((workoutMinutes / 30) * 10, 10);

  // Screen time balance (5%): Less than 4 hours is optimal
  let screenScore = 5;
  if (screenTime > 4) {
    screenScore = Math.max(0, 5 - (screenTime - 4));
  }

  const totalScore = sleepScore + hydrationScore + stepsScore + moodScore + workoutScore + screenScore;
  return Math.round(totalScore);
}
