import { onDocumentUpdated } from 'firebase-functions/v2/firestore';
import { region } from 'firebase-functions/v1';
import { handleUserUpdateSyncData, handleUserCreate } from './users.handlers';

export const onUserUpdateSyncData = onDocumentUpdated(
  'users/{userId}',
  handleUserUpdateSyncData,
);

export const onUserCreate = region(process.env.STORAGE_REGION || 'europe-central2')
  .auth.user()
  .onCreate(handleUserCreate);
