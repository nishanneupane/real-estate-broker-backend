import { ApiProperty } from '@nestjs/swagger';

export class AuthTokenDto {
  @ApiProperty({
    description: 'JWT access token. Send as Authorization: Bearer <token>',
  })
  access_token: string;
}
