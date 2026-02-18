import {
  FirestoreDataConverter,
  QueryDocumentSnapshot,
} from 'firebase-admin/firestore';
import { Post } from './posts.entity';

export const postConverter: FirestoreDataConverter<Post> = {
  toFirestore(post: Post) {
    return { ...post };
  },
  fromFirestore(snapshot: QueryDocumentSnapshot): Post {
    const data = snapshot.data();
    return {
      id: snapshot.id,
      title: data.title,
      text: data.text,
      isEdited: data.isEdited,
      author: {
        id: data.author.id,
        avatarUrl: data.author.avatarUrl,
        displayName: data.author.displayName,
      },
      imageUrl: data.imageUrl ?? null,
      metrics: data.metrics,
      updatedAt: data.updatedAt.toDate(),
      createdAt: data.createdAt.toDate(),
    };
  },
};
