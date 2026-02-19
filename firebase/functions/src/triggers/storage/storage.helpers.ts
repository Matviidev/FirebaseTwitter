import { getStorage } from 'firebase-admin/storage';
import { getFirestore } from 'firebase-admin/firestore';
import sharp from 'sharp';

export function getPublicUrl(bucketName: string, destinationPath: string) {
  const encodedPath = encodeURIComponent(destinationPath);
  const isEmulator = process.env.FUNCTIONS_EMULATOR === 'true';
  return isEmulator
    ? `http://127.0.0.1:9199/v0/b/${bucketName}/o/${encodedPath}?alt=media`
    : `https://firebasestorage.googleapis.com/v0/b/${bucketName}/o/${encodedPath}?alt=media`;
}

export async function transformImage(tempFilePath: string, webpFilePath: string, folder: string) {
  let transform = sharp(tempFilePath).webp({ quality: 80 });

  if (folder === 'avatars') {
    transform = transform.resize(400, 400, { fit: 'cover' });
  } else {
    transform = transform.resize(1200, null, { withoutEnlargement: true });
  }

  await transform.toFile(webpFilePath);
}

export async function updateEntityWithImage(folder: string, entityId: string, publicUrl: string) {
  const db = getFirestore();
  const collection = folder === 'avatars' ? 'users' : 'posts';
  const field = folder === 'avatars' ? 'avatarUrl' : 'imageUrl';

  await db
    .collection(collection)
    .doc(entityId)
    .update({
      [field]: publicUrl,
      updatedAt: new Date(),
    });
}
