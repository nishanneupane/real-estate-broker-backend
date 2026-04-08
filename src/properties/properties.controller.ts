import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import {
  ApiCreatedResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger';
import { PropertiesService } from './properties.service';
import { PropertyDto } from './dto/property.dto';
import { CreatePropertyDto } from './dto/create-property.dto';
import { UpdatePropertyDto } from './dto/update-property.dto';
import { PropertyIdParamDto } from './dto/property-id-param.dto';
import { ListPropertiesQueryDto } from './dto/list-properties-query.dto';

@ApiTags('properties')
@Controller('properties')
export class PropertiesController {
  constructor(private readonly propertiesService: PropertiesService) {}

  @Post()
  @ApiOperation({ summary: 'Create a property' })
  @ApiCreatedResponse({ type: PropertyDto })
  create(@Body() body: CreatePropertyDto): Promise<PropertyDto> {
    return this.propertiesService.create(body);
  }

  @Get()
  @ApiOperation({
    summary: 'List properties with optional search and pagination',
  })
  @ApiOkResponse({ type: PropertyDto, isArray: true })
  findAll(@Query() query: ListPropertiesQueryDto): Promise<PropertyDto[]> {
    return this.propertiesService.findAll(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get property by id' })
  @ApiParam({ name: 'id', type: Number })
  @ApiOkResponse({ type: PropertyDto })
  @ApiNotFoundResponse({ description: 'Property not found' })
  findOne(@Param() params: PropertyIdParamDto): Promise<PropertyDto> {
    return this.propertiesService.findOne(params.id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a property' })
  @ApiParam({ name: 'id', type: Number })
  @ApiOkResponse({ type: PropertyDto })
  @ApiNotFoundResponse({ description: 'Property not found' })
  update(
    @Param() params: PropertyIdParamDto,
    @Body() body: UpdatePropertyDto,
  ): Promise<PropertyDto> {
    return this.propertiesService.update(params.id, body);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a property' })
  @ApiParam({ name: 'id', type: Number })
  @ApiOkResponse({ type: PropertyDto })
  @ApiNotFoundResponse({ description: 'Property not found' })
  remove(@Param() params: PropertyIdParamDto): Promise<PropertyDto> {
    return this.propertiesService.remove(params.id);
  }
}
