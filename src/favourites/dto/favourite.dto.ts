import { ApiProperty } from '@nestjs/swagger';
import { PropertyDto } from './property.dto';

export class FavouriteDto {
  @ApiProperty()
  id: number;

  @ApiProperty()
  userId: number;

  @ApiProperty()
  propertyId: number;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty({ type: () => PropertyDto })
  property: PropertyDto;
}
