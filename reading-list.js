export const seedBooks = [
  { id: 1, title: "Tomorrow, and Tomorrow, and Tomorrow", author: "Gabrielle Zevin", read: false },
  { id: 2, title: "The Creative Act", author: "Rick Rubin", read: true },
  { id: 3, title: "Project Hail Mary", author: "Andy Weir", read: false },
];

export function filterBooks(books, filter) {
  if (filter === "read") return books.filter((book) => book.read);
  if (filter === "unread") return books.filter((book) => !book.read);
  return books;
}

export function toggleBook(books, id) {
  return books.map((book) => book.id === id ? { ...book, read: !book.read } : book);
}
