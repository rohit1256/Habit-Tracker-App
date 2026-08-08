import { TWeekDays } from '../types/habit';

/**
 * Format a Date object into YYYY-MM-DD string
 */
export const formatDateToYYYYMMDD = (date: Date = new Date()): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

/**
 * Convert YYYY-MM-DD string to Date object (local timezone clean)
 */
export const parseYYYYMMDD = (dateStr: string): Date => {
  const parts = dateStr.split('-');
  if (parts.length !== 3) return new Date();
  return new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
};

/**
 * Get WeekDay enum for a given date
 * JS getDay(): 0 = Sun, 1 = Mon, 2 = Tue, 3 = Wed, 4 = Thu, 5 = Fri, 6 = Sat
 */
export const getWeekDayFromDate = (date: Date): TWeekDays => {
  const dayNum = date.getDay();
  switch (dayNum) {
    case 0:
      return TWeekDays.SUNDAY;
    case 1:
      return TWeekDays.MONDAY;
    case 2:
      return TWeekDays.TUESDAY;
    case 3:
      return TWeekDays.WEDNESDAY;
    case 4:
      return TWeekDays.THURSDAY;
    case 5:
      return TWeekDays.FRIDAY;
    case 6:
      return TWeekDays.SATURDAY;
    default:
      return TWeekDays.MONDAY;
  }
};

/**
 * Get weekday string short name for display
 */
export const getDayNameShort = (dateStr: string): string => {
  const date = parseYYYYMMDD(dateStr);
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  return days[date.getDay()];
};

/**
 * Subtract days from a date and return YYYY-MM-DD string
 */
export const subtractDays = (dateStr: string, daysToSubtract: number): string => {
  const date = parseYYYYMMDD(dateStr);
  date.setDate(date.getDate() - daysToSubtract);
  return formatDateToYYYYMMDD(date);
};

/**
 * Add days to a date and return YYYY-MM-DD string
 */
export const addDays = (dateStr: string, daysToAdd: number): string => {
  const date = parseYYYYMMDD(dateStr);
  date.setDate(date.getDate() + daysToAdd);
  return formatDateToYYYYMMDD(date);
};

/**
 * Returns true if dateStr1 is before or equal to dateStr2
 */
export const isDateOnOrBefore = (dateStr1: string, dateStr2: string): boolean => {
  return dateStr1 <= dateStr2;
};

/**
 * Returns true if dateStr is in current calendar week (Mon-Sun or Sun-Sat)
 */
export const isDateInCurrentWeek = (dateStr: string, todayStr: string = formatDateToYYYYMMDD()): boolean => {
  const today = parseYYYYMMDD(todayStr);
  const target = parseYYYYMMDD(dateStr);
  
  // Calculate start of current week (Monday)
  const day = today.getDay();
  const diffToMon = today.getDate() - day + (day === 0 ? -6 : 1);
  const startOfWeek = new Date(today.setDate(diffToMon));
  startOfWeek.setHours(0, 0, 0, 0);

  const endOfWeek = new Date(startOfWeek);
  endOfWeek.setDate(startOfWeek.getDate() + 6);
  endOfWeek.setHours(23, 59, 59, 999);

  return target >= startOfWeek && target <= endOfWeek;
};
