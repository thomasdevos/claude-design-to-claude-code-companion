import type { ButtonHTMLAttributes, ReactNode } from 'react'
import type { ServiceState } from '../data/desk'

export function Button(props: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type="button" className="button" {...props} />
}

export function CheckboxField({ label, checked, onChange }: {
  label: string
  checked: boolean
  onChange: (checked: boolean) => void
}) {
  return (
    <label className="checkbox-field">
      <input type="checkbox" checked={checked} onChange={event => onChange(event.target.checked)} />
      {label}
    </label>
  )
}

export function Card({ children }: { children: ReactNode }) {
  return <div className="card">{children}</div>
}

export function Badge({ children }: { children: ReactNode }) {
  return <span className="badge">{children}</span>
}

const labels: Record<ServiceState, string> = {
  operational: 'Operational',
  degraded: 'Degraded',
  outage: 'Outage',
}

export function StatusPill({ state }: { state: ServiceState }) {
  return <span className={`pill ${state}`}>{labels[state]}</span>
}
