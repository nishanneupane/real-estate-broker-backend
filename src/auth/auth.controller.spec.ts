import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';

describe('AuthController', () => {
  let controller: AuthController;
  const authService = {
    register: jest.fn(),
    login: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [{ provide: AuthService, useValue: authService }],
    }).compile();

    controller = module.get<AuthController>(AuthController);
    jest.clearAllMocks();
  });

  it('delegates registration to the auth service', async () => {
    authService.register.mockResolvedValue({ id: 1 });

    await expect(
      controller.register({
        email: 'buyer@example.com',
        password: 'password123',
        name: 'Buyer One',
      }),
    ).resolves.toEqual({ id: 1 });
    expect(authService.register).toHaveBeenCalledWith({
      email: 'buyer@example.com',
      password: 'password123',
      name: 'Buyer One',
    });
  });

  it('delegates login to the auth service', async () => {
    authService.login.mockResolvedValue({ access_token: 'token-123' });

    await expect(
      controller.login({ email: 'buyer@example.com', password: 'password123' }),
    ).resolves.toEqual({
      access_token: 'token-123',
    });
    expect(authService.login).toHaveBeenCalledWith(
      'buyer@example.com',
      'password123',
    );
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
