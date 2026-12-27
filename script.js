let myLibrary = [];

function Book(title, author, pages, read, id) {
    // the constructor...
    this.title = title,
        this.author = author,
        this.pages = pages,
        this.read = read
        //Generates random id to help arrange and delete array items/cards
        this.id = crypto.randomUUID();
}

//Example books for display purposes, deleted after code works
let book1 = new Book("Atomic Habits", "James Clear", 201, true);
let book2 = new Book("Lord of the Rings: Fellowship of the Ring", "J.R.R. Tolkien", 423, false);
myLibrary.push(book1, book2);
addCards();

function deleteCard() {
     event.target.parentNode.remove();
      myLibrary = myLibrary.filter(item => {return item.id != event.target.parentNode.getAttribute("data-index-number")});
    };

function createCard(i) {
    //Initializing DOM elements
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
    //Remove function added to X button
    cardRemoveBtn.addEventListener('click', event => {
    deleteCard();
    });
    //Create card in DOM
    cardDiv.appendChild(cardTitle);
    cardDiv.appendChild(cardAuthor);
    cardDiv.appendChild(cardPages);
    document.getElementById('cards').appendChild(cardDiv);
    //Add class to card for styling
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
        let dataId = myLibrary[i].id;
        let targetNode = document.getElementsByClassName("card")[i];
        targetNode.setAttribute("data-index-number", dataId);
    }
}

