import { algoliasearch } from 'algoliasearch';
import { Post } from '../../modules/posts/data/posts.entity';

export const getAlgoliaClient = () => {
  const appId = process.env.ALGOLIA_APP_ID;
  const apiKey = process.env.ALGOLIA_API_KEY;

  if (!appId || !apiKey) {
    throw new Error(
      'Algolia configuration is missing from environment variables.',
    );
  }

  return algoliasearch(appId, apiKey);
};

export const getIndexName = () => process.env.ALGOLIA_INDEX_NAME || 'posts';

export async function savePostToAlgolia(postId: string, post: Post) {
  const client = getAlgoliaClient();
  return client.saveObject({
    indexName: getIndexName(),
    body: {
      objectID: postId,
      title: post.title,
      text: post.text,
      author: post.author,
      createdAt: post.createdAt,
    },
  });
}

export async function deletePostFromAlgolia(postId: string) {
  const client = getAlgoliaClient();
  return client.deleteObject({
    indexName: getIndexName(),
    objectID: postId,
  });
}
