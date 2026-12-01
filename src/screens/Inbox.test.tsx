import { fireEvent, render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import { Inbox } from './Inbox'

it('filters tickets and restores the full queue', () => {
  render(<Inbox />)
  const unassigned = screen.getByRole('button', { name: 'Unassigned' })
  fireEvent.click(unassigned)
  expect(unassigned.getAttribute('aria-pressed')).toBe('true')
  expect(screen.getByRole('status').textContent).toBe('1 ticket')
  expect(screen.getByText('AD-104')).toBeTruthy()
  expect(screen.queryByText('AD-103')).toBeNull()
  fireEvent.click(screen.getByRole('button', { name: 'All' }))
  expect(screen.getByRole('status').textContent).toBe('3 tickets')
  expect(screen.getByText('AD-103')).toBeTruthy()
})

it('explains an empty queue', () => {
  render(<Inbox tickets={[]} />)
  expect(screen.getByText('No tickets in the inbox.')).toBeTruthy()
})

it('explains an empty filter and keeps All available', () => {
  render(<Inbox tickets={[{ id: 'AD-103', subject: 'Mailbox access', owner: 'Alex' }]} />)
  fireEvent.click(screen.getByRole('button', { name: 'Unassigned' }))
  expect(screen.getByText('No unassigned tickets.')).toBeTruthy()
  fireEvent.click(screen.getByRole('button', { name: 'All' }))
  expect(screen.getByText('Mailbox access')).toBeTruthy()
})

it('reports an unreadable queue', () => {
  render(<Inbox failed />)
  expect(screen.getByRole('alert').textContent).toBe('Tickets could not be loaded.')
  expect(screen.queryByRole('group')).toBeNull()
})
