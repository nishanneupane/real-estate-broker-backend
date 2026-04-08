import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePropertyDto } from './dto/create-property.dto';
import { UpdatePropertyDto } from './dto/update-property.dto';
import { ListPropertiesQueryDto } from './dto/list-properties-query.dto';

@Injectable()
export class PropertiesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(body: CreatePropertyDto) {
    return this.prisma.property.create({
      data: {
        title: body.title,
        description: body.description,
      },
    });
  }

  async findAll(query: ListPropertiesQueryDto) {
    const limit = query.limit ?? 20;
    const offset = query.offset ?? 0;

    return this.prisma.property.findMany({
      where: query.q
        ? {
            OR: [
              {
                title: {
                  contains: query.q,
                  mode: 'insensitive',
                },
              },
              {
                description: {
                  contains: query.q,
                  mode: 'insensitive',
                },
              },
            ],
          }
        : undefined,
      orderBy: {
        id: 'asc',
      },
      skip: offset,
      take: limit,
    });
  }

  async findOne(id: number) {
    const property = await this.prisma.property.findUnique({
      where: { id },
    });

    if (!property) {
      throw new NotFoundException('Property not found');
    }

    return property;
  }

  async update(id: number, body: UpdatePropertyDto) {
    await this.ensureExists(id);

    return this.prisma.property.update({
      where: { id },
      data: {
        ...(body.title !== undefined ? { title: body.title } : {}),
        ...(body.description !== undefined
          ? { description: body.description }
          : {}),
      },
    });
  }

  async remove(id: number) {
    await this.ensureExists(id);

    return this.prisma.property.delete({
      where: { id },
    });
  }

  private async ensureExists(id: number) {
    const exists = await this.prisma.property.findUnique({
      where: { id },
      select: { id: true },
    });

    if (!exists) {
      throw new NotFoundException('Property not found');
    }
  }
}
