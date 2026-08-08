import { TCompletionLog, TDayStatus, TFrequency, THabit, THabitStatistics, TWeekDays } from '../types/habit';
import { formatDateToYYYYMMDD, getWeekDayFromDate, parseYYYYMMDD, subtractDays } from './dateUtils';


// Check if a specific date is a scheduled day for the given habit
export const isHabitScheduledOnDate = (habit: THabit, dateStr: string): boolean => {
  // Date must be on or after start date
  if (dateStr < habit.startDate) {
    return false;
  }

  // Daily habit is scheduled every day on or after start date
  if (habit.frequency === TFrequency.DAILY) {
    return true;
  }

  // Weekly habit is scheduled only on selected weekdays
  if (habit.frequency === TFrequency.WEEKLY) {
    const date = parseYYYYMMDD(dateStr);
    const dayOfWeek = getWeekDayFromDate(date);
    return habit.selectedWeekdays.includes(dayOfWeek);
  }

  return false;
};

// Check if a habit was completed on a specific date (count >= timesPerDay)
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

// Calculate Current Streak
// Number of consecutive scheduled days completed, ending today (or yesterday if today is scheduled but not yet marked).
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

  // Check if today is scheduled
  const isTodayScheduled = isHabitScheduledOnDate(habit, todayStr);
  const isTodayCompleted = isHabitCompletedOnDate(habit, completionLogs, todayStr);

  if (isTodayScheduled) {
    if (isTodayCompleted) {
      currentStreak++;
      currentDate = subtractDays(todayStr, 1);
    } 
    else { // Today is scheduled but not yet marked -> streak is counted up to yesterday
      currentDate = subtractDays(todayStr, 1);
    }
  } 
  else { // Today is not a scheduled day -> start looking backwards from yesterday
    currentDate = subtractDays(todayStr, 1);
  }

  // Loop backwards through calendar days
  while (currentDate >= habit.startDate) {
    const isScheduled = isHabitScheduledOnDate(habit, currentDate);
    if (isScheduled) {
      const isCompleted = isHabitCompletedOnDate(habit, completionLogs, currentDate);
      if (isCompleted) {
        currentStreak++;
      } 
      else { // streak break
        break;
      }
    }
    // If not scheduled, skip this date without breaking the streak!
    currentDate = subtractDays(currentDate, 1);
  }

  return currentStreak;
};

// Calculate Longest Streak
// Longest run of consecutive scheduled completed days since the start date.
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

  // Walk forward from startDate up to today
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
      } 
      else if(currentDate !== todayStr) { // If it's today and not completed yet, don't break the longest streak already achieved
        tempStreak = 0;
      }
    }
    currentDate = addDaysToDateStr(currentDate, 1);
  }

  return longest;
};

// Calculate 30-Day Completion Rate (%)
// completed scheduled days ÷ total scheduled days within the last 30 days (on or after startDate up to today)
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

// Get Last 7 Days Visual History (Status for each of the last 7 calendar days ending today)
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

// Aggregate stats calculator for a habit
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

// Internal helper to add days to YYYY-MM-DD
function addDaysToDateStr(dateStr: string, days: number): string {
  const date = parseYYYYMMDD(dateStr);
  date.setDate(date.getDate() + days);
  return formatDateToYYYYMMDD(date);
}
