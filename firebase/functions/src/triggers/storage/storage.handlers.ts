import { StorageEvent } from 'firebase-functions/storage';
import { getStorage } from 'firebase-admin/storage';
import path from 'path';
import * as os from 'os';
import { getPublicUrl, transformImage, updateEntityWithImage } from './storage.helpers';

export async function handleImageUploadProcessed(event: StorageEvent) {
  const filePath = event.data.name;
  const contentType = event.data.contentType;

  if (!contentType?.startsWith('image/') || contentType === 'image/webp')
    return;

  const pathSegments = filePath.split('/');
  const folder = pathSegments[0];
  const entityId = pathSegments[1];

  const allowedFolders = process.env.STORAGE_FOLDERS?.split(',') || [
    'posts',
    'avatars',
  ];
  if (!allowedFolders.includes(folder) || !entityId) return;

  const bucket = getStorage().bucket(event.data.bucket);
  const fileName = path.basename(filePath);
  const tempFilePath = path.join(os.tmpdir(), fileName);
  const webpFileName = `${path.parse(fileName).name}.webp`;
  const webpFilePath = path.join(os.tmpdir(), webpFileName);
  const destinationPath = `${folder}/${entityId}/${webpFileName}`;

  try {
    await bucket.file(filePath).download({ destination: tempFilePath });
    
    await transformImage(tempFilePath, webpFilePath, folder);

    await bucket.upload(webpFilePath, {
      destination: destinationPath,
      metadata: { contentType: 'image/webp' },
    });

    const publicUrl = getPublicUrl(bucket.name, destinationPath);

    await updateEntityWithImage(folder, entityId, publicUrl);

    await bucket.file(filePath).delete();
  } catch (error) {
    console.error('Processing error:', error);
  }
}
