export type ServiceState = 'operational' | 'degraded' | 'outage'

export type Service = {
  id: string
  name: string
  state: ServiceState
  note: string
}

export const services: Service[] = [
  { id: 'mail', name: 'Email', state: 'operational', note: 'Sending and receiving normally.' },
  { id: 'vpn', name: 'Remote access', state: 'degraded', note: 'Some connections take longer to establish.' },
  { id: 'storage', name: 'Shared storage', state: 'operational', note: 'Files are available.' },
]

export type Ticket = {
  id: string
  subject: string
  responseDueAt?: number
  body?: string
  serviceId?: string
  owner: string | null
}

// Give each demo load one clock origin. Opening a ticket never resets its deadline.
const sampleStart = Date.now()

export const tickets: Ticket[] = [
  {
    id: 'AD-104',
    responseDueAt: sampleStart + 18 * 60_000,
    subject: 'Remote access disconnects after sign-in',
    owner: null,
    serviceId: 'vpn',
    body: 'The connection drops when I try to open the shared drive from home.',
  },
  {
    id: 'AD-103',
    responseDueAt: sampleStart - 60_000,
    subject: 'Add a colleague to the support mailbox',
    owner: 'Alex',
    serviceId: 'mail',
    body: 'Our new colleague needs access to the support mailbox.',
  },
  {
    id: 'AD-102',
    subject: 'Restore a folder on the shared drive',
    owner: 'Sam',
    serviceId: 'storage',
    body: 'A folder is missing from the shared drive. Can the desk help recover it?',
  },
]

export const cannedReplies = [
  { id: 'time', label: 'Ask for the time', text: 'When did you last see the problem?' },
  { id: 'details', label: 'Request more detail', text: 'What were you trying to do when the problem occurred?' },
]
