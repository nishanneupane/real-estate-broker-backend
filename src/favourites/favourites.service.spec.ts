import { Test, TestingModule } from '@nestjs/testing';
import { FavouritesService } from './favourites.service';
import { PrismaService } from '../prisma/prisma.service';

describe('FavouritesService', () => {
  let service: FavouritesService;
  const prismaService = {
    favourite: {
      create: jest.fn(),
      delete: jest.fn(),
      findMany: jest.fn(),
    },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        FavouritesService,
        { provide: PrismaService, useValue: prismaService },
      ],
    }).compile();

    service = module.get<FavouritesService>(FavouritesService);
    jest.clearAllMocks();
  });

  it('adds a favourite', async () => {
    prismaService.favourite.create.mockResolvedValue({
      id: 1,
      userId: 7,
      propertyId: 99,
    });

    await expect(service.add(7, 99)).resolves.toEqual({
      id: 1,
      userId: 7,
      propertyId: 99,
    });
    expect(prismaService.favourite.create).toHaveBeenCalledWith({
      data: { userId: 7, propertyId: 99 },
      include: { property: true },
    });
  });

  it('removes a favourite', async () => {
    prismaService.favourite.delete.mockResolvedValue({
      id: 1,
      userId: 7,
      propertyId: 99,
    });

    await expect(service.remove(7, 99)).resolves.toEqual({
      id: 1,
      userId: 7,
      propertyId: 99,
    });
    expect(prismaService.favourite.delete).toHaveBeenCalledWith({
      where: { userId_propertyId: { userId: 7, propertyId: 99 } },
    });
  });

  it('gets favourites with properties included', async () => {
    prismaService.favourite.findMany.mockResolvedValue([
      { id: 1, property: { id: 99, title: 'House' } },
    ]);

    await expect(service.getMyFavourites(7)).resolves.toEqual([
      { id: 1, property: { id: 99, title: 'House' } },
    ]);
    expect(prismaService.favourite.findMany).toHaveBeenCalledWith({
      where: { userId: 7 },
      include: { property: true },
    });
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
