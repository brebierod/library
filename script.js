const myLibrary = [];

function Book(title, author, pages, read) {
    // the constructor...
    this.title = title,
        this.author = author,
        this.pages = pages,
        this.read = read
}

function createCard() {
    let cardDiv = document.createElement('div');
    let cardTitle = document.createElement('h1');
    cardTitle.textContent = this.title;
    let cardAuthor = document.createElement('p');
    cardAuthor.textContent = this.author;
    let cardPages = document.createElement('span');
    cardPages.textContent = this.pages;
    cardDiv.appendChild(cardTitle);
    cardDiv.appendChild(cardAuthor);
    cardDiv.appendChild(cardPages);
    document.getElementById('cards').appendChild(cardDiv);
}

function addBookToLibrary() {
    // take params, create a book then store it in the array
    let title = document.getElementById("title").value;
    let author = document.getElementById("author").value;
    let pages = document.getElementById("pages").value;
    let read = document.getElementById("read").checked;
    let newBook = new Book(title, author, pages, read);
    myLibrary.push(newBook);
    createCard();
}

let bookForm = document.getElementById("book-form");
bookForm.addEventListener("submit", function () {
    event.preventDefault();
    addBookToLibrary();
});

function checkBooks() {
    for (let i = 0; i < myLibrary.length; i++) {
        createCard();
    }
}