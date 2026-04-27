"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LibraryCollection = void 0;
class LibraryCollection {
    libraryBooks = [];
    addBook(title, author) {
        const newBook = {
            id: (this.libraryBooks.length + 1).toString(),
            title,
            author,
        };
        this.libraryBooks.push(newBook);
    }
}
exports.LibraryCollection = LibraryCollection;
