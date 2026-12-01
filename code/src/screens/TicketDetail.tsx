import { useEffect, useRef, useState } from 'react'
import { cannedReplies, services, type Ticket } from '../data/desk'
import { Badge, Button, Card, StatusPill } from '../design-system'

function ResponseTarget({ dueAt }: { dueAt?: number }) {
  const [now, setNow] = useState(Date.now)
  const pending = dueAt !== undefined && Number.isFinite(dueAt) && dueAt > now
  useEffect(() => {
    if (!pending) return
    const timer = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(timer)
  }, [pending])

  let label = 'No response target supplied'
  if (dueAt !== undefined && Number.isFinite(dueAt)) {
    const minutes = Math.ceil((dueAt - now) / 60_000)
    label = minutes > 0 ? `${minutes} ${minutes === 1 ? 'minute' : 'minutes'} left` : 'Response overdue'
  }
  return (
    <div className="row">
      <h2>Response target</h2>
      <span>{label}</span>
    </div>
  )
}

export function TicketDetail({ ticket }: { ticket?: Ticket }) {
  const [draft, setDraft] = useState('')
  const field = useRef<HTMLTextAreaElement>(null)
  if (!ticket) {
    return (
      <main>
        <h1>Ticket not found</h1>
        <a href="#inbox">Back to inbox</a>
      </main>
    )
  }

  const service = services.find(item => item.id === ticket.serviceId)
  function appendReply(text: string) {
    setDraft(previous => previous ? `${previous}\n\n${text}` : text)
    field.current?.focus()
  }

  return (
    <main className="detail">
      <a href="#inbox">Back to inbox</a>
      <p className="identifier">{ticket.id}</p>
      <h1>{ticket.subject}</h1>
      <Card>
        <div className="row">
          <div>
            <h2>Request</h2>
            <p>{ticket.body || 'No description supplied.'}</p>
          </div>
          <Badge>{ticket.owner ?? 'Unassigned'}</Badge>
        </div>
        {service && (
          <div className="row">
            <h2>{service.name}</h2>
            <StatusPill state={service.state} />
          </div>
        )}
        <ResponseTarget dueAt={ticket.responseDueAt} />
      </Card>
      <section aria-labelledby="replies-heading">
        <h2 id="replies-heading">Canned replies</h2>
        <p>Choose text to add to your draft.</p>
        <div className="reply-choices">
          {cannedReplies.map(reply => (
            <Button key={reply.id} onClick={() => appendReply(reply.text)}>{reply.label}</Button>
          ))}
        </div>
        <label htmlFor="reply-draft">Reply draft</label>
        <textarea id="reply-draft" ref={field} rows={4} value={draft}
          onChange={event => setDraft(event.target.value)} />
        <p>Only on this ticket while it is open.</p>
      </section>
    </main>
  )
}
