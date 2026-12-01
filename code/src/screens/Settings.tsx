import { tickets } from '../data/desk'
import { Card, CheckboxField } from '../design-system'

export function Settings({ includeSubject, onChange }: {
  includeSubject: boolean
  onChange: (checked: boolean) => void
}) {
  const example = tickets[0]
  return (
    <main>
      <h1>Settings</h1>
      <Card>
        <section className="setting">
          <h2>Notification preview</h2>
          <CheckboxField label="Include ticket subject" checked={includeSubject} onChange={onChange} />
          <p>Preview only. Reloading resets this choice.</p>
          <p><strong>Example</strong> {example.id}{includeSubject && ` · ${example.subject}`}</p>
        </section>
      </Card>
    </main>
  )
}
