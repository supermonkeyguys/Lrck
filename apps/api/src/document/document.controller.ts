import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  Req,
} from '@nestjs/common';
import { DocumentService } from './document.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('documents')
export class DocumentController {
  constructor(private readonly documentService: DocumentService) {}

  @Post()
  create(@Req() req: any, @Body() body: { title: string; directoryId?: string }) {
    return this.documentService.create(req.user.sub, body.title, body.directoryId);
  }

  @Get()
  findAll(@Req() req: any) {
    return this.documentService.findByOwner(req.user.sub);
  }

  @Get('search')
  search(@Req() req: any, @Query('q') keyword: string) {
    return this.documentService.search(req.user.sub, keyword);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.documentService.findById(id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: { title?: string; directoryId?: string; content?: string; coverImage?: string; icon?: string }) {
    return this.documentService.update(id, body);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.documentService.softDelete(id);
  }
}
