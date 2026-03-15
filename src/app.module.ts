/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { BooksModule } from './books/books.module';
import { AuthorModule } from './author/author.module';
import { GenreModule } from './genre/genre.module';
import { Genre } from './genre/entities/genre.entity';
import { Author } from './author/identities/author.identity';
import { Books } from './books/entities/books.entity';
import { StateBooks } from './books/enum/stateBooks';
import { Components, componentLoader } from './admin';

import 'dotenv/config';

const DEFAULT_ADMIN = {
  email: process.env.EMAIL!,
  password: process.env.PASSWORD!,
};

const authenticate = async (email: string, password: string) => {
  if (email === DEFAULT_ADMIN.email && password === DEFAULT_ADMIN.password) {
    return Promise.resolve(DEFAULT_ADMIN);
  }
  return null;
};

@Module({
  imports: [
    // Mantenemos tu import dinámico, pero modificamos el interior:
    import('@adminjs/nestjs').then(({ AdminModule }) =>
      AdminModule.createAdminAsync({
        useFactory: async () => {
          const AdminJS = await import('adminjs');
          // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
          const AdminJSTypeORM: any = await import('@adminjs/typeorm');

          AdminJS.default.registerAdapter({
            // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
            Resource: AdminJSTypeORM.Resource,
            Database: AdminJSTypeORM.Database,
          });

          return {
            adminJsOptions: {
              rootPath: '/admin',
              resources: [Books, Author, Genre],
              componentLoader,
              dashboard: {
                component: Components.Dashboard,
                handler: async () => {
                  const [
                    totalBooks,
                    availableBooks,
                    totalAuthors,
                    totalGenres,
                    popularGenres,
                    recentBooks,
                  ] = await Promise.all([
                    Books.count(),
                    Books.countBy({ isActive: StateBooks.DISPONIBLE }),
                    Author.count(),
                    Genre.count(),
                    Genre.createQueryBuilder('genre')
                      .leftJoin('genre.books', 'book')
                      .select('genre.name', 'name')
                      .addSelect('COUNT(book.id)', 'booksCount')
                      .groupBy('genre.id')
                      .addGroupBy('genre.name')
                      .orderBy('COUNT(book.id)', 'DESC')
                      .limit(4)
                      .getRawMany<{ name: string; booksCount: string }>(),
                    Books.find({
                      relations: { author: true, genres: true },
                      order: { publishedDate: 'DESC' },
                      take: 4,
                    }),
                  ]);

                  const availabilityRate = totalBooks
                    ? Number(((availableBooks / totalBooks) * 100).toFixed(1))
                    : 0;

                  return {
                    metrics: {
                      totalBooks,
                      availableBooks,
                      totalAuthors,
                      totalGenres,
                      availabilityRate,
                    },
                    popularGenres: popularGenres.map((genre) => ({
                      name: genre.name,
                      booksCount: Number(genre.booksCount),
                    })),
                    recentBooks: recentBooks.map((book) => ({
                      id: book.id,
                      title: book.title,
                      publishedDate: book.publishedDate,
                      status: book.isActive,
                      author: book.author?.name ?? 'Sin autor asignado',
                      genres: book.genres?.map((genre) => genre.name) ?? [],
                    })),
                    generatedAt: new Date().toISOString(),
                  };
                },
              },
            },
            auth: {
              authenticate,
              cookieName: 'adminjs',
              cookiePassword: 'secret',
            },
            sessionOptions: {
              resave: true,
              saveUninitialized: true,
              secret: 'secret',
            },
          };
        },
      }),
    ),

    // eslint-disable-next-line @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.HOST_DB!,
      port: 5432,
      username: process.env.USERNAME_BD!,
      password: process.env.PASSWORD_BD!,
      database: process.env.NAME_BD!,
      entities: [Books, Author, Genre],
      synchronize: true,
      autoLoadEntities: true,
    }),
    BooksModule,
    AuthorModule,
    GenreModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
