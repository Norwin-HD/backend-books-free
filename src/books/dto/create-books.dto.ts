import {
  IsString,
  IsArray,
  IsDateString,
  IsEnum,
  IsNotEmpty,
  IsUrl,
  IsOptional,
} from 'class-validator';
import { StateBooks } from '../enum/stateBooks';

export class CreateBookDto {
  @IsString()
  @IsNotEmpty({ message: 'Titulo no puede estar vacio' })
  title: string;

  @IsArray()
  @IsString({ each: true, message: 'Cada genero debe ser una cadena de texto' })
  genres: string[];

  @IsDateString()
  publishedDate: string;

  @IsString()
  @IsNotEmpty({ message: 'El nombre del autor es obligatorio' })
  authorName: string;
  @IsString()
  @IsOptional()
  description?: string;

  @IsEnum(StateBooks)
  isActive?: StateBooks;

  @IsUrl()
  @IsOptional()
  coverImageUrl?: string;
}
