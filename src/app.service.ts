import { Injectable } from '@nestjs/common';
import { Book, books } from './fakeDatabase';

@Injectable()
export class BookService {
  getAllBooks(): Book[] {
    return books;
  }

  findById(bookId: number): Book | undefined {
    return books.find((book) => book.id === bookId);
  }

  createBook(book: Partial<Book>): Book {
    const newID = books[books.length - 1].id + 1;

    const newBook: Book = {
      id: newID,
      title: book.title ?? '',
      author: book.author ?? '',
      publicationYear: book.publicationYear ?? 0,
    };
    books.push(newBook);
    return newBook;
  }

  updateBook(bookID: number, updateBookField: Partial<Book>): Book | undefined {
    const bookIndex = books.findIndex((book) => book.id === bookID);
    if (bookIndex === -1) return undefined;

    const updatedBook = { ...books[bookIndex], ...updateBookField };
    books[bookIndex] = updatedBook;

    return updatedBook;
  }

  deleteBook(bookID: number): Book[] {
    // books = books.filter((book) => book.id !== bookID);
    books.splice(bookID - 1, 1);
    return books;
  }
}
