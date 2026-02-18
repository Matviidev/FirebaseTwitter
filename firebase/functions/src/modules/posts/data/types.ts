import { Post, PostMetrics } from './posts.entity';

export type InsertablePost = Omit<
  Post,
  'id' | 'createdAt' | 'updatedAt' | 'metrics'
> & {
  imageUrl?: string | null;
};

export type UpdateablePost = Partial<
  Pick<Post, 'title' | 'text' | 'imageUrl' | 'metrics'>
>;

export type UpdateablePostMetrics = Partial<PostMetrics>;
