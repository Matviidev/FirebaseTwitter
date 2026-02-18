import { Inject, Injectable } from '@nestjs/common';
import { FieldValue, Firestore, Transaction } from 'firebase-admin/firestore';
import { FIRESTORE_PROVIDER } from 'src/providers/firestore/firestore.constants';
import { Post } from './posts.entity';
import { postConverter } from './posts.converter';
import { InsertablePost, UpdateablePostMetrics } from './types';

@Injectable()
export class PostsRepository {
  constructor(@Inject(FIRESTORE_PROVIDER) private firestore: Firestore) {}

  private getCollection() {
    const col = this.firestore.collection('posts').withConverter(postConverter);
    return col;
  }

  async findAll(): Promise<Post[]> {
    const snapshot = await this.getCollection()
      .orderBy('createdAt', 'desc')
      .get();
    return snapshot.docs.map((doc) => doc.data());
  }

  async findByUserId(userId: string): Promise<Post[]> {
    const snapshot = await this.getCollection()
      .where('author.id', '==', userId)
      .orderBy('createdAt', 'desc')
      .get();

    return snapshot.docs.map((doc) => doc.data());
  }

  async findById(id: string, tx?: Transaction): Promise<Post | null> {
    const docRef = this.getCollection().doc(id);
    const docSnapshot = tx ? await tx.get(docRef) : await docRef.get();
    if (!docSnapshot.exists) return null;
    return docSnapshot.data() || null;
  }

  async findFeed(limit: number, lastDocId?: string): Promise<Post[]> {
    let query = this.getCollection()
      .orderBy('metrics.likeCount', 'desc')
      .orderBy('metrics.commentCount', 'desc')
      .orderBy('createdAt', 'desc')
      .limit(limit);

    if (lastDocId) {
      const lastDoc = await this.getCollection().doc(lastDocId).get();
      if (lastDoc.exists) {
        query = query.startAfter(lastDoc);
      }
    }

    const snapshot = await query.get();
    return snapshot.docs.map((doc) => doc.data());
  }

  async create(data: InsertablePost, tx?: Transaction): Promise<Post> {
    const docRef = this.getCollection().doc();
    const date = new Date();
    const post: Post = {
      id: docRef.id,
      ...data,
      imageUrl: data.imageUrl ?? null,
      metrics: { likeCount: 0, commentCount: 0, dislikeCount: 0 },
      createdAt: date,
      updatedAt: date,
    };
    if (tx) {
      tx.set(docRef, post);
    } else {
      await docRef.set(post);
    }
    return post;
  }

  async updateById(
    id: string,
    data: Partial<Post>,
    tx?: Transaction,
  ): Promise<Partial<Post>> {
    const docRef = this.getCollection().doc(id);
    const updateData = { ...data, updatedAt: new Date() };

    if (tx) {
      tx.update(docRef, updateData);
    } else {
      await docRef.update(updateData);
    }
    return updateData;
  }

  async updateMetricsById(
    id: string,
    data: UpdateablePostMetrics,
    tx?: Transaction,
  ) {
    const docRef = this.getCollection().doc(id);
    const increments = {};
    Object.keys(data).forEach((key) => {
      increments[`metrics.${key}`] = FieldValue.increment(data[key]);
    });
    if (tx) {
      tx.update(docRef, increments);
    } else {
      await docRef.update(increments);
    }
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
