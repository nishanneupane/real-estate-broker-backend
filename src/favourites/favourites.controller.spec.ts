import { Test, TestingModule } from '@nestjs/testing';
import { FavouritesController } from './favourites.controller';
import { FavouritesService } from './favourites.service';

describe('FavouritesController', () => {
  let controller: FavouritesController;
  const favouritesService = {
    getMyFavourites: jest.fn(),
    add: jest.fn(),
    remove: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [FavouritesController],
      providers: [{ provide: FavouritesService, useValue: favouritesService }],
    }).compile();

    controller = module.get<FavouritesController>(FavouritesController);
    jest.clearAllMocks();
  });

  it('returns the current user favourites', async () => {
    favouritesService.getMyFavourites.mockResolvedValue([{ id: 1 }]);

    await expect(
      controller.getMy({ userId: 7, email: 'a@b.com', role: 'BUYER' }),
    ).resolves.toEqual([{ id: 1 }]);
    expect(favouritesService.getMyFavourites).toHaveBeenCalledWith(7);
  });

  it('adds a favourite for the current user', async () => {
    favouritesService.add.mockResolvedValue({ id: 1, propertyId: 99 });

    await expect(
      controller.add(
        { userId: 7, email: 'a@b.com', role: 'BUYER' },
        { propertyId: 99 },
      ),
    ).resolves.toEqual({ id: 1, propertyId: 99 });
    expect(favouritesService.add).toHaveBeenCalledWith(7, 99);
  });

  it('removes a favourite for the current user', async () => {
    favouritesService.remove.mockResolvedValue({ id: 1, propertyId: 99 });

    await expect(
      controller.remove(
        { userId: 7, email: 'a@b.com', role: 'BUYER' },
        { propertyId: 99 },
      ),
    ).resolves.toEqual({ id: 1, propertyId: 99 });
    expect(favouritesService.remove).toHaveBeenCalledWith(7, 99);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
