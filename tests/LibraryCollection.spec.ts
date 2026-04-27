import { describe, it, expect, beforeEach } from 'vitest';
import { LibraryCollection } from '../src/LibraryCollection';

describe('LibraryCollection', () => {
  let library: LibraryCollection;

  beforeEach(() => {
    library = new LibraryCollection();
  });

  // Begin your solution
  it("should return id when adding a new book", () => {
    expect(library.addBook('The Queen of Spades', 'Pushkin')).toBe('1')
  })

  it("should return Error when adding an existing book", () => {
    library.addBook('The Queen of Spades', 'Pushkin');
    expect(library.addBook('The Queen of Spades', 'Pushkin')).toBeInstanceOf(Error);
  })

  it("should remove a book by id", () => {
    library.addBook('The Queen of Spades', 'Pushkin');
    library.addBook('We', 'Zamyatin');
    library.removeBook('1');
    expect(library.getBookInfo('1')).toBeNull();
    expect(library.getBookInfo('2')).toEqual({
      title: 'We',
      author: 'Zamyatin',
    });
    expect(library.getBooksCount()).toBe(1);
  })

  it("should return book info by id", () => {
    library.addBook('The Queen of Spades', 'Pushkin');
    expect(library.getBookInfo('1')).toEqual({
      title: 'The Queen of Spades',
      author: 'Pushkin',
    })
  })

  it("should return null if a book with the given id does not exist", () => {
    expect(library.getBookInfo('1')).toBeNull();
  })

  it("should return an empty array", () => {
    expect(library.getAllBooks()).toEqual([]);
  });

  it("should return an array with one book", () => {
    library.addBook('The Queen of Spades', 'Pushkin');
    expect(library.getAllBooks()).toEqual([{
      id: '1',
      title: 'The Queen of Spades',
      author: 'Pushkin',
    }])
  })

  it("should return an array with all added books", () => {
    library.addBook('The Queen of Spades', 'Pushkin');
    library.addBook('We', 'Zamyatin');
    expect(library.getAllBooks()).toEqual([{
      id: '1',
      title: 'The Queen of Spades',
      author: 'Pushkin',
    },
      {
      id: '2',
      title: 'We',
      author: 'Zamyatin',
    }]);
  })

  it("should return 0 when the library is empty", () => {
    expect(library.getBooksCount()).toBe(0);
  })

  it("should return 1 when one book is added", () =>{
    library.addBook('The Queen of Spades', 'Pushkin');
    expect(library.getBooksCount()).toBe(1);
  })

  it("should return the number of added books", () => {
    library.addBook('The Queen of Spades', 'Pushkin');
    library.addBook('We', 'Zamyatin');
    expect(library.getBooksCount()).toBe(2);
    library.addBook('Borodino', 'Lermontov');
    expect(library.getBooksCount()).toBe(3);
  })

  it("should return a new unique id after removing a book", () => {
    library.addBook('The Queen of Spades', 'Pushkin');
    library.addBook('We', 'Zamyatin');
    library.removeBook('1');
    library.addBook('Borodino', 'Lermontov');
    expect(library.getBookInfo("3")).toEqual({
      title: 'Borodino',
      author: 'Lermontov',
    })
  })
  // End your solution
});
