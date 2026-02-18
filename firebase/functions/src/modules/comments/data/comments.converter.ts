import {
  FirestoreDataConverter,
  QueryDocumentSnapshot,
} from 'firebase-admin/firestore';
import { Comment } from './comments.entity';

export const commentsConverter: FirestoreDataConverter<Comment> = {
  toFirestore(comment: Comment) {
    return {
      ...comment,
    };
  },

  fromFirestore(snapshot: QueryDocumentSnapshot): Comment {
    const data = snapshot.data();

    return {
      id: snapshot.id,
      postId: data.postId,
      userId: data.userId,
      text: data.text,
      author: data.author,
      parentId: data.parentId,
      isEdited: data.isEdited,
      updatedAt: data.updatedAt.toDate(),
      createdAt: data.createdAt.toDate(),
    };
  },
};
