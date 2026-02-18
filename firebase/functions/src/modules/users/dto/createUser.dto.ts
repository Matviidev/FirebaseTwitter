import {
  IsEmail,
  IsString,
  IsOptional,
  IsUrl,
  IsNotEmpty,
  MaxLength,
} from 'class-validator';

export class CreateUserDto {
  @IsEmail({}, { message: 'Please provide a valid email address' })
  @IsNotEmpty()
  email: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  displayName: string;

  @IsString()
  @IsOptional()
  @MaxLength(160, { message: 'Bio is too long (maximum 160 characters)' })
  bio?: string;

  @IsUrl({}, { message: 'Avatar must be a valid URL' })
  @IsOptional()
  avatarUrl?: string;
}
