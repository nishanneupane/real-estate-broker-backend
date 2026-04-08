import { ApiProperty } from '@nestjs/swagger';

export class UserDto {
  @ApiProperty()
  id: number;

  @ApiProperty()
  email: string;

  @ApiProperty()
  name: string;

  @ApiProperty({ enum: ['BUYER', 'ADMIN'] })
  role: string;

  @ApiProperty()
  createdAt: Date;
}
