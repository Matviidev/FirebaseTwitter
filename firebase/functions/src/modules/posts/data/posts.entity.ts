import { Timestamp } from 'firebase-admin/firestore';

export interface PostMetrics {
  likeCount: number;
  dislikeCount: number;
  commentCount: number;
}

export interface Post {
  id: string;
  title: string;
  text: string;
  imageUrl: string | null;
  isEdited: boolean;
  author: {
    id: string;
    displayName: string | null;
    avatarUrl: string | null;
  };
  metrics: PostMetrics;
  createdAt: Timestamp | Date;
  updatedAt: Timestamp | Date;
}
