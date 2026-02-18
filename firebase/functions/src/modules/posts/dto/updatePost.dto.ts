import { IsString, IsOptional, MaxLength, IsBoolean } from 'class-validator';

export class UpdatePostDto {
  @IsOptional()
  @IsString()
  @MaxLength(200)
  title: string;

  @IsOptional()
  @IsString()
  @MaxLength(5000)
  text: string;

  @IsOptional()
  @IsBoolean()
  removeImage?: boolean;
}
