import { Post } from '../../modules/posts/data/posts.entity';
import { FirestoreEvent, QueryDocumentSnapshot } from 'firebase-functions/v2/firestore';
import { savePostToAlgolia, deletePostFromAlgolia } from './posts.helpers';

export async function handlePostCreated(
  event: FirestoreEvent<QueryDocumentSnapshot | undefined, { postId: string }>,
) {
  const snapshot = event.data;
  if (!snapshot) return;

  const post = snapshot.data() as Post;
  return savePostToAlgolia(event.params.postId, post);
}

export async function handlePostUpdated(
  event: FirestoreEvent<any | undefined, { postId: string }>,
) {
  const snapshot = event.data?.after;
  if (!snapshot) return;

  const post = snapshot.data() as Post;
  return savePostToAlgolia(event.params.postId, post);
}

export async function handlePostDeleted(
  event: FirestoreEvent<QueryDocumentSnapshot | undefined, { postId: string }>,
) {
  return deletePostFromAlgolia(event.params.postId);
}
