import { TWeekDays } from '../types/habit';

export const formatDateToYYYYMMDD = (date: Date = new Date()): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export const parseYYYYMMDD = (dateStr: string): Date => {
  const parts = dateStr.split('-');
  if (parts.length !== 3) return new Date();
  return new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
};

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

export const getDayNameShort = (dateStr: string): string => {
  const date = parseYYYYMMDD(dateStr);
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  return days[date.getDay()];
};

export const subtractDays = (dateStr: string, daysToSubtract: number): string => {
  const date = parseYYYYMMDD(dateStr);
  date.setDate(date.getDate() - daysToSubtract);
  return formatDateToYYYYMMDD(date);
};

export const addDays = (dateStr: string, daysToAdd: number): string => {
  const date = parseYYYYMMDD(dateStr);
  date.setDate(date.getDate() + daysToAdd);
  return formatDateToYYYYMMDD(date);
};

export const isDateOnOrBefore = (dateStr1: string, dateStr2: string): boolean => {
  return dateStr1 <= dateStr2;
};

export const isDateInCurrentWeek = (dateStr: string, todayStr: string = formatDateToYYYYMMDD()): boolean => {
  const today = parseYYYYMMDD(todayStr);
  const target = parseYYYYMMDD(dateStr);
  
  const day = today.getDay();
  const diffToMon = today.getDate() - day + (day === 0 ? -6 : 1);
  const startOfWeek = new Date(today.setDate(diffToMon));
  startOfWeek.setHours(0, 0, 0, 0);

  const endOfWeek = new Date(startOfWeek);
  endOfWeek.setDate(startOfWeek.getDate() + 6);
  endOfWeek.setHours(23, 59, 59, 999);

  return target >= startOfWeek && target <= endOfWeek;
};
