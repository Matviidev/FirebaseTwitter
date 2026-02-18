import {
  Controller,
  Post,
  Delete,
  Param,
  Body,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { LikesService } from './likes.service';
import { AuthGuard } from '../auth/auth.guard';
import { User } from 'src/common/decorators/user.decorator';
import { ToggleLikeDto } from './dto/toggleLike.dto';

@Controller('posts/:postId/likes')
@UseGuards(AuthGuard)
export class LikesController {
  constructor(private readonly likesService: LikesService) {}

  @Post()
  @HttpCode(HttpStatus.OK)
  async toggleLike(
    @Param('postId') postId: string,
    @User('uid') userId: string,
    @Body() { type }: ToggleLikeDto,
  ) {
    return this.likesService.upsertLike(userId, postId, type);
  }

  @Delete()
  @HttpCode(HttpStatus.NO_CONTENT)
  async removeLike(
    @Param('postId') postId: string,
    @User('uid') userId: string,
  ) {
    return this.likesService.removeLike(userId, postId);
  }
}
