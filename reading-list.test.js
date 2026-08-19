import test from "node:test";
import assert from "node:assert/strict";
import { filterBooks, toggleBook } from "./reading-list.js";

const books = [
  { id: 1, title: "One", read: false },
  { id: 2, title: "Two", read: true },
];

test("filters books by reading state", () => {
  assert.deepEqual(filterBooks(books, "read").map((book) => book.id), [2]);
  assert.deepEqual(filterBooks(books, "unread").map((book) => book.id), [1]);
  assert.equal(filterBooks(books, "all").length, 2);
});

test("toggles a book without mutating the collection", () => {
  const result = toggleBook(books, 1);
  assert.equal(result[0].read, true);
  assert.equal(books[0].read, false);
});
