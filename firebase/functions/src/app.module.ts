import { Module } from '@nestjs/common';
import { PostsModule } from './modules/posts/posts.module';
import { FirestoreModule } from './providers/firestore/firestore.module';
import { AuthModule } from './modules/auth/auth.module';
import { APP_GUARD } from '@nestjs/core';
import { AuthGuard } from './modules/auth/auth.guard';
import { UsersModule } from './modules/users/users.module';
import { LikesModule } from './modules/likes/likes.module';
import { CommentsModule } from './modules/comments/comments.module';

@Module({
  imports: [
    PostsModule,
    FirestoreModule,
    AuthModule,
    UsersModule,
    LikesModule,
    CommentsModule,
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: AuthGuard,
    },
  ],
})
export class AppModule {}
