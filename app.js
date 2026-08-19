import { filterBooks, seedBooks, toggleBook } from "./reading-list.js";

const STORAGE_KEY = "jules-demo-books";
let books = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null") ?? seedBooks;
let activeFilter = "all";

const list = document.querySelector("#book-list");
const count = document.querySelector("#all-count");

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
}

function render() {
  count.textContent = String(books.length);
  list.innerHTML = filterBooks(books, activeFilter).map((book, index) => `
    <article class="book-card ${book.read ? "is-read" : ""}">
      <span class="number">${String(index + 1).padStart(2, "0")}</span>
      <div class="book-copy">
        <h2>${book.title}</h2>
        <p>${book.author}</p>
      </div>
      <button class="status" data-book-id="${book.id}" aria-label="Toggle ${book.title}">
        ${book.read ? "Finished" : "To read"}
      </button>
    </article>
  `).join("");
}

document.querySelector(".toolbar").addEventListener("click", (event) => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  activeFilter = button.dataset.filter;
  document.querySelectorAll(".filter").forEach((item) => item.classList.toggle("is-active", item === button));
  render();
});

list.addEventListener("click", (event) => {
  const button = event.target.closest("[data-book-id]");
  if (!button) return;
  books = toggleBook(books, Number(button.dataset.bookId));
  save();
  render();
});

render();
