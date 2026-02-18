import { forwardRef, Module } from '@nestjs/common';
import { LikesService } from './likes.service';
import { LikesController } from './likes.controller';
import { PostsModule } from '../posts/posts.module';
import { LikesRepository } from './data/likes.repository';

@Module({
  providers: [LikesService, LikesRepository],
  controllers: [LikesController],
  exports: [LikesRepository, LikesService],
  imports: [forwardRef(() => PostsModule)],
})
export class LikesModule {}
