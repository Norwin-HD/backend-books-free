import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BooksService } from './books.service';
import { Books } from '../entities/books.entity';
import { Author } from 'src/author/identities/author.identity';
import { Genre } from 'src/genre/entities/genre.entity';
import { StateBooks } from '../enum/stateBooks';
import { CreateBookDto } from '../dto/create-books.dto';

describe('BooksService', () => {
  let service: BooksService;
  let booksRepo: jest.Mocked<Repository<Books>>;
  let authorsRepo: jest.Mocked<Repository<Author>>;
  let genresRepo: jest.Mocked<Repository<Genre>>;

  beforeEach(async () => {
    booksRepo = {
      find: jest.fn(),
      findOneBy: jest.fn(),
      create: jest.fn(),
      save: jest.fn(),
      remove: jest.fn(),
    } as unknown as jest.Mocked<Repository<Books>>;

    authorsRepo = {
      findOneBy: jest.fn(),
      create: jest.fn(),
      save: jest.fn(),
    } as unknown as jest.Mocked<Repository<Author>>;

    genresRepo = {
      findOneBy: jest.fn(),
      create: jest.fn(),
    } as unknown as jest.Mocked<Repository<Genre>>;

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        BooksService,
        { provide: getRepositoryToken(Books), useValue: booksRepo },
        { provide: getRepositoryToken(Author), useValue: authorsRepo },
        { provide: getRepositoryToken(Genre), useValue: genresRepo },
      ],
    }).compile();

    service = module.get<BooksService>(BooksService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('findAll returns list of books', async () => {
    const list: Books[] = [
      { id: '1', title: 'A', author: {} as Author, genres: [], publishedDate: '2024-01-01', isActive: StateBooks.DISPONIBLE, coverImageUrl: '' },
    ];
    booksRepo.find.mockResolvedValue(list);
    const result = await service.findAll();
    expect(result).toBe(list);
    expect(booksRepo.find).toHaveBeenCalledTimes(1);
  });

  it('findOne returns a book by id', async () => {
    const book: Books = { id: '1', title: 'A', author: {} as Author, genres: [], publishedDate: '2024-01-01', isActive: StateBooks.DISPONIBLE, coverImageUrl: '' };
    booksRepo.findOneBy.mockResolvedValue(book);
    const result = await service.findOne('1');
    expect(result).toBe(book);
    expect(booksRepo.findOneBy).toHaveBeenCalledWith({ id: '1' });
  });

  it('create creates author and genres when missing, then saves book', async () => {
    const dto: CreateBookDto = {
      title: 'New Book',
      authorName: 'John Doe',
      genres: ['Sci-Fi', 'Adventure'],
      publishedDate: '2025-02-10',
      isActive: StateBooks.DISPONIBLE,
      coverImageUrl: 'http://example.com/cover.jpg',
    };

    // Author not found -> create and save
    authorsRepo.findOneBy.mockResolvedValue(null);
    const createdAuthor: Author = { id: 'a1', name: dto.authorName, books: [] } as Author;
    authorsRepo.create.mockReturnValue(createdAuthor);
    authorsRepo.save.mockResolvedValue(createdAuthor);

    // Genres not found -> create (save not required in service)
    const createdGenres: Genre[] = dto.genres.map((name, idx) => ({ id: `g${idx + 1}`, name, books: [] } as Genre));
    let genreCreateIdx = 0;
    genresRepo.findOneBy.mockResolvedValue(null);
    genresRepo.create.mockImplementation(({ name }: Partial<Genre>) => createdGenres[genreCreateIdx++]);

    const createdBook: Books = {
      id: 'b1',
      title: dto.title,
      description: dto.description,
      author: createdAuthor,
      genres: createdGenres,
      publishedDate: dto.publishedDate,
      isActive: dto.isActive!,
      coverImageUrl: dto.coverImageUrl!,
    } as Books;

    booksRepo.create.mockImplementation((data: Partial<Books>) => ({ id: undefined, ...data }) as Books);
    booksRepo.save.mockResolvedValue(createdBook);

    const result = await service.create(dto);

    expect(authorsRepo.findOneBy).toHaveBeenCalledWith({ name: dto.authorName });
    expect(authorsRepo.create).toHaveBeenCalledWith({ name: dto.authorName });
    expect(authorsRepo.save).toHaveBeenCalledWith(createdAuthor);
    expect(genresRepo.findOneBy).toHaveBeenCalledTimes(dto.genres.length);
    expect(genresRepo.create).toHaveBeenCalledTimes(dto.genres.length);
    expect(booksRepo.create).toHaveBeenCalled();
    expect(booksRepo.save).toHaveBeenCalled();
    expect(result).toEqual(createdBook);
  });

  it('update merges data and saves', async () => {
    const existing: Books = { id: 'b1', title: 'Old', author: {} as Author, genres: [], publishedDate: '2024-01-01', isActive: StateBooks.INACTIVO, coverImageUrl: '' };
    booksRepo.findOneBy.mockResolvedValue(existing);
    const saved: Books = { ...existing, title: 'Updated' };
    booksRepo.save.mockResolvedValue(saved);
    const result = await service.update('b1', { title: 'Updated' });
    expect(result).toEqual(saved);
    expect(booksRepo.save).toHaveBeenCalledWith({ ...existing, title: 'Updated' });
  });

  it('update returns null when not found', async () => {
    booksRepo.findOneBy.mockResolvedValue(null);
    const result = await service.update('missing', { title: 'x' });
    expect(result).toBeNull();
  });

  it('remove deletes and returns true when found', async () => {
    const existing: Books = { id: 'b1', title: 'Old', author: {} as Author, genres: [], publishedDate: '2024-01-01', isActive: StateBooks.INACTIVO, coverImageUrl: '' };
    booksRepo.findOneBy.mockResolvedValue(existing);
    booksRepo.remove.mockResolvedValue(existing);
    const result = await service.remove('b1');
    expect(result).toBe(true);
    expect(booksRepo.remove).toHaveBeenCalledWith(existing);
  });

  it('remove returns false when not found', async () => {
    booksRepo.findOneBy.mockResolvedValue(null);
    const result = await service.remove('missing');
    expect(result).toBe(false);
  });
});
