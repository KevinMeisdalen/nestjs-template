import { Controller, Get } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('root')
@Controller()
export class RootController {
  @Get()
  getRoot(): { message: string } {
    return { message: 'Hello World' };
  }
}
