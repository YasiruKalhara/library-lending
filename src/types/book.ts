export type BookStatus = 'available' | 'borrowed'

export interface Book {
  id: string
  title: string
  author: string
  isbn: string
  category: string
  /** Year the book was first published */
  publishedYear: number
  description: string
  status: BookStatus
  /** null when the book is available */
  borrowerName: string | null
  /** ISO date such as "2027-01-12", or null when the book is available */
  dueDate: string | null
}

/** What a form provides. The service creates the id. */
export type BookInput = Omit<Book, 'id'>
