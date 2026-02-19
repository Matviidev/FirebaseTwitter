import {
  onDocumentCreated,
  onDocumentUpdated,
  onDocumentDeleted,
} from 'firebase-functions/v2/firestore';
import {
  handlePostCreated,
  handlePostUpdated,
  handlePostDeleted,
} from './posts.handlers';

export const onPostCreated = onDocumentCreated(
  'posts/{postId}',
  handlePostCreated,
);

export const onPostUpdated = onDocumentUpdated(
  'posts/{postId}',
  handlePostUpdated,
);

export const onPostDeleted = onDocumentDeleted(
  'posts/{postId}',
  handlePostDeleted,
);
