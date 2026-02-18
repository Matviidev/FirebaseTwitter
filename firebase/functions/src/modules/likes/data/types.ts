import { Like } from './likes.entity';

export type InsertableLike = Omit<Like, 'id' | 'createdAt'>;

export type UpdateableLike = Partial<Pick<Like, 'type'>>;
