import { onObjectFinalized } from 'firebase-functions/v2/storage';
import { handleImageUploadProcessed } from './storage.handlers';

export const onImageUploadProcessed = onObjectFinalized(
  {
    bucket: process.env.STORAGE_BUCKET,
    region: process.env.STORAGE_REGION || 'europe-central2',
  },
  handleImageUploadProcessed,
);
