import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  UseGuards,
  Req,
} from '@nestjs/common';
import { DirectoryService } from './directory.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('directories')
export class DirectoryController {
  constructor(private readonly directoryService: DirectoryService) {}

  @Post()
  create(@Req() req: any, @Body() body: { name: string; parentId?: string }) {
    return this.directoryService.create(req.user.sub, body.name, body.parentId);
  }

  @Get()
  findAll(@Req() req: any) {
    return this.directoryService.findByOwner(req.user.sub);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: { name?: string; parentId?: string; sortOrder?: number }) {
    return this.directoryService.update(id, body);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.directoryService.remove(id);
  }
}
