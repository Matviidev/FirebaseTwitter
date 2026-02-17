import { Timestamp } from 'firebase-admin/firestore';

export interface User {
  id: string;
  email: string;
  displayName: string;
  bio: string;
  avatarUrl: string | null;
  metrics: {
    followersCount: number;
    followingCount: number;
    postsCount: number;
  };
  isVerified: boolean;
  createdAt: Timestamp | Date;
  updatedAt: Timestamp | Date;
}
