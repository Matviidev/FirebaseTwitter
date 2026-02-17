import { Inject, Injectable } from '@nestjs/common';
import { Firestore, Transaction } from 'firebase-admin/firestore';
import { FIRESTORE_PROVIDER } from 'src/providers/firestore/firestore.constants';
import { User } from './users.entity';
import { userConverter } from './users.converter';
import { InsertableUser, UpdatableUser } from './types';
import { UpdateablePost } from 'src/modules/posts/data/types';

@Injectable()
export class UsersRepository {
  constructor(@Inject(FIRESTORE_PROVIDER) private firestore: Firestore) {}

  private getCollection() {
    const col = this.firestore.collection('users').withConverter(userConverter);
    return col;
  }

  async findAll(): Promise<User[]> {
    const snapshot = await this.getCollection()
      .orderBy('createdAt', 'desc')
      .get();

    return snapshot.docs.map((doc) => doc.data());
  }

  async findById(id: string, tx?: Transaction) {
    const docRef = this.getCollection().doc(id);
    const docSnapshot = tx ? await tx.get(docRef) : await docRef.get();
    if (!docSnapshot.exists) return null;
    return docSnapshot.data() || null;
  }

  async create(data: InsertableUser) {
    const docRef = this.getCollection().doc(data.id);
    const date = new Date();
    const user: User = {
      ...data,
      metrics: { followersCount: 0, postsCount: 0, followingCount: 0 },
      createdAt: date,
      updatedAt: date,
    };
    await docRef.set(user);
    return user;
  }

  async updateById(
    id: string,
    data: UpdatableUser,
    tx?: Transaction,
  ): Promise<UpdatableUser> {
    const docRef = this.getCollection().doc(id);
    const updateData = {
      ...data,
      updatedAt: new Date(),
    };
    if (tx) {
      tx.update(docRef, updateData);
    } else {
      await docRef.update(updateData);
    }
    return updateData;
  }

  async deleteById(id: string, tx?: Transaction): Promise<void> {
    const docRef = this.getCollection().doc(id);
    if (tx) {
      tx.delete(docRef);
    } else {
      await docRef.delete();
    }
  }
}
