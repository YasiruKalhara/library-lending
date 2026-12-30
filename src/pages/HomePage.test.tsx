import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import HomePage from './HomePage.tsx'

test('shows the library heading', () => {
  render(<HomePage />)

  const heading = screen.getByRole('heading', { name: 'Library Book Lending' })

  expect(heading).toBeInTheDocument()
})
