import { forwardRef, Module } from '@nestjs/common';
import { PostsService } from './posts.service';
import { PostsController } from './posts.controller';
import { PostsRepository } from './data/posts.repository';
import { UsersModule } from '../users/users.module';
import { LikesModule } from '../likes/likes.module';

@Module({
  providers: [PostsService, PostsRepository],
  controllers: [PostsController],
  imports: [UsersModule, forwardRef(() => LikesModule)],
  exports: [PostsRepository],
})
export class PostsModule {}
