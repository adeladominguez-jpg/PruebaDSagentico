import { IconCalendarEvent } from '@tabler/icons-react'
import { useState } from 'react'
import { Badge, Button, Card, Dialog, Toast } from '@/components'

// Pantalla de citas de Faro: la persona ve sus próximas citas y puede cancelar
// una, después de confirmarlo. Las citas son de ejemplo: todavía no hay datos
// reales, así que al recargar la página vuelven a salir todas.

type Appointment = {
  id: string
  title: string
  date: string
  professional: string
  isCancelled: boolean
}

const exampleAppointments: Appointment[] = [
  {
    id: 'ejemplo-1',
    title: 'Medicina general',
    date: '12 de enero a las 10:30',
    professional: 'la doctora Ruiz',
    isCancelled: false,
  },
  {
    id: 'ejemplo-2',
    title: 'Análisis de sangre',
    date: '19 de enero a las 8:15',
    professional: 'el equipo de enfermería',
    isCancelled: false,
  },
]

export default function Appointments() {
  const [appointments, setAppointments] = useState(exampleAppointments)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [isToastOpen, setIsToastOpen] = useState(false)

  const selected = appointments.find(({ id }) => id === selectedId)

  function askToCancel(id: string) {
    setIsToastOpen(false)
    setSelectedId(id)
  }

  function cancelSelected() {
    setAppointments((prev) =>
      prev.map((appointment) =>
        appointment.id === selectedId ? { ...appointment, isCancelled: true } : appointment,
      ),
    )
    setSelectedId(null)
    setIsToastOpen(true)
  }

  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-space-xl p-space-lg">
      <h1>Mis citas</h1>

      {appointments.map(({ id, title, date, professional, isCancelled }) => (
        <Card
          key={id}
          title={title}
          titleLevel={2}
          description={`${date}, con ${professional}`}
          iconStart={IconCalendarEvent}
          footer={
            isCancelled ? undefined : (
              <Button variant="error" onClick={() => askToCancel(id)}>
                Cancelar cita
              </Button>
            )
          }
        >
          {isCancelled ? <Badge>Cancelada</Badge> : undefined}
        </Card>
      ))}

      <Dialog
        open={selected !== undefined}
        onClose={() => setSelectedId(null)}
        title="¿Cancelar la cita?"
        description={
          selected &&
          `Perderás tu cita de ${selected.title} del ${selected.date}, con ${selected.professional}. Si cambias de idea, tendrás que pedir otra.`
        }
        footer={
          <>
            {/* «Conservar cita» y no «Cancelar», que aquí se confundiría con cancelar la cita. */}
            <Button variant="secondary" onClick={() => setSelectedId(null)}>
              Conservar cita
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
