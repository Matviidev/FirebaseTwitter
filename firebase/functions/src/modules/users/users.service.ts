import {
  Inject,
  Injectable,
  NotFoundException,
  ForbiddenException,
  InternalServerErrorException,
} from '@nestjs/common';
import { UserRecord } from 'firebase-functions/v1/auth';
import { UsersRepository } from './data/users.repository';
import { FIRESTORE_PROVIDER } from 'src/providers/firestore/firestore.constants';
import { Firestore } from 'firebase-admin/firestore';
import { UpdateUserDto } from './dto/updateUser.dto';
import * as admin from 'firebase-admin';

@Injectable()
export class UsersService {
  constructor(
    private readonly usersRepository: UsersRepository,
    @Inject(FIRESTORE_PROVIDER) private readonly firestore: Firestore,
  ) {}

  getAllUsers() {
    return this.usersRepository.findAll();
  }

  async onUserCreate(user: UserRecord) {
    console.log(user);
    return this.usersRepository.create({
      email: user.email!,
      id: user.uid,
      isVerified: user.emailVerified,
      displayName: user.displayName ?? 'New user',
      avatarUrl: user.photoURL ?? null,
      bio: '',
    });
  }

  async findUserById(id: string) {
    const user = await this.usersRepository.findById(id);
    if (!user)
      throw new NotFoundException(`User with id: '${id}' does not exist`);
    return user;
  }

  async updateUser(id: string, currentUserId: string, data: UpdateUserDto) {
    if (id !== currentUserId) {
      throw new ForbiddenException('You can only update your own profile');
    }
    return this.firestore.runTransaction(async (tx) => {
      const user = await this.usersRepository.findById(id, tx);
      if (!user) {
        throw new NotFoundException(`User with id: ${id} does not exist`);
      }
      const updateData = {
        ...data,
      };
      await this.usersRepository.updateById(id, updateData, tx);
      return { ...user, ...updateData };
    });
  }

  async deleteUser(authUserId: string, targetUserId: string) {
    if (authUserId !== targetUserId) {
      throw new ForbiddenException(
        'You do not have permission to delete this account',
      );
    }
    await this.firestore.runTransaction(async (transaction) => {
      const user = await this.usersRepository.findById(
        targetUserId,
        transaction,
      );
      if (!user) {
        throw new NotFoundException(`User with ID ${targetUserId} not found`);
      }
      await this.usersRepository.deleteById(targetUserId, transaction);
    });
    try {
      await admin.auth().deleteUser(targetUserId);
    } catch (error: any) {
      throw new InternalServerErrorException(
        'Account data removed, but authentication cleanup failed.',
      );
    }
  }
}
