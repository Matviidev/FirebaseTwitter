import {
  FirestoreDataConverter,
  QueryDocumentSnapshot,
} from 'firebase-admin/firestore';
import { Like } from './likes.entity';

export const likesConverter: FirestoreDataConverter<Like> = {
  toFirestore(like: Like) {
    return {
      userId: like.userId,
      postId: like.postId,
      type: like.type,
      createdAt: like.createdAt,
    };
  },

  fromFirestore(snapshot: QueryDocumentSnapshot): Like {
    const data = snapshot.data();

    return {
      id: snapshot.id,
      userId: data.userId,
      postId: data.postId,
      type: data.type,
      createdAt: data.createdAt.toDate(),
    };
  },
};
