import { ApiProperty } from '@nestjs/swagger';

export class PropertyDto {
  @ApiProperty()
  id!: number;

  @ApiProperty({ example: 'Modern City Apartment' })
  title!: string;

  @ApiProperty({
    example:
      'A bright 2-bedroom apartment with skyline views, close to transit and schools.',
  })
  description!: string;
}
