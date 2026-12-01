import { useState } from 'react'
import { tickets as sampleTickets, type Ticket } from '../data/desk'
import { Badge, Button, Card } from '../design-system'

type Props = { tickets?: Ticket[]; failed?: boolean }
type Filter = 'All' | 'Unassigned'

export function Inbox({ tickets = sampleTickets, failed = false }: Props) {
  const [filter, setFilter] = useState<Filter>('All')
  const visible = tickets.filter(ticket => filter === 'All' || ticket.owner === null)

  return (
    <main>
      <h1>Inbox</h1>
      {failed ? (
        <p role="alert">Tickets could not be loaded.</p>
      ) : (
        <>
          <div className="filters" role="group" aria-label="Filter tickets">
            {(['All', 'Unassigned'] as const).map(option => (
              <Button key={option} aria-pressed={filter === option}
                onClick={() => setFilter(option)}>{option}</Button>
            ))}
          </div>
          <p role="status">{visible.length} {visible.length === 1 ? 'ticket' : 'tickets'}</p>
          {visible.length > 0 ? (
            <Card>
              <ul className="rows" aria-label="Tickets">
                {visible.map(ticket => (
                  <li key={ticket.id} className="row">
                    <div>
                      <span className="identifier">{ticket.id}</span>
                      <h2><a href={`#ticket/${ticket.id}`}>{ticket.subject}</a></h2>
                    </div>
                    <Badge>{ticket.owner ?? 'Unassigned'}</Badge>
                  </li>
                ))}
              </ul>
            </Card>
          ) : (
            <p>{tickets.length === 0 ? 'No tickets in the inbox.' : 'No unassigned tickets.'}</p>
          )}
        </>
      )}
    </main>
  )
}
