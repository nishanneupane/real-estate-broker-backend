import {
  Controller,
  Delete,
  Get,
  Param,
  Post,
  UseGuards,
} from '@nestjs/common';
import { FavouritesService } from './favourites.service';
import { JwtAuthGuard } from '../auth/jwt-auth-guard';
import {
  ApiBearerAuth,
  ApiConflictResponse,
  ApiNotFoundResponse,
  ApiOperation,
  ApiParam,
  ApiOkResponse,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { JwtUser } from '../auth/auth.types';
import { PropertyIdParamDto } from './dto/property-id-param.dto';
import { FavouriteDto } from './dto/favourite.dto';

@ApiTags('favourites')
@ApiBearerAuth('bearer')
@UseGuards(JwtAuthGuard)
@Controller('favourites')
export class FavouritesController {
  constructor(private favService: FavouritesService) {}

  @Get()
  @ApiOperation({ summary: 'Get authenticated user favourites' })
  @ApiOkResponse({ type: FavouriteDto, isArray: true })
  @ApiUnauthorizedResponse({ description: 'Missing/invalid JWT' })
  getMy(@CurrentUser() user: JwtUser): Promise<FavouriteDto[]> {
    return this.favService.getMyFavourites(user.userId);
  }

  @Post(':propertyId')
  @ApiOperation({ summary: 'Add a property to favourites' })
  @ApiParam({ name: 'propertyId', type: Number })
  @ApiOkResponse({ type: FavouriteDto })
  @ApiConflictResponse({ description: 'Already in favourites' })
  @ApiNotFoundResponse({ description: 'Property not found' })
  @ApiUnauthorizedResponse({ description: 'Missing/invalid JWT' })
  add(
    @CurrentUser() user: JwtUser,
    @Param() params: PropertyIdParamDto,
  ): Promise<FavouriteDto> {
    return this.favService.add(user.userId, params.propertyId);
  }

  @Delete(':propertyId')
  @ApiOperation({ summary: 'Remove a property from favourites' })
  @ApiParam({ name: 'propertyId', type: Number })
  @ApiOkResponse({ description: 'Favourite removed' })
  @ApiNotFoundResponse({ description: 'Favourite not found' })
  @ApiUnauthorizedResponse({ description: 'Missing/invalid JWT' })
  remove(@CurrentUser() user: JwtUser, @Param() params: PropertyIdParamDto) {
    return this.favService.remove(user.userId, params.propertyId);
  }
}
