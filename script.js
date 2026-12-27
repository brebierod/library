const myLibrary = [];

function Book(title, author, pages, read) {
    // the constructor...
    this.title = title,
        this.author = author,
        this.pages = pages,
        this.read = read
}

let book1 = new Book("Atomic Habits", "James Clear", 201, true);
let book2 = new Book("Lord of the Rings: Fellowship of the Ring", "J.R.R. Tolkien", 423, false);

myLibrary.push(book1, book2);


function createCard(i) {
    let cardDiv = document.createElement('div');
    let cardRemoveBtn = document.createElement('div');
    let cardTitle = document.createElement('h1');
    cardTitle.textContent = myLibrary[i].title;
    let cardAuthor = document.createElement('p');
    cardAuthor.textContent = myLibrary[i].author;
    let cardPages = document.createElement('span');
    cardPages.textContent = myLibrary[i].pages;
    cardDiv.appendChild(cardRemoveBtn);
    cardRemoveBtn.classList.add("removeBtn");
    cardRemoveBtn.textContent = "X";
    cardDiv.appendChild(cardTitle);
    cardDiv.appendChild(cardAuthor);
    cardDiv.appendChild(cardPages);
    document.getElementById('cards').appendChild(cardDiv);
    cardDiv.classList.add("card");
}

function addBookToLibrary() {
    // take params, create a book then store it in the array
    let title = document.getElementById("title").value;
    let author = document.getElementById("author").value;
    let pages = document.getElementById("pages").value;
    let read = document.getElementById("read").checked;
    let newBook = new Book(title, author, pages, read);
    myLibrary.push(newBook);
    addCards();
}

let bookForm = document.getElementById("book-form");
bookForm.addEventListener("submit", function () {
    event.preventDefault();
    addBookToLibrary();
});

function addCards() {
    document.getElementById('cards').innerHTML = "";
    for (let i = 0; i < myLibrary.length; i++) {
        createCard(i);
    }
}