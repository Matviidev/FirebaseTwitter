import { initializeApp } from 'firebase-admin/app';
initializeApp();
import { setGlobalOptions } from 'firebase-functions/v2';

setGlobalOptions({ region: process.env.STORAGE_REGION || 'europe-central2' });

import { onRequest } from 'firebase-functions/v2/https';
import { createNestServer, expressInstance } from './app';

export {
  onPostCreated,
  onPostUpdated,
  onPostDeleted,
} from './triggers/posts/posts.triggers';
export {
  initUser,
  onUserUpdateSyncData,
} from './triggers/users/users.triggers';
export { onImageUploadProcessed } from './triggers/storage/storage.triggers';

export const api = onRequest(async (request, response) => {
  await createNestServer();
  expressInstance(request, response);
});
