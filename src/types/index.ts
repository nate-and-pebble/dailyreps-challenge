export interface User {
  id: string;
  displayName: string;
  username: string;
  avatarUrl: string;
  joinedAt: string;
  currentStreak: number;
  longestStreak: number;
  totalCheckIns: number;
  lastCheckInDate: string;
}

export interface CheckIn {
  id: string;
  userId: string;
  user: User;
  date: string;
  photoUrl: string | null;
  note: string | null;
  createdAt: string;
}

export interface SkyePost {
  id: string;
  date: string;
  title: string;
  body: string;
  workoutSuggestion: string | null;
}

export interface Challenge {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  totalParticipants: number;
  todayCheckIns: number;
}
