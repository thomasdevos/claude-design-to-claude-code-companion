import { act, fireEvent, render, screen, within } from '@testing-library/react'
import { expect, it, vi } from 'vitest'
import { App } from '../App'
import { cannedReplies, tickets } from '../data/desk'
import { TicketDetail } from './TicketDetail'

it('labels the related service separately from ticket assignment', () => {
  render(<TicketDetail ticket={tickets[0]} />)
  const service = screen.getByRole('heading', { name: 'Remote access' }).parentElement!
  expect(within(service).getByText('Degraded')).toBeTruthy()
  expect(screen.getByText('Unassigned')).toBeTruthy()
})

it('appends both reply choices, keeps staff edits and returns focus to the draft', () => {
  render(<TicketDetail ticket={tickets[0]} />)
  const field = screen.getByRole<HTMLTextAreaElement>('textbox', { name: 'Reply draft' })
  fireEvent.click(screen.getByRole('button', { name: cannedReplies[0].label }))
  expect(field.value).toBe(cannedReplies[0].text)
  fireEvent.change(field, { target: { value: 'I checked your request.' } })
  const details = screen.getByRole('button', { name: cannedReplies[1].label })
  details.focus()
  fireEvent.click(details)
  expect(field.value).toBe(`I checked your request.\n\n${cannedReplies[1].text}`)
  expect(document.activeElement).toBe(field)
})

it('opens a subject from the inbox and keeps the draft local to its ticket', async () => {
  window.location.hash = '#inbox'
  render(<App />)
  fireEvent.click(screen.getByRole('link', { name: tickets[0].subject }))
  const field = await screen.findByRole<HTMLTextAreaElement>('textbox')
  fireEvent.change(field, { target: { value: 'For this ticket only' } })
  window.location.hash = '#ticket/AD-103'
  await screen.findByRole('heading', { name: tickets[1].subject })
  expect(screen.getByRole<HTMLTextAreaElement>('textbox').value).toBe('')
})

it('offers the inbox when a direct ticket address is unknown', () => {
  window.location.hash = '#ticket/missing'
  render(<App />)
  expect(screen.getByRole('heading', { name: 'Ticket not found' })).toBeTruthy()
  expect(screen.getByRole('link', { name: 'Back to inbox' }).getAttribute('href')).toBe('#inbox')
})

it('shows a known request without guessing its description or service state', () => {
  render(<TicketDetail ticket={{ id: 'AD-105', subject: 'Printer problem', owner: null }} />)
  expect(screen.getByText('No response target supplied')).toBeTruthy()
  expect(screen.getByText('No description supplied.')).toBeTruthy()
  expect(screen.queryByText('Operational')).toBeNull()
  expect(screen.getByRole('textbox', { name: 'Reply draft' })).toBeTruthy()
})

it('opens the first example ticket at the short ticket address', () => {
  window.location.hash = '#ticket'
  render(<App />)
  expect(screen.getByRole('heading', { name: tickets[0].subject })).toBeTruthy()
})

it('rounds the last partial minute up and expires without disturbing the draft', () => {
  vi.useFakeTimers()
  try {
    const dueAt = Date.now() + 61_000
    render(<TicketDetail ticket={{ ...tickets[0], responseDueAt: dueAt }} />)
    expect(screen.getByText('2 minutes left')).toBeTruthy()
    const draft = screen.getByRole<HTMLTextAreaElement>('textbox', { name: 'Reply draft' })
    fireEvent.change(draft, { target: { value: 'Checking now.' } })
    act(() => vi.advanceTimersByTime(1000))
    expect(screen.getByText('1 minute left')).toBeTruthy()
    act(() => vi.advanceTimersByTime(60_000))
    expect(screen.getByText('Response overdue')).toBeTruthy()
    expect(draft.value).toBe('Checking now.')
  } finally {
    vi.useRealTimers()
  }
})
