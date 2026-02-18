import { Comment as PostComment } from './comments.entity';

export type InsertableComment = Omit<
  PostComment,
  'id' | 'createdAt' | 'updatedAt' | 'isEdited'
>;

export type UpdatableComment = Pick<PostComment, 'text'>;
