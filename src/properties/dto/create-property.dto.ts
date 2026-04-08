import { ApiProperty } from '@nestjs/swagger';
import { IsString, MinLength } from 'class-validator';

export class CreatePropertyDto {
  @ApiProperty({ example: 'Modern City Apartment' })
  @IsString()
  @MinLength(1)
  title!: string;

  @ApiProperty({
    example:
      'A bright 2-bedroom apartment with skyline views, close to transit and schools.',
  })
  @IsString()
  @MinLength(1)
  description!: string;
}
