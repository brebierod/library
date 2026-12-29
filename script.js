let myLibrary = [];

initializePage();

function initializePage() {
    if (localStorage.length == 0) {
        let example = new Book("Atomic Habits", "James Clear", "301", false);
        myLibrary.push(example);
        addCards();
    }
    else {
        checkStorage();
        let num = myLibrary.length;
        for (let i = 0; i < num; i++) {
            myLibrary[i].id = crypto.randomUUID();
            addCards();
        }
    }
}


function updateStorage() {
    localStorage.clear();
    for (let i = 0; i < myLibrary.length; i++) {
        let object$ = localStorage.setItem("object" + [i], JSON.stringify(myLibrary[i]))
    }
    console.log("Memory updated");
}

function checkStorage() {
    let num = localStorage.length;
    for (let i = 0; i < num; i++) {
        let object$ = localStorage.getItem("object" + [i]);
        let parObj = JSON.parse(object$)
        myLibrary.push(parObj);
    }
    console.log("Memory updated");
}

function Book(title, author, pages, read) {
    // the constructor...
    this.title = title,
        this.author = author,
        this.pages = pages,
        this.read = read
    //Generates random id to help arrange and delete array items/cards
    this.id = crypto.randomUUID();
    this.toggleRead = function () {
        if (this.read == true) { return this.read = false } else { return this.read = true };
    }
}

function deleteCard() {
    event.target.parentNode.remove();
    myLibrary = myLibrary.filter(item => { return item.id != event.target.parentNode.getAttribute("data-index-number") });
    updateStorage();
};

function createCard(i) {
    //Card with book information
    let cardDiv = document.createElement('div');
    let cardRemoveBtn = document.createElement('div');
    let cardTitle = document.createElement('h2');
    cardTitle.textContent = myLibrary[i].title;
    let cardAuthor = document.createElement('p');
    cardAuthor.textContent = myLibrary[i].author;
    let cardPages = document.createElement('span');
    cardPages.textContent = myLibrary[i].pages + " pages";
    let cardReadDiv = document.createElement('div');
    let cardRead = document.createElement('label');
    cardRead.classList.add("toggle-switch")
    //Checkbox/slider for read status
    let cardReadInput = document.createElement('input');
    cardReadInput.setAttribute("type", "checkbox");
    let slider = document.createElement('span');
    slider.classList.add("slider")
    let readStatus = document.createElement('p');
    cardRead.appendChild(readStatus);
    cardRead.appendChild(cardReadInput);
    cardRead.appendChild(slider);

    //Styles toggle button based on if this.read = true || false
    checkTrue();
    function checkTrue() {
        if (myLibrary[i].read == true) {
            slider.classList.add("true");
            slider.classList.remove("false");
            cardReadInput.setAttribute("checked", "checked");
            readStatus.textContent = "You've read this!";
        } else {
            slider.classList.add("false");
            slider.classList.remove("true");
            cardReadInput.removeAttribute("checked");
            readStatus.textContent = "Have you finished this?";
        }
    }

    //Checks for match between object id and target node, then toggles this.read
    cardReadInput.addEventListener('click', function () {
        let idCheck = event.target.parentNode.parentNode.getAttribute("data-index-number");
        for (let i = 0; i < myLibrary.length; i++) {
            if (myLibrary[i].id == idCheck && myLibrary[i].read == true) {
                myLibrary[i].read = false;
                checkTrue();
                break;
            }
            else if (myLibrary[i].id == idCheck && myLibrary[i].read == false) {
                myLibrary[i].read = true;
                checkTrue();
                break;
            }
            else {
                continue;
            }
        };
        updateStorage();
    });

    //Adding removeBtn to div
    cardDiv.appendChild(cardRemoveBtn);
    cardRemoveBtn.classList.add("remove-btn");
    cardRemoveBtn.textContent = "X";

    //Remove function added to X button
    cardRemoveBtn.addEventListener('click', event => {
        deleteCard();
    });

    //Add card in to #cards div
    cardDiv.appendChild(cardTitle);
    cardDiv.appendChild(cardAuthor);
    cardDiv.appendChild(cardPages);
    cardDiv.append(cardRead);
    document.getElementById('cards').appendChild(cardDiv);

    //Add class to card for styling
    cardDiv.classList.add("card");
}


function addBookToLibrary() {
    //Allows user input to create object with ob. constructor
    let title = document.getElementById("title").value;
    let author = document.getElementById("author").value;
    let pages = document.getElementById("pages").value;
    let read = document.getElementById("read").checked;
    let newBook = new Book(title, author, pages, read);
    myLibrary.push(newBook);
    addCards();
}

//Make form button function to create cards and hide modal
let bookForm = document.getElementById("book-form");
bookForm.addEventListener("submit", function () {
    event.preventDefault();
    addBookToLibrary();
    let modal = document.getElementById("modal");
    modal.classList.add("hidden");
});

//Allow user to close modal without adding book
let closeBtn = document.getElementById("close-btn");
closeBtn.addEventListener("click", function () {
    let modal = document.getElementById("modal");
    modal.classList.add("hidden");
})

//Add book button opens form and hidden modal
let openFormBtn = document.getElementById("open-form-btn");
openFormBtn.addEventListener("click", function () {
    let modal = document.getElementById("modal");
    modal.classList.remove("hidden");
})

//Create card and assign matching object attriubute to card
function addCards() {
    document.getElementById('cards').innerHTML = "";
    for (let i = 0; i < myLibrary.length; i++) {
        createCard(i);
        let dataId = myLibrary[i].id;
        let targetNode = document.getElementsByClassName("card")[i];
        targetNode.setAttribute("data-index-number", dataId);
    }
    updateStorage();
}

