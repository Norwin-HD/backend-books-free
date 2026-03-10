import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BooksController } from './controller/books.controller';
import { BooksService } from './services/books.service';
import { Books } from './entities/books.entity';
import { Author } from 'src/author/identities/author.identity';
import { Genre } from 'src/genre/entities/genre.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Books, Author, Genre])],
  controllers: [BooksController],
  providers: [BooksService],
})
export class BooksModule {}
