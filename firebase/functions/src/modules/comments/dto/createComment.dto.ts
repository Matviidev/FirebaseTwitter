import { IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateCommentDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(280)
  text: string;

  @IsString()
  @IsOptional()
  parentId?: string;
}
