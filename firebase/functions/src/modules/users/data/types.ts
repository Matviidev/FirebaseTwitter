import { User } from './users.entity';

export type InsertableUser = Omit<User, 'createdAt' | 'updatedAt' | 'metrics'>;

export type UpdatableUser = Partial<
  Omit<
    User,
    'id' | 'email' | 'metrics' | 'isVerified' | 'createdAt' | 'updatedAt'
  >
>;
