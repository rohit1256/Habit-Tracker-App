export type TToastType = 'success' | 'error' | 'info';

export interface TToastMessage {
  id: string;
  type: TToastType;
  message: string;
}
