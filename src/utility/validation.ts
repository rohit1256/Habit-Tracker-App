import { TFrequency, TWeekDays } from '../types/habit';
import { formatDateToYYYYMMDD, isDateOnOrBefore } from './dateUtils';

export interface TValidationResult {
  isValid: boolean;
  errors: Record<string, string>;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Validate Registration Form
export const validateRegistrationForm = (values: {
  name: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
}): TValidationResult => {
  const errors: Record<string, string> = {};

  // Name: Required, Max 30 chars
  if (!values.name.trim()) {
    errors.name = 'Full name is required';
  } else if (values.name.trim().length > 30) {
    errors.name = 'Name must not exceed 30 characters';
  }

  // Email: Required, Valid format
  if (!values.email.trim()) {
    errors.email = 'Email address is required';
  } else if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address';
  }

  // Phone: Required, accepts only numbers, max 10 digits
  const phoneDigits = values.phone.trim();
  if (!phoneDigits) {
    errors.phone = 'Phone number is required';
  } else if (!/^\d+$/.test(phoneDigits)) {
    errors.phone = 'Phone number must contain digits only';
  } else if (phoneDigits.length !== 10) {
    errors.phone = 'Phone number must be exactly 10 digits';
  }

  // Password: Required, Strong password (digits, special char, small & capital letters, 8-16 chars)
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#^()_-])[A-Za-z\d@$!%*?&#^()_-]{8,16}$/;
  if (!values.password) {
    errors.password = 'Password is required';
  } else if (!passwordRegex.test(values.password)) {
    errors.password = 'Password must be 8-16 characters with uppercase, lowercase, digit & special char';
  }

  // Confirm Password: Required, must match password
  if (!values.confirmPassword) {
    errors.confirmPassword = 'Please confirm your password';
  } else if (values.confirmPassword !== values.password) {
    errors.confirmPassword = 'Passwords do not match';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

// Validate Login Form
export const validateLoginForm = (values: {
  email: string;
  password: string;
}): TValidationResult => {
  const errors: Record<string, string> = {};

  if (!values.email.trim()) {
    errors.email = 'Email address is required';
  } else if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address';
  }

  if (!values.password) {
    errors.password = 'Password is required';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

// Validate Habit Creation / Editing Form
export const validateHabitForm = (values: {
  name: string;
  description?: string;
  frequency: TFrequency;
  selectedWeekdays: TWeekDays[];
  startDate: string;
  timesPerDay?: string | number;
}): TValidationResult => {
  const errors: Record<string, string> = {};
  const todayStr = formatDateToYYYYMMDD();

  // Habit Name: Required, Max 30 chars
  if (!values.name.trim()) {
    errors.name = 'Habit name is required';
  } else if (values.name.trim().length > 30) {
    errors.name = 'Habit name must not exceed 30 characters';
  }

  // Frequency: Required
  if (!values.frequency) {
    errors.frequency = 'Frequency selection is required';
  }

  // Weekly Frequency: At least 1 weekday required
  if (values.frequency === TFrequency.WEEKLY && values.selectedWeekdays.length === 0) {
    errors.selectedWeekdays = 'Select at least one weekday for weekly frequency';
  }

  // Start Date: Required, valid date format, cannot be future date
  if (!values.startDate || !values.startDate.trim()) {
    errors.startDate = 'Start date is required';
  } else {
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (!dateRegex.test(values.startDate.trim())) {
      errors.startDate = 'Use valid YYYY-MM-DD format';
    } else if (!isDateOnOrBefore(values.startDate.trim(), todayStr)) {
      errors.startDate = 'Start date cannot be in the future';
    }
  }

  // Times Per Day: Optional, positive integer between 1 and 10
  if (values.timesPerDay !== undefined && values.timesPerDay !== '') {
    const num = Number(values.timesPerDay);
    if (!Number.isInteger(num) || num < 1 || num > 10) {
      errors.timesPerDay = 'Times per day must be an integer between 1 and 10';
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};
