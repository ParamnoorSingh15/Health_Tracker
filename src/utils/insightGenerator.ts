import { HealthEntry } from '../types';
import { subDays, parseISO, isAfter } from 'date-fns';

export interface Insight {
  id: string;
  type: 'positive' | 'negative' | 'neutral';
  message: string;
}

export function generateInsights(entries: HealthEntry[]): Insight[] {
  if (entries.length < 2) {
    return [
      {
        id: 'welcome',
        type: 'neutral',
        message: 'Log more data over the next few days to unlock personalized insights.',
      },
    ];
  }

  // Sort entries by date descending
  const sortedEntries = [...entries].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  const latestEntry = sortedEntries[0];
  
  // Calculate averages for the past week (excluding the latest entry)
  const oneWeekAgo = subDays(new Date(latestEntry.date), 7);
  const previousWeekEntries = sortedEntries.slice(1).filter((e) => isAfter(parseISO(e.date), oneWeekAgo));

  const insights: Insight[] = [];

  if (previousWeekEntries.length > 0) {
    const avgSleep = previousWeekEntries.reduce((sum, e) => sum + e.sleepHours, 0) / previousWeekEntries.length;
    const avgScreenTime = previousWeekEntries.reduce((sum, e) => sum + e.screenTime, 0) / previousWeekEntries.length;
    const avgHydration = previousWeekEntries.reduce((sum, e) => sum + e.waterIntake, 0) / previousWeekEntries.length;

    // Sleep insight
    const sleepDiff = latestEntry.sleepHours - avgSleep;
    const sleepPercent = Math.abs((sleepDiff / avgSleep) * 100).toFixed(0);
    if (sleepDiff < -1) {
      insights.push({
        id: 'sleep-less',
        type: 'negative',
        message: `You slept ${sleepPercent}% less than your weekly average.`,
      });
    } else if (sleepDiff > 0.5 && latestEntry.sleepHours <= 9) {
      insights.push({
        id: 'sleep-more',
        type: 'positive',
        message: `Great job! You slept ${sleepPercent}% more than your weekly average.`,
      });
    }

    // Screen time insight
    const screenDiff = latestEntry.screenTime - avgScreenTime;
    const screenPercent = Math.abs((screenDiff / avgScreenTime) * 100).toFixed(0);
    if (screenDiff > 1) {
      insights.push({
        id: 'screen-more',
        type: 'negative',
        message: `Screen time increased ${screenPercent}% compared to this week.`,
      });
    }

    // Hydration insight
    if (latestEntry.waterIntake > avgHydration + 0.3) {
      insights.push({
        id: 'water-more',
        type: 'positive',
        message: 'Hydration improved compared to last week.',
      });
    }
  }

  // Score base insights
  if (latestEntry.score > 85) {
    insights.push({
      id: 'high-score',
      type: 'positive',
      message: 'Your health score is excellent today! Keep up the great habits.',
    });
  }

  // Fallback if no specific insights generated
  if (insights.length === 0) {
    insights.push({
      id: 'steady',
      type: 'neutral',
      message: 'Your metrics are looking steady compared to recent days.',
    });
  }

  return insights;
}
