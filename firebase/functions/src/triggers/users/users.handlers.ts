import { getFirestore } from 'firebase-admin/firestore';
import { User } from '../../modules/users/data/users.entity';
import { FirestoreEvent } from 'firebase-functions/v2/firestore';
import { UserRecord } from 'firebase-functions/v1/auth';
import {
  syncUserChangesToCollections,
  buildInitialUserData,
} from './users.helpers';

export async function handleUserUpdateSyncData(
  event: FirestoreEvent<any | undefined, { userId: string }>,
) {
  const beforeData = event.data?.before.data() as User;
  const afterData = event.data?.after.data() as User;

  if (!beforeData || !afterData) return;

  const nameChanged = beforeData.displayName !== afterData.displayName;
  const avatarChanged = beforeData.avatarUrl !== afterData.avatarUrl;

  if (!nameChanged && !avatarChanged) return;

  const userId = event.params.userId;
  const newProfile = {
    'author.displayName': afterData.displayName,
    'author.avatarUrl': afterData.avatarUrl,
  };

  try {
    await syncUserChangesToCollections(userId, newProfile);
  } catch (error) {
    console.error('Critical error during cross-collection sync:', error);
  }
}

export async function handleUserCreate(user: UserRecord) {
  console.log(`Initializing profile for UID: ${user.uid}`);
  const db = getFirestore();
  try {
    const userData = buildInitialUserData(user);
    await db.collection('users').doc(user.uid).set(userData);
    console.log(`Successfully created user document for ${user.uid}`);
    return null;
  } catch (error) {
    console.error(`Error creating user document for ${user.uid}:`, error);
    throw error;
  }
}
