import { Inject, Injectable } from '@nestjs/common';
import { Firestore, Transaction } from 'firebase-admin/firestore';
import { FIRESTORE_PROVIDER } from 'src/providers/firestore/firestore.constants';
import { likesConverter } from './likes.converter';
import { Like } from './likes.entity';
import { InsertableLike, UpdateableLike } from './types';

@Injectable()
export class LikesRepository {
  constructor(
    @Inject(FIRESTORE_PROVIDER) private readonly firestore: Firestore,
  ) {}

  private getCollection() {
    return this.firestore.collection('likes').withConverter(likesConverter);
  }

  async findById(id: string, tx?: Transaction): Promise<Like | null> {
    const docRef = this.getCollection().doc(id);
    const docSnapshot = tx ? await tx.get(docRef) : await docRef.get();
    if (!docSnapshot.exists) return null;
    return docSnapshot.data() || null;
  }

  async createWithId(id: string, data: InsertableLike, tx?: Transaction) {
    const docRef = this.getCollection().doc(id);
    const like = { ...data, id, createdAt: new Date() };

    if (tx) {
      tx.set(docRef, like);
    } else {
      await docRef.set(like);
    }
    return like;
  }

  async updateById(
    id: string,
    data: UpdateableLike,
    tx?: Transaction,
  ): Promise<UpdateableLike> {
    const docRef = this.getCollection().doc(id);
    if (tx) {
      tx.update(docRef, data);
    } else {
      await docRef.update(data);
    }
    return data;
  }

  async deleteById(id: string, tx?: Transaction): Promise<void> {
    const docRef = this.getCollection().doc(id);
    if (tx) {
      tx.delete(docRef);
    } else {
      await docRef.delete();
    }
  }

  async getLikesForPosts(
    userId: string,
    postIds: string[],
  ): Promise<{ postId: string; type: string }[]> {
    if (postIds.length === 0) return [];

    const snapshot = await this.firestore
      .collection('likes')
      .where('userId', '==', userId)
      .where('postId', 'in', postIds)
      .select('postId', 'type')
      .get();

    return snapshot.docs.map((doc) => ({
      postId: doc.data().postId,
      type: doc.data().type,
    }));
  }
}
