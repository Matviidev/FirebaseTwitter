import { IsString, IsOptional, MaxLength, IsUrl } from 'class-validator';

export class UpdateUserDto {
  @IsString()
  @IsOptional()
  @MaxLength(50, { message: 'Name is too long' })
  displayName?: string;

  @IsString()
  @IsOptional()
  @MaxLength(160, { message: 'Bio must be under 160 characters' })
  bio?: string;

  @IsUrl({}, { message: 'Avatar must be a valid URL' })
  @IsOptional()
  avatarUrl?: string;
}
