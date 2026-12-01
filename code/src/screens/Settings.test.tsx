import { fireEvent, render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import { App } from '../App'
import { tickets } from '../data/desk'

it('updates the preview and remembers the choice across navigation', async () => {
  window.location.hash = '#settings'
  render(<App />)
  const checkbox = screen.getByRole<HTMLInputElement>('checkbox', { name: 'Include ticket subject' })
  expect(checkbox.checked).toBe(false)
  expect(screen.queryByText(tickets[0].subject, { exact: false })).toBeNull()
  fireEvent.click(checkbox)
  expect(screen.getByText(tickets[0].subject, { exact: false })).toBeTruthy()
  fireEvent.click(screen.getByRole('link', { name: 'Inbox' }))
  await screen.findByRole('heading', { name: 'Inbox' })
  fireEvent.click(screen.getByRole('link', { name: 'Settings' }))
  await screen.findByRole('heading', { name: 'Settings' })
  const returned = screen.getByRole<HTMLInputElement>('checkbox')
  expect(returned.checked).toBe(true)
  fireEvent.click(returned)
  expect(screen.queryByText(tickets[0].subject, { exact: false })).toBeNull()
})
