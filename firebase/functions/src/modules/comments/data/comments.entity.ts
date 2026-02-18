import { Timestamp } from 'firebase-admin/firestore';

export interface Comment {
  id: string;
  postId: string;
  userId: string;
  text: string;
  parentId: string | null;
  author: {
    id: string;
    displayName: string | null;
    avatarUrl: string | null;
  };
  createdAt: Timestamp | Date;
  updatedAt: Timestamp | Date;
  isEdited: boolean;
}
