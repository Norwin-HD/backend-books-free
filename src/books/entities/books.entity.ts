import { Author } from 'src/author/identities/author.identity';
import { Genre } from 'src/genre/entities/genre.entity';
import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
  JoinTable,
  ManyToMany,
  BaseEntity,
} from 'typeorm';

import { StateBooks } from '../enum/stateBooks';

@Entity('books')
export class Books extends BaseEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 255, nullable: false })
  title: string;

  @ManyToOne(() => Author, (author) => author.books, { nullable: false })
  @JoinColumn({ name: 'author_id' })
  author: Author;

  @Column({ type: 'text', nullable: true })
  description?: string;

  @ManyToMany(() => Genre, (genre) => genre.books, {
    cascade: true,
    eager: true,
  })
  @JoinTable({
    name: 'book_genres',
    joinColumn: { name: 'book_id', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'genre_id', referencedColumnName: 'id' },
  })
  genres: Genre[];

  @Column({ type: 'date' })
  publishedDate: string;

  @Column({ default: StateBooks.INACTIVO })
  isActive: StateBooks;

  @Column({ type: 'text', nullable: true })
  coverImageUrl: string;
}
