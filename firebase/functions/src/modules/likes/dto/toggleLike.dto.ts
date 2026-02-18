import { IsEnum } from 'class-validator';
import { likeType, type LikeType } from '../data/likes.entity';

export class ToggleLikeDto {
  @IsEnum(likeType, {
    message: 'Type must be either "like" or "dislike"',
  })
  type: LikeType;
}
