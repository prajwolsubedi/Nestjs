import {
  Controller,
  Get,
  Req,
  Body,
  Post,
  Param,
  HttpCode,
  Redirect,
} from '@nestjs/common';
import type { Request } from 'express';

@Controller('cats')
export class CatsController {
  @Post()
  @HttpCode(200)
  CreateCat(@Body() body: any): string {
    console.log('req body ', body);
    return `New Cat ${body.name} is created`;
  }

  @Get()
  findAll(@Body() body: any): string {
    console.log('request object', body);
    return 'This action returns all cats';
  }

  @Get('prajwol:/project_id')
  @Redirect('https://prajwolsubedi.com.np', 302)
  getProjectId(@Query('project_id'))

  @Get('prajwol')
  @Redirect('https://prajwolsubedi.com.np')

  //Routes with parameters should be declared after any static paths. This prevents the parameterized
  // paths from intercepting traffic destined for the static paths.
  @Get(':name/:color')
  findOne(
    @Param('name') cat_name: any,
    @Param('color') cat_color: any,
  ): string {
    return `This action returns cats with name ${cat_name} and color ${cat_color}`;
  }
}
