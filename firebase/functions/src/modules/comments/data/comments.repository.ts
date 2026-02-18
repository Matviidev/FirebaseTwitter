import { Inject, Injectable } from '@nestjs/common';
import { Firestore, Transaction } from 'firebase-admin/firestore';
import { FIRESTORE_PROVIDER } from 'src/providers/firestore/firestore.constants';
import { commentsConverter } from './comments.converter';
import { Comment } from './comments.entity';
import { InsertableComment, UpdatableComment } from './types';

@Injectable()
export class CommentsRepository {
  constructor(@Inject(FIRESTORE_PROVIDER) private firestore: Firestore) {}

  private getCollection() {
    return this.firestore
      .collection('comments')
      .withConverter(commentsConverter);
  }

  async findByPostId(postId: string, tx?: Transaction): Promise<Comment[]> {
    const collectionRef = this.getCollection();
    const query = collectionRef
      .where('postId', '==', postId)
      .orderBy('createdAt', 'asc');
    const snapshot = tx ? await tx.get(query) : await query.get();
    return snapshot.docs.map((doc) => doc.data());
  }

  async findById(id: string, tx?: Transaction): Promise<Comment | undefined> {
    const docRef = this.getCollection().doc(id);
    const snapshot = tx ? await tx.get(docRef) : await docRef.get();
    return snapshot.data();
  }

  async create(data: InsertableComment, tx?: Transaction): Promise<Comment> {
    const docRef = this.getCollection().doc();
    const newComment: Comment = {
      ...data,
      id: docRef.id,
      isEdited: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    if (tx) {
      tx.set(docRef, newComment);
    } else {
      await docRef.set(newComment);
    }
    return newComment;
  }

  async updateById(
    id: string,
    data: UpdatableComment,
    tx?: Transaction,
  ): Promise<void> {
    const docRef = this.getCollection().doc(id);
    const updates = {
      ...data,
      isEdited: true,
      updatedAt: new Date(),
    };
    if (tx) {
      tx.update(docRef, updates);
    } else {
      await docRef.update(updates);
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
