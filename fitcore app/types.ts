export enum ViewState {
  LANDING = 'LANDING',
  DASHBOARD = 'DASHBOARD',
  COACH = 'COACH',
  NUTRITION = 'NUTRITION',
  PROFILE = 'PROFILE',
  INSIGHTS = 'INSIGHTS',
  EXERCISES = 'EXERCISES',
  RECOVERY = 'RECOVERY'
}

export type ChatMode = 'TRAINER' | 'NUTRITIONIST';

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface Meal {
  type: 'Desayuno' | 'Almuerzo' | 'Cena';
  title: string;
  description: string;
}
