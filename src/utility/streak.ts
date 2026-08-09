import { TCompletionLog, TDayStatus, TFrequency, THabit, THabitStatistics, TWeekDays } from '../types/habit';
import { formatDateToYYYYMMDD, getWeekDayFromDate, parseYYYYMMDD, subtractDays } from './dateUtils';

export const isHabitScheduledOnDate = (habit: THabit, dateStr: string): boolean => {
  if (dateStr < habit.startDate) {
    return false;
  }

  if (habit.frequency === TFrequency.DAILY) {
    return true;
  }

  if (habit.frequency === TFrequency.WEEKLY) {
    const date = parseYYYYMMDD(dateStr);
    const dayOfWeek = getWeekDayFromDate(date);
    return habit.selectedWeekdays.includes(dayOfWeek);
  }

  return false;
};

export const isHabitCompletedOnDate = (
  habit: THabit,
  completionLogs: TCompletionLog[],
  dateStr: string
): boolean => {
  const targetCount = habit.timesPerDay || 1;
  const log = completionLogs.find(
    l => l.habitId === habit.id && l.date === dateStr
  );
  return !!log && log.count >= targetCount;
};

export const calculateCurrentStreak = (
  habit: THabit,
  completionLogs: TCompletionLog[],
  todayStr: string = formatDateToYYYYMMDD()
): number => {
  if (todayStr < habit.startDate) {
    return 0;
  }

  let currentStreak = 0;
  let currentDate = todayStr;

  const isTodayScheduled = isHabitScheduledOnDate(habit, todayStr);
  const isTodayCompleted = isHabitCompletedOnDate(habit, completionLogs, todayStr);

  if (isTodayScheduled) {
    if (isTodayCompleted) {
      currentStreak++;
      currentDate = subtractDays(todayStr, 1);
    } else {
      currentDate = subtractDays(todayStr, 1);
    }
  } else {
    currentDate = subtractDays(todayStr, 1);
  }

  while (currentDate >= habit.startDate) {
    const isScheduled = isHabitScheduledOnDate(habit, currentDate);
    if (isScheduled) {
      const isCompleted = isHabitCompletedOnDate(habit, completionLogs, currentDate);
      if (isCompleted) {
        currentStreak++;
      } else {
        break;
      }
    }
    currentDate = subtractDays(currentDate, 1);
  }

  return currentStreak;
};

export const calculateLongestStreak = (
  habit: THabit,
  completionLogs: TCompletionLog[],
  todayStr: string = formatDateToYYYYMMDD()
): number => {
  if (todayStr < habit.startDate) {
    return 0;
  }

  let longest = 0;
  let tempStreak = 0;

  let currentDate = habit.startDate;
  while (currentDate <= todayStr) {
    const isScheduled = isHabitScheduledOnDate(habit, currentDate);
    if (isScheduled) {
      const isCompleted = isHabitCompletedOnDate(habit, completionLogs, currentDate);
      if (isCompleted) {
        tempStreak++;
        if (tempStreak > longest) {
          longest = tempStreak;
        }
      } else if (currentDate !== todayStr) {
        tempStreak = 0;
      }
    }
    currentDate = addDaysToDateStr(currentDate, 1);
  }

  return longest;
};

export const calculate30DayCompletionRate = (
  habit: THabit,
  completionLogs: TCompletionLog[],
  todayStr: string = formatDateToYYYYMMDD()
): number => {
  const thirtyDaysAgoStr = subtractDays(todayStr, 29);
  const startEvalDate = thirtyDaysAgoStr > habit.startDate ? thirtyDaysAgoStr : habit.startDate;

  if (startEvalDate > todayStr) {
    return 0;
  }

  let totalScheduledDays = 0;
  let completedScheduledDays = 0;

  let curr = startEvalDate;
  while (curr <= todayStr) {
    const isScheduled = isHabitScheduledOnDate(habit, curr);
    if (isScheduled) {
      totalScheduledDays++;
      if (isHabitCompletedOnDate(habit, completionLogs, curr)) {
        completedScheduledDays++;
      }
    }
    curr = addDaysToDateStr(curr, 1);
  }

  if (totalScheduledDays === 0) return 0;
  return Math.round((completedScheduledDays / totalScheduledDays) * 100);
};

export const getLast7DaysStatus = (
  habit: THabit,
  completionLogs: TCompletionLog[],
  todayStr: string = formatDateToYYYYMMDD()
): THabitStatistics['last7Days'] => {
  const result: THabitStatistics['last7Days'] = [];
  const daysShort = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  for (let i = 6; i >= 0; i--) {
    const dateStr = subtractDays(todayStr, i);
    const dateObj = parseYYYYMMDD(dateStr);
    const dayName = daysShort[dateObj.getDay()];

    const isScheduled = isHabitScheduledOnDate(habit, dateStr);
    const isCompleted = isHabitCompletedOnDate(habit, completionLogs, dateStr);
    const log = completionLogs.find(l => l.habitId === habit.id && l.date === dateStr);
    const count = log ? log.count : 0;
    const target = habit.timesPerDay || 1;

    let status: TDayStatus;
    if (!isScheduled) {
      status = TDayStatus.NOT_SCHEDULED;
    } else if (isCompleted) {
      status = TDayStatus.DONE;
    } else {
      status = TDayStatus.MISSED;
    }

    result.push({
      date: dateStr,
      dayName,
      status,
      count,
      target,
    });
  }

  return result;
};

export const calculateHabitStatistics = (
  habit: THabit,
  completionLogs: TCompletionLog[],
  todayStr: string = formatDateToYYYYMMDD()
): THabitStatistics => {
  return {
    currentStreak: calculateCurrentStreak(habit, completionLogs, todayStr),
    longestStreak: calculateLongestStreak(habit, completionLogs, todayStr),
    completionRate: calculate30DayCompletionRate(habit, completionLogs, todayStr),
    last7Days: getLast7DaysStatus(habit, completionLogs, todayStr),
  };
};

function addDaysToDateStr(dateStr: string, days: number): string {
  const date = parseYYYYMMDD(dateStr);
  date.setDate(date.getDate() + days);
  return formatDateToYYYYMMDD(date);
}
