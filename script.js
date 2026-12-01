
// Engineering Books
let books = [
    {
        name: "Let Us C",
        author: "Yashavant Kanetkar",
        price: 350,
        category: "Programming",
        image: "https://covers.openlibrary.org/b/title/Let%20Us%20C-M.jpg"
    },
    {
        name: "Programming in ANSI C",
        author: "E. Balagurusamy",
        price: 450,
        category: "Programming",
        image: "https://covers.openlibrary.org/b/title/Programming%20in%20ANSI%20C-M.jpg"
    },
    {
        name: "C++ Programming",
        author: "Bjarne Stroustrup",
        price: 550,
        category: "Programming",
        image: "https://covers.openlibrary.org/b/title/The%20C%2B%2B%20Programming%20Language-M.jpg"
    },
    {
        name: "Data Structures",
        author: "Seymour Lipschutz",
        price: 400,
        category: "Computer Science",
        image: "https://covers.openlibrary.org/b/title/Data%20Structures-M.jpg"
    },
    {
        name: "Operating System Concepts",
        author: "Abraham Silberschatz",
        price: 650,
        category: "Computer Science",
        image: "https://covers.openlibrary.org/b/title/Operating%20System%20Concepts-M.jpg"
    },
    {
        name: "Computer Networks",
        author: "Andrew Tanenbaum",
        price: 600,
        category: "Computer Science",
        image: "https://covers.openlibrary.org/b/title/Computer%20Networks-M.jpg"
    },
    {
        name: "Database System Concepts",
        author: "Henry F. Korth",
        price: 550,
        category: "Computer Science",
        image: "https://covers.openlibrary.org/b/title/Database%20System%20Concepts-M.jpg"
    },
    {
        name: "Digital Design",
        author: "M. Morris Mano",
        price: 450,
        category: "Electronics",
        image: "https://covers.openlibrary.org/b/title/Digital%20Design-M.jpg"
    },
    {
        name: "Engineering Mathematics",
        author: "B. S. Grewal",
        price: 500,
        category: "Mathematics",
        image: "https://covers.openlibrary.org/b/title/Higher%20Engineering%20Mathematics-M.jpg"
    },
    {
        name: "Artificial Intelligence",
        author: "Stuart Russell",
        price: 700,
        category: "Computer Science",
        image: "https://covers.openlibrary.org/b/title/Artificial%20Intelligence%20A%20Modern%20Approach-M.jpg"
    },
    {
        name: "Python Programming",
        author: "Reema Thareja",
        price: 400,
        category: "Programming",
        image: "https://covers.openlibrary.org/b/title/Python%20Programming-M.jpg"
    },
    {
        name: "Introduction to Algorithms",
        author: "Thomas H. Cormen",
        price: 750,
        category: "Computer Science",
        image: "https://covers.openlibrary.org/b/title/Introduction%20to%20Algorithms-M.jpg"
    }
];

// Shopping Cart
let cart = [];

// Selected category
let selectedCategory = "All";

// Display Books
function displayBooks(bookList) {

    let container = document.getElementById("book-container");

    container.innerHTML = "";

    if (bookList.length === 0) {
        container.innerHTML = "<h3>No books found!</h3>";
        return;
    }

    bookList.forEach(function(book) {

        let index = books.indexOf(book);

        let card = document.createElement("div");
        card.className = "book";

        card.innerHTML = `
            <img src="${book.image}" alt="${book.name}">
            <h3>${book.name}</h3>
            <p>Author: ${book.author}</p>
            <p>Category: ${book.category}</p>
            <p class="price">₹${book.price}</p>
            <button onclick="addToCart(${index})">
                + Add to Cart
            </button>
        `;

        container.appendChild(card);

    });
}

// Search and Category Filter
function applyFilters() {

    let searchValue = document
        .getElementById("search")
        .value.toLowerCase();

    let filteredBooks = books.filter(function(book) {

        let matchesSearch =
            book.name.toLowerCase().includes(searchValue) ||
            book.author.toLowerCase().includes(searchValue);

        let matchesCategory =
            selectedCategory === "All" ||
            book.category === selectedCategory;

        return matchesSearch && matchesCategory;

    });

    displayBooks(filteredBooks);
}

// Search Books
document.getElementById("search")
    .addEventListener("input", applyFilters);

// Category Filter
function filterBooks(category) {

    selectedCategory = category;

    let buttons = document.querySelectorAll(".category-buttons button");

    buttons.forEach(function(button) {
        button.classList.remove("active");
    });

    event.target.classList.add("active");

    applyFilters();
}

// Add Book to Cart
function addToCart(index) {

    cart.push(books[index]);

    updateCart();

}

// Update Cart
function updateCart() {

    let cartItems = document.getElementById("cart-items");
    let total = document.getElementById("total");

    cartItems.innerHTML = "";

    let totalPrice = 0;

    if (cart.length === 0) {

        cartItems.innerHTML = "<li>Your cart is empty.</li>";

    }

    for (let i = 0; i < cart.length; i++) {

        let li = document.createElement("li");

        li.innerHTML = `
            ${cart[i].name} - ₹${cart[i].price}

            <button class="remove-btn"
            onclick="removeBook(${i})">
            Remove
            </button>
        `;

        cartItems.appendChild(li);

        totalPrice += cart[i].price;

    }

    total.innerText = totalPrice;

}

// Remove Book
function removeBook(index) {

    cart.splice(index, 1);

    updateCart();

}

// Clear Cart
function clearCart() {

    cart = [];

    updateCart();

}

// Initial Display
document.querySelector(".category-buttons button")
    .classList.add("active");

displayBooks(books);
updateCart();

