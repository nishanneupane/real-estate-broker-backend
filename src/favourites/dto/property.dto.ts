import { ApiProperty } from '@nestjs/swagger';

export class PropertyDto {
  @ApiProperty()
  id: number;

  @ApiProperty()
  title: string;

  @ApiProperty()
  description: string;
}
