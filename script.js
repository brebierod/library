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
    let title = docoment.getElementById("title").value;
    let author = document.getElementById("author").value;
    let pages = document.getElementById("pages").value;
    let genre = document.getElementById("genre").value;
    let read = document.getElementById("read").value;
    let para = new Book(title, author, pages, genre, read);
    myLibrary.push(para);
}