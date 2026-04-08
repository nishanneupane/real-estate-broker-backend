import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { PropertiesService } from './properties.service';
import { PrismaService } from '../prisma/prisma.service';

describe('PropertiesService', () => {
  let service: PropertiesService;

  const prismaService = {
    property: {
      create: jest.fn(),
      findMany: jest.fn(),
      findUnique: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PropertiesService,
        { provide: PrismaService, useValue: prismaService },
      ],
    }).compile();

    service = module.get<PropertiesService>(PropertiesService);
    jest.clearAllMocks();
  });

  it('creates a property', async () => {
    prismaService.property.create.mockResolvedValue({
      id: 1,
      title: 'A',
      description: 'B',
    });

    await expect(
      service.create({ title: 'A', description: 'B' }),
    ).resolves.toEqual({ id: 1, title: 'A', description: 'B' });
  });

  it('lists properties', async () => {
    prismaService.property.findMany.mockResolvedValue([{ id: 1 }]);

    await expect(
      service.findAll({ q: 'apartment', limit: 10, offset: 0 }),
    ).resolves.toEqual([{ id: 1 }]);
  });

  it('throws not found when property does not exist', async () => {
    prismaService.property.findUnique.mockResolvedValueOnce(null);

    await expect(service.findOne(404)).rejects.toBeInstanceOf(
      NotFoundException,
    );
  });

  it('updates when property exists', async () => {
    prismaService.property.findUnique.mockResolvedValueOnce({ id: 1 });
    prismaService.property.update.mockResolvedValue({
      id: 1,
      title: 'Updated',
      description: 'Updated description',
    });

    await expect(
      service.update(1, {
        title: 'Updated',
        description: 'Updated description',
      }),
    ).resolves.toEqual({
      id: 1,
      title: 'Updated',
      description: 'Updated description',
    });
  });

  it('deletes when property exists', async () => {
    prismaService.property.findUnique.mockResolvedValueOnce({ id: 1 });
    prismaService.property.delete.mockResolvedValue({ id: 1 });

    await expect(service.remove(1)).resolves.toEqual({ id: 1 });
  });
});
