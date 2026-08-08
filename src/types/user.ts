import { THabit, TCompletionLog } from './habit';

export interface TAuthCredentials {
  lookupKey: string; // email.toLowerCase():password
}

export interface TUser {
  userId: string;
  name: string;
  email: string;
  phone: string;
  authCredentials: TAuthCredentials;
  createdAt: string;
  habits: THabit[];
  completionLogs: TCompletionLog[];
}

export interface TActiveSession {
  activeUserId: string | null;
  loggedInAt: string;
}
