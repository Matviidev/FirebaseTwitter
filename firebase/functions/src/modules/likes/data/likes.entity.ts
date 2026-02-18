import { Timestamp } from 'firebase-admin/firestore';

export const likeType = {
  LIKE: 'like',
  DISLIKE: 'dislike',
} as const;

export type LikeType = (typeof likeType)[keyof typeof likeType];

export interface Like {
  id: string;
  userId: string;
  postId: string;
  type: LikeType;
  createdAt: Timestamp | Date;
}
