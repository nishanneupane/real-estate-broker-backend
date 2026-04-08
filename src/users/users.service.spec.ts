import { Test, TestingModule } from '@nestjs/testing';
import { UsersService } from './users.service';
import { PrismaService } from '../prisma/prisma.service';

describe('UsersService', () => {
  let service: UsersService;
  const prismaService = {
    user: {
      findUnique: jest.fn(),
      create: jest.fn(),
    },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        { provide: PrismaService, useValue: prismaService },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
    jest.clearAllMocks();
  });

  it('finds a user by email', async () => {
    prismaService.user.findUnique.mockResolvedValue({
      id: 1,
      email: 'buyer@example.com',
    });

    await expect(service.findByEmail('buyer@example.com')).resolves.toEqual({
      id: 1,
      email: 'buyer@example.com',
    });
    expect(prismaService.user.findUnique).toHaveBeenCalledWith({
      where: { email: 'buyer@example.com' },
    });
  });

  it('creates a user', async () => {
    prismaService.user.create.mockResolvedValue({
      id: 1,
      email: 'buyer@example.com',
    });

    await expect(
      service.create({
        email: 'buyer@example.com',
        password: 'hashed',
        name: 'Buyer One',
      }),
    ).resolves.toEqual({ id: 1, email: 'buyer@example.com' });
    expect(prismaService.user.create).toHaveBeenCalledWith({
      data: {
        email: 'buyer@example.com',
        password: 'hashed',
        name: 'Buyer One',
      },
    });
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
