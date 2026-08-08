export enum TFrequency {
  DAILY = 'daily',
  WEEKLY = 'weekly',
}

export enum TWeekDays {
  MONDAY = 'Mon',
  TUESDAY = 'Tue',
  WEDNESDAY = 'Wed',
  THURSDAY = 'Thu',
  FRIDAY = 'Fri',
  SATURDAY = 'Sat',
  SUNDAY = 'Sun',
}

export enum THabitFilter {
  TODAY = 'today',
  THIS_WEEK = 'this_week',
  ALL = 'all',
}

export enum TDayStatus {
  DONE = 'DONE',
  MISSED = 'MISSED',
  NOT_SCHEDULED = 'NOT_SCHEDULED',
}

export interface THabit {
  id: string;
  name: string;
  description?: string;
  frequency: TFrequency;
  selectedWeekdays: TWeekDays[];
  startDate: string; // YYYY-MM-DD
  timesPerDay: number; // default 1, 1-10
  createdAt: string;
}

export interface TCompletionLog {
  id: string;
  habitId: string;
  date: string; // YYYY-MM-DD
  count: number; // times completed on this date
  updatedAt: string;
}

export interface THabitStatistics {
  currentStreak: number;
  longestStreak: number;
  completionRate: number; // percentage integer 0-100
  last7Days: {
    date: string; // YYYY-MM-DD
    dayName: string; // e.g. Mon
    status: TDayStatus;
    count: number;
    target: number;
  }[];
}
