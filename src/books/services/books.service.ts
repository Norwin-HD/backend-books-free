import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Books } from '../entities/books.entity';
import { Repository } from 'typeorm';
import { CreateBookDto } from '../dto/create-books.dto';
import { Genre } from 'src/genre/entities/genre.entity';
import { Author } from 'src/author/identities/author.identity';

@Injectable()
export class BooksService {
  constructor(
    @InjectRepository(Books) private booksRepository: Repository<Books>,
    @InjectRepository(Author) private authorsRepository: Repository<Author>,
    @InjectRepository(Genre) private genresRepository: Repository<Genre>,
  ) {}

  async findAll(): Promise<Books[]> {
    return this.booksRepository.find();
  }

  async findOne(id: string): Promise<Books | null> {
    return this.booksRepository.findOneBy({ id });
  }

  async create(createBookDto: CreateBookDto) {
    const { authorName, genres, ...bookData } = createBookDto;

    let author = await this.authorsRepository.findOneBy({ name: authorName });

    if (!author) {
      author = this.authorsRepository.create({ name: authorName });
      await this.authorsRepository.save(author);
    }

    const genresEntities: Genre[] = [];
    for (const name of genres) {
      const genre = await this.genresRepository.findOneBy({ name });
      if (genre) {
        genresEntities.push(genre);
        continue;
      }
      genresEntities.push(this.genresRepository.create({ name }));
    }

    const newBook = this.booksRepository.create({
      ...bookData,
      author,
      genres: genresEntities,
    });

    // Return the saved entity so generated fields (e.g., id) are included
    const savedBook = await this.booksRepository.save(newBook);
    return savedBook;
  }

  async update(id: string, updateData: Partial<Books>): Promise<Books | null> {
    const book = await this.booksRepository.findOneBy({ id });
    if (!book) {
      return null;
    }
    Object.assign(book, updateData);
    return this.booksRepository.save(book);
  }

  async remove(id: string): Promise<boolean> {
    const result = await this.findOne(id);
    if (!result) {
      return false;
    }
    await this.booksRepository.remove(result);
    return true;
  }
}
