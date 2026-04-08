import { Test, TestingModule } from '@nestjs/testing';
import { PropertiesController } from './properties.controller';
import { PropertiesService } from './properties.service';

describe('PropertiesController', () => {
  let controller: PropertiesController;

  const propertiesService = {
    create: jest.fn(),
    findAll: jest.fn(),
    findOne: jest.fn(),
    update: jest.fn(),
    remove: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PropertiesController],
      providers: [{ provide: PropertiesService, useValue: propertiesService }],
    }).compile();

    controller = module.get<PropertiesController>(PropertiesController);
    jest.clearAllMocks();
  });

  it('creates a property', async () => {
    propertiesService.create.mockResolvedValue({ id: 1 });

    await expect(
      controller.create({ title: 'A', description: 'B' }),
    ).resolves.toEqual({
      id: 1,
    });
  });

  it('lists properties', async () => {
    propertiesService.findAll.mockResolvedValue([{ id: 1 }]);

    await expect(
      controller.findAll({ q: 'a', limit: 10, offset: 0 }),
    ).resolves.toEqual([{ id: 1 }]);
  });

  it('returns one property', async () => {
    propertiesService.findOne.mockResolvedValue({ id: 1 });

    await expect(controller.findOne({ id: 1 })).resolves.toEqual({ id: 1 });
  });

  it('updates one property', async () => {
    propertiesService.update.mockResolvedValue({ id: 1, title: 'updated' });

    await expect(
      controller.update({ id: 1 }, { title: 'updated' }),
    ).resolves.toEqual({ id: 1, title: 'updated' });
  });

  it('removes one property', async () => {
    propertiesService.remove.mockResolvedValue({ id: 1 });

    await expect(controller.remove({ id: 1 })).resolves.toEqual({ id: 1 });
  });
});
