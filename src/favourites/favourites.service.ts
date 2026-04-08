import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class FavouritesService {
  constructor(private prisma: PrismaService) {}

  async add(userId: number, propertyId: number) {
    try {
      return await this.prisma.favourite.create({
        data: { userId, propertyId },
        include: { property: true },
      });
    } catch (err: any) {
      if (err?.code === 'P2002') {
        throw new ConflictException('Already in favourites');
      }
      if (err?.code === 'P2003') {
        throw new NotFoundException('Property not found');
      }
      throw err;
    }
  }

  async remove(userId: number, propertyId: number) {
    try {
      return await this.prisma.favourite.delete({
        where: {
          userId_propertyId: {
            userId,
            propertyId,
          },
        },
      });
    } catch (err: any) {
      if (err?.code === 'P2025') {
        throw new NotFoundException('Favourite not found');
      }
      throw err;
    }
  }

  async getMyFavourites(userId: number) {
    return this.prisma.favourite.findMany({
      where: { userId },
      include: {
        property: true,
      },
    });
  }
}
