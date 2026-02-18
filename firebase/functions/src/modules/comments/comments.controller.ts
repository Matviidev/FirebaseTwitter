import {
  Controller,
  Post,
  Get,
  Delete,
  Param,
  Body,
  HttpStatus,
  HttpCode,
  Patch,
} from '@nestjs/common';
import { CommentsService } from './comments.service';
import { CreateCommentDto } from './dto/createComment.dto';
import { User } from 'src/common/decorators/user.decorator';
import { UpdateCommentDto } from './dto/updateComment.dto';

@Controller('posts/:postId/comments')
export class CommentsController {
  constructor(private readonly commentsService: CommentsService) {}

  @Post()
  async createComment(
    @Param('postId') postId: string,
    @User('uid') userId: string,
    @Body() dto: CreateCommentDto,
  ) {
    return this.commentsService.addComment(postId, userId, dto);
  }

  @Get()
  async getComments(@Param('postId') postId: string) {
    return this.commentsService.getCommentsByPost(postId);
  }

  @Patch(':commentId')
  async updateComment(
    @Param('commentId') commentId: string,
    @User('uid') userId: string,
    @Body() dto: UpdateCommentDto,
  ) {
    return this.commentsService.updateComment(commentId, userId, dto.text);
  }

  @Delete(':commentId')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteComment(
    @Param('postId') postId: string,
    @Param('commentId') commentId: string,
    @User('uid') userId: string,
  ) {
    return this.commentsService.removeComment(postId, commentId, userId);
  }
}
