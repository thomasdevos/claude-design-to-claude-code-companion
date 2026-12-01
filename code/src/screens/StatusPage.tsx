import { services as sampleServices, type Service } from '../data/desk'
import { Card, StatusPill } from '../design-system'

type Props = { services?: Service[]; failed?: boolean }

export function StatusPage({ services = sampleServices, failed = false }: Props) {
  const affected = services.filter(service => service.state !== 'operational')

  return (
    <main>
      <h1>Service status</h1>
      {failed ? (
        <p role="alert">Service status could not be loaded.</p>
      ) : services.length === 0 ? (
        <p>No services are listed.</p>
      ) : (
        <>
          <p className="summary">
            {affected.length === 0 ? 'All services operational' :
              `Affected services: ${affected.length} of ${services.length}`}
          </p>
          <Card>
            <ul className="rows" aria-label="Services">
              {services.map(service => (
                <li key={service.id} className="row">
                  <div>
                    <h2>{service.name}</h2>
                    <p>{service.note}</p>
                  </div>
                  <StatusPill state={service.state} />
                </li>
              ))}
            </ul>
          </Card>
        </>
      )}
    </main>
  )
}
