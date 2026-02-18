import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  Inject,
} from '@nestjs/common';
import { Firestore } from 'firebase-admin/firestore';
import { CommentsRepository } from './data/comments.repository';
import { PostsRepository } from '../posts/data/posts.repository';
import { UsersRepository } from '../users/data/users.repository';
import { CreateCommentDto } from './dto/createComment.dto';
import { FIRESTORE_PROVIDER } from 'src/providers/firestore/firestore.constants';

@Injectable()
export class CommentsService {
  constructor(
    @Inject(FIRESTORE_PROVIDER) private readonly firestore: Firestore,
    private readonly commentsRepository: CommentsRepository,
    private readonly postsRepository: PostsRepository,
    private readonly usersRepository: UsersRepository,
  ) {}

  async addComment(postId: string, userId: string, dto: CreateCommentDto) {
    return this.firestore.runTransaction(async (tx) => {
      const [post, user] = await Promise.all([
        this.postsRepository.findById(postId, tx),
        this.usersRepository.findById(userId, tx),
      ]);
      if (!post) throw new NotFoundException('Post not found');
      if (!user) throw new NotFoundException('User not found');
      const comment = await this.commentsRepository.create(
        {
          postId,
          userId,
          text: dto.text,
          parentId: dto.parentId ?? null,
          author: {
            id: user.id,
            displayName: user.displayName,
            avatarUrl: user.avatarUrl,
          },
        },
        tx,
      );
      await this.postsRepository.updateMetricsById(
        postId,
        { commentCount: 1 },
        tx,
      );
      return comment;
    });
  }

  async getCommentsByPost(postId: string) {
    return this.commentsRepository.findByPostId(postId);
  }

  async updateComment(commentId: string, userId: string, text: string) {
    return this.firestore.runTransaction(async (tx) => {
      const comment = await this.commentsRepository.findById(commentId, tx);
      if (!comment) throw new NotFoundException('Comment not found');
      if (comment.userId !== userId) {
        throw new ForbiddenException('You can only edit your own comments');
      }
      await this.commentsRepository.updateById(commentId, { text }, tx);
      return { ...comment, text, isEdited: true, updatedAt: new Date() };
    });
  }

  async removeComment(postId: string, commentId: string, userId: string) {
    return this.firestore.runTransaction(async (tx) => {
      const comment = await this.commentsRepository.findById(commentId, tx);
      if (!comment) throw new NotFoundException('Comment not found');
      if (comment.userId !== userId) {
        throw new ForbiddenException('You can only delete your own comments');
      }
      await this.commentsRepository.deleteById(commentId, tx);
      await this.postsRepository.updateMetricsById(
        postId,
        { commentCount: -1 },
        tx,
      );
    });
  }
}
