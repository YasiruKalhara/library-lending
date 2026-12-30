import type { Book, BookInput } from '../types/book.ts'

// BASE_URL is the `base` from vite.config.ts, so this also works on GitHub Pages
const BOOKS_URL = `${import.meta.env.BASE_URL}data/books.json`
const DELAY_MS = 400

// In-memory copy of the books. null means "not loaded yet".
// Changes live only here, so refreshing the page loses them.
let books: Book[] | null = null

function delay(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, DELAY_MS))
}

async function loadBooks(): Promise<Book[]> {
  if (books !== null) {
    return books
  }

  try {
    const response = await fetch(BOOKS_URL)
    // fetch only rejects on network failure, so a 404 must be checked here
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`)
    }
    const data: Book[] = await response.json()
    // If two loads overlap, keep the first copy so no changes are overwritten
    books ??= data
    return books
  } catch (error) {
    // `books` is still null here, so calling again will retry the fetch
    throw new Error('Could not load the books. Please try again.', { cause: error })
  }
}

function findBook(list: Book[], id: string): Book {
  const book = list.find((item) => item.id === id)
  if (!book) {
    throw new Error('Sorry, that book could not be found.')
  }
  return book
}

export async function getBooks(): Promise<Book[]> {
  await delay()
  const list = await loadBooks()
  // Return a new array so callers cannot sort or change our copy
  return [...list]
}

export async function getBookById(id: string): Promise<Book> {
  await delay()
  const list = await loadBooks()
  return findBook(list, id)
}

export async function createBook(input: BookInput): Promise<Book> {
  await delay()
  const list = await loadBooks()
  const newBook: Book = { ...input, id: crypto.randomUUID() }
  books = [...list, newBook]
  return newBook
}

export async function updateBook(id: string, input: BookInput): Promise<Book> {
  await delay()
  const list = await loadBooks()
  findBook(list, id) // throws if the id does not exist
  const updatedBook: Book = { ...input, id }
  books = list.map((book) => (book.id === id ? updatedBook : book))
  return updatedBook
}

export async function deleteBook(id: string): Promise<void> {
  await delay()
  const list = await loadBooks()
  findBook(list, id) // throws if the id does not exist
  books = list.filter((book) => book.id !== id)
}
