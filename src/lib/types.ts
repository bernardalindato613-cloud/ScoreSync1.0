export type UserRole = 'admin' | 'organizer' | 'judge' | 'participant';

export interface UserProfile {
  uid: string;
  email: string;
  name: string;
  role: UserRole;
}

export interface Event {
  id: string;
  name: string;
  category: string;
  date: string;
  createdBy: string;
  description?: string;
  location?: string;
  attendeeCount?: number;
}

export interface Score {
  eventId: string;
  judgeId: string;
  score: number;
  judgeName?: string;
  createdAt: string;
}

export interface Result {
  eventId: string;
  average: number;
  updatedAt: string;
  onChainHash?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
}