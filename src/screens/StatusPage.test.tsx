import { render, screen, within } from '@testing-library/react'
import { expect, it } from 'vitest'
import { StatusPage } from './StatusPage'

it('identifies the affected service by name and state', () => {
  render(<StatusPage />)
  expect(screen.getByText('Affected services: 1 of 3')).toBeTruthy()
  const row = screen.getByRole('heading', { name: 'Remote access' }).closest('li')!
  expect(within(row).getByText('Degraded')).toBeTruthy()
})

it('distinguishes an empty service list from normal operation', () => {
  render(<StatusPage services={[]} />)
  expect(screen.getByText('No services are listed.')).toBeTruthy()
  expect(screen.queryByText('All services operational')).toBeNull()
})

it('hides the summary when the read fails', () => {
  render(<StatusPage failed />)
  expect(screen.getByRole('alert').textContent).toBe('Service status could not be loaded.')
  expect(screen.queryByRole('list')).toBeNull()
})

it('counts an outage as affected', () => {
  render(<StatusPage services={[{ id: 'mail', name: 'Email', state: 'outage', note: 'Unavailable.' }]} />)
  expect(screen.getByText('Outage')).toBeTruthy()
  expect(screen.getByText('Affected services: 1 of 1')).toBeTruthy()
})

it('reports normal operation for a healthy service', () => {
  render(<StatusPage services={[{ id: 'mail', name: 'Email', state: 'operational', note: 'Available.' }]} />)
  expect(screen.getByText('All services operational')).toBeTruthy()
})
