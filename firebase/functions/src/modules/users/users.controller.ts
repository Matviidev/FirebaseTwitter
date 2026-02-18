import {
  Controller,
  Get,
  Param,
  Patch,
  Body,
  UseGuards,
  Delete,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { User } from 'src/common/decorators/user.decorator';
import { type JwtPayload } from '../auth/jwtPayload.type';
import { UpdateUserDto } from './dto/updateUser.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  getAllUsers() {
    return this.usersService.getAllUsers();
  }

  @Get('me')
  getMe(@User() user: JwtPayload) {
    return this.usersService.findUserById(user.uid);
  }

  @Get(':id')
  getUserById(@Param('id') userId: string) {
    return this.usersService.findUserById(userId);
  }

  @Patch(':id')
  updateUser(
    @Param('id') userId: string,
    @User() user: JwtPayload,
    @Body()
    data: UpdateUserDto,
  ) {
    return this.usersService.updateUser(userId, user.uid, data);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  deleteUser(@User('uid') authUserId: string, @Param('id') id: string) {
    return this.usersService.deleteUser(authUserId, id);
  }
}
