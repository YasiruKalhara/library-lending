import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage.tsx'
import { getBooks } from './services/bookService.ts'
import type { Book } from './types/book.ts'

// Temporary: proves the service layer works. Replaced by the list page in step 3.
function BookCount() {
  const [books, setBooks] = useState<Book[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  function loadBooks() {
    getBooks()
      .then(setBooks)
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : 'Something went wrong.')
      })
      .finally(() => setIsLoading(false))
  }

  useEffect(loadBooks, [])

  function handleRetry() {
    setError(null)
    setIsLoading(true)
    loadBooks()
  }

  if (isLoading) return <p role="status">Loading books...</p>
  if (error) {
    return (
      <div role="alert">
        <p>{error}</p>
        <button type="button" onClick={handleRetry}>
          Try again
        </button>
      </div>
    )
  }
  if (books.length === 0) return <p>There are no books yet.</p>
  return <p>{books.length} books loaded.</p>
}

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
      </Routes>
      <BookCount />
    </>
  )
}

export default App
