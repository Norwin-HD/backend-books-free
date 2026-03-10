import { Test, TestingModule } from '@nestjs/testing';
import { BooksController } from './books.controller';
import { BooksService } from '../services/books.service';
import { StateBooks } from '../enum/stateBooks';
import { Author } from 'src/author/identities/author.identity';

describe('BooksController', () => {
  let controller: BooksController;
  let service: {
    findAll: jest.Mock;
    findOne: jest.Mock;
    create: jest.Mock;
    update: jest.Mock;
    remove: jest.Mock;
  };

  beforeEach(async () => {
    service = {
      findAll: jest.fn(),
      findOne: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
      remove: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [BooksController],
      providers: [{ provide: BooksService, useValue: service }],
    }).compile();

    controller = module.get<BooksController>(BooksController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('getAll should return list from service', async () => {
    const list = [
      {
        id: '1',
        title: 'A',
        author: {} as Author,
        genres: [],
        publishedDate: '2024-01-01',
        isActive: StateBooks.DISPONIBLE,
        coverImageUrl: '',
      },
    ];
    service.findAll.mockResolvedValue(list);
    const result = await controller.getAll();
    expect(result).toBe(list);
    expect(service.findAll).toHaveBeenCalledTimes(1);
  });

  it('getOne should return item by id', async () => {
    const item = { id: '1' };
    service.findOne.mockResolvedValue(item);
    const result = await controller.getOne('1');
    expect(result).toBe(item);
    expect(service.findOne).toHaveBeenCalledWith('1');
  });

  it('create should forward to service', async () => {
    const dto = {
      title: 'New',
      authorName: 'John',
      genres: [],
      publishedDate: '2025-01-01',
    } as any;
    const created = { id: 'b1', ...dto };
    service.create.mockResolvedValue(created);
    const result = await controller.create(dto);
    expect(result).toBe(created);
    expect(service.create).toHaveBeenCalledWith(dto);
  });

  it('update should forward to service', async () => {
    const updateData = { title: 'Updated' };
    const updated = { id: 'b1', title: 'Updated' };
    service.update.mockResolvedValue(updated);
    const result = await controller.update('b1', updateData);
    expect(result).toBe(updated);
    expect(service.update).toHaveBeenCalledWith('b1', updateData);
  });

  it('delete should forward to service', async () => {
    service.remove.mockResolvedValue(true);
    const result = await controller.delete('b1');
    expect(result).toBe(true);
    expect(service.remove).toHaveBeenCalledWith('b1');
  });
});
