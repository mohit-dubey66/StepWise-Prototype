// Weekly progression system utilities
export interface WeeklyProgress {
  currentWeek: number;
  weekStartDate: string; // ISO string
  completedWeeks: number[];
  fastForwardMode: boolean;
}

export const WEEK_DURATION_MS = 7 * 24 * 60 * 60 * 1000; // 7 days in milliseconds
export const FAST_FORWARD_DURATION_MS = 10 * 1000; // 10 seconds for demo

export const initializeWeeklyProgress = (): WeeklyProgress => {
  const saved = localStorage.getItem('stepwise-weekly-progress');
  if (saved) {
    return JSON.parse(saved);
  }
  
  return {
    currentWeek: 1,
    weekStartDate: new Date().toISOString(),
    completedWeeks: [],
    fastForwardMode: false
  };
};

export const saveWeeklyProgress = (progress: WeeklyProgress): void => {
  localStorage.setItem('stepwise-weekly-progress', JSON.stringify(progress));
};

export const calculateCurrentWeek = (progress: WeeklyProgress): number => {
  const startDate = new Date(progress.weekStartDate);
  const now = new Date();
  const timeDiff = now.getTime() - startDate.getTime();
  
  const weekDuration = progress.fastForwardMode ? FAST_FORWARD_DURATION_MS : WEEK_DURATION_MS;
  const weeksPassed = Math.floor(timeDiff / weekDuration);
  
  // Cap the current week to a maximum reasonable value (e.g., total skills + 1)
  const calculatedWeek = Math.max(1, weeksPassed + 1);
  
  // Don't let it go beyond a reasonable limit - we'll handle this in the component
  return calculatedWeek;
};

export const getTimeUntilNextWeek = (progress: WeeklyProgress): number => {
  const startDate = new Date(progress.weekStartDate);
  const now = new Date();
  const timeDiff = now.getTime() - startDate.getTime();
  
  const weekDuration = progress.fastForwardMode ? FAST_FORWARD_DURATION_MS : WEEK_DURATION_MS;
  const currentWeekProgress = timeDiff % weekDuration;
  
  return weekDuration - currentWeekProgress;
};

export const formatTimeRemaining = (milliseconds: number): string => {
  const days = Math.floor(milliseconds / (24 * 60 * 60 * 1000));
  const hours = Math.floor((milliseconds % (24 * 60 * 60 * 1000)) / (60 * 60 * 1000));
  const minutes = Math.floor((milliseconds % (60 * 60 * 1000)) / (60 * 1000));
  const seconds = Math.floor((milliseconds % (60 * 1000)) / 1000);
  
  if (days > 0) {
    return `${days}d ${hours}h`;
  } else if (hours > 0) {
    return `${hours}h ${minutes}m`;
  } else if (minutes > 0) {
    return `${minutes}m ${seconds}s`;
  } else {
    return `${seconds}s`;
  }
};

export const isWeekUnlocked = (weekNumber: number, currentWeek: number): boolean => {
  return weekNumber <= currentWeek;
};

export const isWeekCompleted = (weekNumber: number, completedWeeks: number[]): boolean => {
  return completedWeeks.includes(weekNumber);
};