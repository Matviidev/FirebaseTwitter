import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { PostsRepository } from './data/posts.repository';
import { CreatePostDto } from './dto/createPost.dto';
import { FIRESTORE_PROVIDER } from 'src/providers/firestore/firestore.constants';
import { Firestore } from 'firebase-admin/firestore';
import { UpdatePostDto } from './dto/updatePost.dto';
import { UsersRepository } from '../users/data/users.repository';
import { LikesRepository } from '../likes/data/likes.repository';
import { Post } from './data/posts.entity';

@Injectable()
export class PostsService {
  constructor(
    private readonly postsRepository: PostsRepository,
    private readonly userRepository: UsersRepository,
    private readonly likesRepository: LikesRepository,
    @Inject(FIRESTORE_PROVIDER) private firestore: Firestore,
  ) {}

  getAllPosts() {
    return this.postsRepository.findAll();
  }

  createPost(userId: string, data: CreatePostDto) {
    return this.firestore.runTransaction(async (tx) => {
      const user = await this.userRepository.findById(userId, tx);
      if (!user)
        throw new NotFoundException(`User with id: '${userId}' does not exist`);
      return this.postsRepository.create({
        ...data,
        isEdited: false,
        imageUrl: data.imageUrl ?? null,
        author: {
          id: user.id,
          displayName: user.displayName,
          avatarUrl: user.avatarUrl,
        },
      });
    });
  }

  async getPostById(userId: string, postId: string) {
    const post = await this.postsRepository.findById(postId);
    if (!post) {
      throw new NotFoundException(`Post with id: ${postId} does not exist`);
    }
    const reactions = await this.likesRepository.getLikesForPosts(userId, [
      postId,
    ]);
    const reaction = reactions.length > 0 ? reactions[0].type : null;
    return {
      ...post,
      reaction,
    };
  }

  async getPaginatedFeed(userId: string, limit: number, lastId?: string) {
    const posts = await this.postsRepository.findFeed(limit, lastId);
    const postIds = posts.map((p) => p.id);
    const reactions = await this.likesRepository.getLikesForPosts(
      userId,
      postIds,
    );
    const reactionMap = new Map(reactions.map((r) => [r.postId, r.type]));
    const data = posts.map((post) => ({
      ...post,
      reaction: reactionMap.get(post.id) || null,
    }));
    return {
      data,
      count: posts.length,
      nextCursor: posts.length > 0 ? posts[posts.length - 1].id : null,
    };
  }

  async getUserPosts(userId: string, targetUserId: string) {
    const posts = await this.postsRepository.findByUserId(targetUserId);
    console.log(posts);

    if (posts.length === 0) return [];

    const postIds = posts.map((p) => p.id);

    const reactions = await this.likesRepository.getLikesForPosts(
      userId,
      postIds,
    );

    const reactionMap = new Map(reactions.map((r) => [r.postId, r.type]));

    return posts.map((post) => ({
      ...post,
      reaction: reactionMap.get(post.id) || null,
    }));
  }

  async updatePost(id: string, data: UpdatePostDto) {
    return this.firestore.runTransaction(async (tx) => {
      const post = await this.postsRepository.findById(id, tx);
      if (!post)
        throw new NotFoundException(`Post with id: ${id} does not exist`);
      const postDiff: Partial<Post> = { ...data, isEdited: true };
      if (data.removeImage) postDiff.imageUrl = null;
      const updateDiff = await this.postsRepository.updateById(
        id,
        postDiff,
        tx,
      );
      const updatedPost = { ...post, ...updateDiff };
      return updatedPost;
    });
  }

  async deletePost(id: string): Promise<void> {
    const post = await this.postsRepository.findById(id);
    if (!post) {
      throw new NotFoundException(`Post with ID ${id} not found`);
    }
    await this.postsRepository.deleteById(id);
  }
}
