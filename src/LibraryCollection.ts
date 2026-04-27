type BookInfo = { id: string; title: string; author: string };


export class LibraryCollection {
  libraryBooks: BookInfo[] = [];
  nextId: number = 1;

  addBook(title: string, author: string): string | Error {
    if (this.libraryBooks.some((book) => book.title === title && book.author === author)){
      return new Error(`Book ${title} and ${author} already exists`);
    }
    const newBook = {
      id: this.nextId.toString(),
      title,
      author,
    }
    this.libraryBooks.push(newBook);
    this.nextId += 1;
    return newBook.id;
  }
  removeBook(id: string): void {
    this.libraryBooks = this.libraryBooks.filter((book) => book.id !== id);
  }

  getBookInfo(id: string): { title: string, author: string } | null {
    const foundBook = this.libraryBooks.find((book) => book.id === id);
    if (!foundBook) return null;
    return {
      title: foundBook.title,
      author: foundBook.author
    }
  }

  getAllBooks(): Array<{ id: string, title: string, author: string }> {
    return this.libraryBooks;
  }

  getBooksCount(): number {
    return this.libraryBooks.length;
  }

}
