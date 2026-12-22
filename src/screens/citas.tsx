import { IconCalendarEvent } from '@tabler/icons-react'
import { useEffect, useRef, useState } from 'react'
import { Badge, Button, Card, Dialog, Toast } from '@/components'

// Pantalla de citas de Faro: la persona ve sus próximas citas y puede cancelar
// una, después de confirmarlo. Las citas son de ejemplo: todavía no hay datos
// de verdad conectados, y al recargar la página vuelven a salir todas.

type Appointment = {
  id: string
  title: string
  date: string
  professional: string
  place: string
}

const exampleAppointments: Appointment[] = [
  {
    id: 'medicina-general',
    title: 'Medicina general',
    date: '12 de enero a las 10:30',
    professional: 'la doctora Ruiz',
    place: 'Centro de salud Norte, consulta 4',
  },
  {
    id: 'analisis-de-sangre',
    title: 'Análisis de sangre',
    date: '19 de enero a las 8:15',
    professional: 'el equipo de enfermería',
    place: 'Centro de salud Norte, sala de extracciones',
  },
  {
    id: 'dermatologia',
    title: 'Dermatología',
    date: '3 de febrero a las 17:00',
    professional: 'el doctor Vega',
    place: 'Hospital Central, planta 2',
  },
]

export default function Appointments() {
  const [cancelledIds, setCancelledIds] = useState<string[]>([])
  // La cita por la que pregunta el diálogo.
  const [selected, setSelected] = useState<Appointment | null>(null)
  const [isToastOpen, setIsToastOpen] = useState(false)
  const headingRef = useRef<HTMLHeadingElement>(null)

  // Al cancelar una cita, desaparece el botón que abrió el diálogo, y el foco
  // se perdería. Se lleva al título de la pantalla.
  useEffect(() => {
    if (cancelledIds.length > 0) headingRef.current?.focus()
  }, [cancelledIds])

  function askToCancel(appointment: Appointment) {
    setIsToastOpen(false)
    setSelected(appointment)
  }

  function cancelSelected() {
    if (!selected) return
    setCancelledIds((prev) => [...prev, selected.id])
    setSelected(null)
    setIsToastOpen(true)
  }

  return (
    // El hueco de abajo (pb-24) deja sitio al aviso, para que no tape la última cita.
    <main className="mx-auto flex max-w-3xl flex-col gap-space-xl p-space-lg pb-24">
      <h1
        ref={headingRef}
        tabIndex={-1}
        className="text-heading text-text-neutral focus-visible:ring-width-focus focus-visible:ring-border-focus focus-visible:outline-width-focus focus-visible:outline-offset-2 focus-visible:outline-border-focus-inverted"
      >
        Mis citas
      </h1>

      {exampleAppointments.map((appointment) => {
        const isCancelled = cancelledIds.includes(appointment.id)
        return (
          <Card
            key={appointment.id}
            title={appointment.title}
            titleLevel={2}
            description={`${appointment.date}, con ${appointment.professional}`}
            iconStart={IconCalendarEvent}
            footer={
              isCancelled ? undefined : (
                <Button variant="error" onClick={() => askToCancel(appointment)}>
                  Cancelar cita
                </Button>
              )
            }
          >
            <div className="flex flex-col items-start gap-space-sm">
              <p className="text-body">{appointment.place}</p>
              {isCancelled && <Badge>Cancelada</Badge>}
            </div>
          </Card>
        )
      })}

      <Dialog
        open={selected !== null}
        onClose={() => setSelected(null)}
        title="¿Cancelar la cita?"
        description={
          selected
            ? `${selected.title}, ${selected.date}, con ${selected.professional}. Si la cancelas, no podrás recuperarla: tendrás que pedir otra.`
            : undefined
        }
        footer={
          <>
            <Button variant="secondary" onClick={() => setSelected(null)}>
              Mantener cita
            </Button>
            <Button variant="error" onClick={cancelSelected}>
              Cancelar cita
            </Button>
          </>
        }
      />

      <Toast open={isToastOpen} onClose={() => setIsToastOpen(false)}>
        Cita cancelada
      </Toast>
    </main>
  )
}
