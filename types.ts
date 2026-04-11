
export type Platform = 'Facebook' | 'YouTube' | 'TikTok' | 'Instagram';
export type PostType = 'Video' | 'Image' | 'Text';

export interface ScheduledPost {
  id: string;
  userRef: string;
  platform: Platform;
  postType: PostType;
  caption: string;
  description: string;
  scheduledDateTime: string; // ISO String
  isCompleted: boolean;
  createdTime: number; // Timestamp
}

export interface User {
  id: string;
  email: string;
}

export interface AuthState {
  user: User | null;
  loading: boolean;
}
