import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from './auth.service';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { ConflictException, UnauthorizedException } from '@nestjs/common';

jest.mock('bcrypt', () => ({
  hash: jest.fn(),
  compare: jest.fn(),
}));

describe('AuthService', () => {
  let service: AuthService;
  const usersService = {
    findByEmail: jest.fn(),
    create: jest.fn(),
  };

  const jwtService = {
    sign: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: UsersService, useValue: usersService },
        { provide: JwtService, useValue: jwtService },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
    jest.clearAllMocks();
  });

  it('registers a new user and hides the password', async () => {
    usersService.findByEmail.mockResolvedValue(null);
    usersService.create.mockResolvedValue({
      id: 1,
      email: 'buyer@example.com',
      password: 'hashed-password',
      name: 'Buyer One',
      role: 'BUYER',
    });
    jest.mocked(bcrypt.hash).mockResolvedValue('hashed-password' as never);

    await expect(
      service.register({
        email: 'buyer@example.com',
        password: 'password123',
        name: 'Buyer One',
      }),
    ).resolves.toEqual({
      id: 1,
      email: 'buyer@example.com',
      name: 'Buyer One',
      role: 'BUYER',
    });
  });

  it('throws when registering an existing email', async () => {
    usersService.findByEmail.mockResolvedValue({
      id: 1,
      email: 'buyer@example.com',
    });

    await expect(
      service.register({
        email: 'buyer@example.com',
        password: 'password123',
        name: 'Buyer One',
      }),
    ).rejects.toBeInstanceOf(ConflictException);
  });

  it('returns an access token when credentials are valid', async () => {
    usersService.findByEmail.mockResolvedValue({
      id: 1,
      email: 'buyer@example.com',
      password: 'hashed-password',
      role: 'BUYER',
    });
    jwtService.sign.mockReturnValue('token-123');
    jest.mocked(bcrypt.compare).mockResolvedValue(true as never);

    await expect(
      service.login('buyer@example.com', 'password123'),
    ).resolves.toEqual({
      access_token: 'token-123',
    });
  });

  it('rejects invalid credentials', async () => {
    usersService.findByEmail.mockResolvedValue({
      id: 1,
      email: 'buyer@example.com',
      password: 'hashed-password',
      role: 'BUYER',
    });
    jest.mocked(bcrypt.compare).mockResolvedValue(false as never);

    await expect(
      service.login('buyer@example.com', 'wrong-password'),
    ).rejects.toBeInstanceOf(UnauthorizedException);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
