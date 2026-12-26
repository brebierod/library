const myLibrary = [];

function Book(title, author, pages, genre, read) {
    // the constructor...
     this.title = title,
        this.author = author,
        this.pages = pages,
        this.genre = genre,
        this.read = read
}

function addBookToLibrary() {
    // take params, create a book then store it in the array
    let newBook = new Book(title, author, pages, genre, read);
    myLibrary.push(newBook);
}