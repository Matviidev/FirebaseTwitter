import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  HttpCode,
  HttpStatus,
  Delete,
  Query,
} from '@nestjs/common';
import { PostsService } from './posts.service';
import { CreatePostDto } from './dto/createPost.dto';
import { UpdatePostDto } from './dto/updatePost.dto';
import { type JwtPayload } from '../auth/jwtPayload.type';
import { User } from 'src/common/decorators/user.decorator';

@Controller('posts')
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  @Get()
  getAllUsers() {
    return this.postsService.getAllPosts();
  }

  @Get('feed')
  async getFeed(
    @User('uid') userId: string,
    @Query('limit') limit: number = 10,
    @Query('lastId') lastId?: string,
  ) {
    const parsedLimit = Math.min(Number(limit) || 10, 10);
    return this.postsService.getPaginatedFeed(userId, parsedLimit, lastId);
  }

  @Get(':id')
  getPostById(@User('uid') userId: string, @Param('id') postId: string) {
    return this.postsService.getPostById(userId, postId);
  }

  @Get('users/:userId')
  getUserPosts(
    @User('uid') userId: string,
    @Param('userId') targetUserId: string,
  ) {
    return this.postsService.getUserPosts(userId, targetUserId);
  }

  @Post()
  createPost(@User() user: JwtPayload, @Body() dto: CreatePostDto) {
    return this.postsService.createPost(user.uid, dto);
  }

  @Patch(':id')
  updatePost(@Param('id') id: string, @Body() dto: UpdatePostDto) {
    return this.postsService.updatePost(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  deletePost(@Param('id') id: string) {
    return this.postsService.deletePost(id);
  }
}
