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
    let title = document.getElementById("title").value;
    let author = document.getElementById("author").value;
    let pages = document.getElementById("pages").value;
    let genre = document.getElementById("genre").value;
    let read = document.getElementById("read").checked;
    let newBook = new Book(title, author, pages, genre, read);
    myLibrary.push(newBook);
    alert("Book added~!");
}

let bookForm = document.getElementById("book-form");
bookForm.addEventListener("submit", function () {
    event.preventDefault();
    addBookToLibrary();
});

function checkBooks() {
    for (let i = 0; i < myLibrary.length; i++) {
        alert(myLibrary[i]);
    }
}