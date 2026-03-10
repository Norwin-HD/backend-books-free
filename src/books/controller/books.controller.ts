import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { BooksService } from '../services/books.service';
import { Books } from '../entities/books.entity';
import { CreateBookDto } from '../dto/create-books.dto';

@Controller('books')
export class BooksController {
  constructor(readonly booksService: BooksService) {}

  @Get()
  getAll() {
    return this.booksService.findAll();
  }

  @Get(':id')
  getOne(@Param('id') id: string) {
    return this.booksService.findOne(id);
  }

  @Post()
  create(@Body() body: CreateBookDto) {
    return this.booksService.create(body);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() body: Partial<Books>) {
    return this.booksService.update(id, body);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.booksService.remove(id);
  }
}
