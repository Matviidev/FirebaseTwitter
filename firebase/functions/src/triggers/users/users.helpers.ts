import { getFirestore } from 'firebase-admin/firestore';
import { User } from '../../modules/users/data/users.entity';
import { UserRecord } from 'firebase-functions/v1/auth';

export async function syncUserChangesToCollections(
  userId: string,
  newProfile: { 'author.displayName': string; 'author.avatarUrl': string | null },
) {
  const db = getFirestore();
  const collectionsToUpdate = process.env.SYNC_COLLECTIONS?.split(',') || [
    'posts',
    'comments',
  ];

  for (const colName of collectionsToUpdate) {
    const snapshot = await db
      .collection(colName)
      .where('author.id', '==', userId)
      .get();

    if (snapshot.empty) continue;

    const docs = snapshot.docs;
    for (let i = 0; i < docs.length; i += 500) {
      const batch = db.batch();
      const chunk = docs.slice(i, i + 500);
      chunk.forEach((doc) => {
        batch.update(doc.ref, { ...newProfile, updatedAt: new Date() });
      });
      await batch.commit();
    }

    console.log(`Synced user ${userId} changes to ${snapshot.size} ${colName}.`);
  }
}

export function buildInitialUserData(user: UserRecord) {
  return {
    id: user.uid,
    email: user.email || '',
    displayName: user.displayName || 'New User',
    avatarUrl: user.photoURL || null,
    bio: '',
    isVerified: user.emailVerified || false,
    metrics: {
      followersCount: 0,
      followingCount: 0,
      postsCount: 0,
    },
    createdAt: new Date(),
    updatedAt: new Date(),
  };
}
