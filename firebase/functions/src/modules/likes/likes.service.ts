import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Firestore, Transaction } from 'firebase-admin/firestore';
import { FIRESTORE_PROVIDER } from 'src/providers/firestore/firestore.constants';
import { PostsRepository } from '../posts/data/posts.repository';
import { Like, LikeType, likeType } from './data/likes.entity';
import { LikesRepository } from './data/likes.repository';

@Injectable()
export class LikesService {
  constructor(
    @Inject(FIRESTORE_PROVIDER) private readonly firestore: Firestore,
    private readonly likesRepository: LikesRepository,
    private readonly postsRepository: PostsRepository,
  ) {}

  async upsertLike(userId: string, postId: string, type: LikeType) {
    const likeId = this.getLikeId(userId, postId);
    return this.firestore.runTransaction(async (tx) => {
      const post = await this.postsRepository.findById(postId, tx);
      if (!post) throw new NotFoundException('Post not found');
      const existingLike = await this.likesRepository.findById(likeId, tx);
      if (existingLike?.type === type) return existingLike;
      if (!existingLike) {
        return this.handleNewLike(likeId, userId, postId, type, tx);
      } else {
        return this.handleLikeTypeChange(existingLike, type, tx);
      }
    });
  }

  async removeLike(userId: string, postId: string) {
    const likeId = this.getLikeId(userId, postId);
    return this.firestore.runTransaction(async (tx) => {
      const existingLike = await this.likesRepository.findById(likeId, tx);
      if (!existingLike) return;
      const isLike = existingLike.type === likeType.LIKE;
      await this.likesRepository.deleteById(likeId, tx);
      const increment = isLike ? { likeCount: -1 } : { dislikeCount: -1 };
      this.postsRepository.updateMetricsById(postId, increment, tx);
    });
  }

  private getLikeId(userId: string, postId: string) {
    return `${userId}_${postId}`;
  }

  private async handleNewLike(
    id: string,
    userId: string,
    postId: string,
    type: LikeType,
    tx: Transaction,
  ) {
    const newLike = await this.likesRepository.createWithId(
      id,
      { userId, postId, type },
      tx,
    );
    const metrics =
      type === likeType.LIKE ? { likeCount: 1 } : { dislikeCount: 1 };
    await this.postsRepository.updateMetricsById(postId, metrics, tx);
    return newLike;
  }

  private async handleLikeTypeChange(
    existingLike: Like,
    newType: LikeType,
    tx: Transaction,
  ) {
    await this.likesRepository.updateById(
      existingLike.id,
      { type: newType },
      tx,
    );
    const isNowLike = newType === likeType.LIKE;
    const metrics = isNowLike
      ? { likeCount: 1, dislikeCount: -1 }
      : { likeCount: -1, dislikeCount: 1 };
    await this.postsRepository.updateMetricsById(
      existingLike.postId,
      metrics,
      tx,
    );
    return { ...existingLike, type: newType };
  }
}
