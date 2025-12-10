export enum UserRole {
  STUDENT = 'STUDENT',
  ADMIN = 'ADMIN'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  password?: string; // Added for local auth simulation
}

export enum EventStatus {
  OPEN = 'OPEN',
  ONGOING = 'ONGOING',
  CLOSED = 'CLOSED'
}

export interface Event {
  id: string;
  title: string;
  date: string;
  location: string;
  description: string;
  image: string;
  capacity: number;
  enrolled: number;
  status: EventStatus;
  organizer: string;
}

export enum RegistrationStatus {
  REGISTERED = 'REGISTERED',
  CHECKED_IN = 'CHECKED_IN'
}

export interface Registration {
  id: string;
  eventId: string;
  userId: string;
  userName: string; // Added for admin view
  userEmail: string; // Added for admin view
  status: RegistrationStatus;
  timestamp: number;
}

export interface Achievement {
  id: string;
  eventId: string;
  userId: string;
  userName: string;
  imageUrl: string;
  description: string;
  likes: number;
  approved: boolean;
}

export type ViewState = 'HOME' | 'EVENT_DETAIL' | 'USER_DASHBOARD' | 'ADMIN_DASHBOARD' | 'ACHIEVEMENTS' | 'LOGIN' | 'REGISTER';