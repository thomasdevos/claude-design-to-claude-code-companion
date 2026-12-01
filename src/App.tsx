import { useEffect, useState } from 'react'
import { StatusPage } from './screens/StatusPage'
import { Inbox } from './screens/Inbox'
import { TicketDetail } from './screens/TicketDetail'
import { Settings } from './screens/Settings'
import { tickets } from './data/desk'

export function App() {
  const [includeSubject, setIncludeSubject] = useState(false)
  const [hash, setHash] = useState(window.location.hash)
  useEffect(() => {
    const changed = () => setHash(window.location.hash)
    window.addEventListener('hashchange', changed)
    return () => window.removeEventListener('hashchange', changed)
  }, [])
  const settings = hash === '#settings'
  const inbox = hash === '#inbox'
  const detail = hash === '#ticket' || hash.startsWith('#ticket/')
  const ticket = hash === '#ticket' ? tickets[0] : tickets.find(item => hash === `#ticket/${item.id}`)
  let screen = <StatusPage />
  if (settings) screen = <Settings includeSubject={includeSubject} onChange={setIncludeSubject} />
  if (inbox) screen = <Inbox />
  if (detail) screen = <TicketDetail key={ticket?.id} ticket={ticket} />

  return (
    <>
      <header>
        <strong>Ashworth Desk</strong>
        <nav aria-label="Screens">
          <a href="#status" aria-current={inbox || detail || settings ? undefined : 'page'}>Service status</a>
          <a href="#inbox" aria-current={inbox ? 'page' : undefined}>Inbox</a>
          <a href="#settings" aria-current={settings ? 'page' : undefined}>Settings</a>
        </nav>
      </header>
      {screen}
    </>
  )
}
