import {
  FirestoreDataConverter,
  QueryDocumentSnapshot,
} from 'firebase-admin/firestore';
import { User } from './users.entity';

export const userConverter: FirestoreDataConverter<User> = {
  toFirestore(user: User) {
    return { ...user };
  },
  fromFirestore(snapshot: QueryDocumentSnapshot): User {
    const data = snapshot.data();

    return {
      id: snapshot.id,
      email: data.email,
      displayName: data.displayName,
      bio: data.bio,
      avatarUrl: data.avatarUrl,
      isVerified: data.isVerified,
      metrics: {
        followersCount: data.metrics?.followersCount,
        followingCount: data.metrics?.followingCount,
        postsCount: data.metrics?.postsCount,
      },
      createdAt: data.createdAt?.toDate(),
      updatedAt: data.updatedAt?.toDate(),
    };
  },
};
