import { IconCalendarEvent } from '@tabler/icons-react'
import { useState } from 'react'
import { Button, Card, Dialog, Toast } from '@/components'

// Pantalla de citas de Faro: la persona ve sus próximas citas y puede cancelar
// una, después de confirmarlo. Las citas son de ejemplo: al recargar la página,
// vuelven a salir todas.

type Appointment = {
  id: string
  title: string
  date: string
  time: string
  professional: string
}

const exampleAppointments: Appointment[] = [
  {
    id: 'ejemplo-1',
    title: 'Medicina general',
    date: '12 de enero',
    time: '10:30',
    professional: 'la doctora Ruiz',
  },
  {
    id: 'ejemplo-2',
    title: 'Análisis de sangre',
    date: '19 de enero',
    time: '8:15',
    professional: 'el equipo de enfermería',
  },
  {
    id: 'ejemplo-3',
    title: 'Fisioterapia',
    date: '2 de febrero',
    time: '17:00',
    professional: 'el doctor Vega',
  },
]

export default function Appointments() {
  const [appointments, setAppointments] = useState<Appointment[]>(exampleAppointments)
  // La cita que se quiere cancelar. Mientras hay una, el diálogo está abierto.
  const [selected, setSelected] = useState<Appointment | null>(null)
  const [toastOpen, setToastOpen] = useState(false)

  function askToCancel(appointment: Appointment) {
    setToastOpen(false)
    setSelected(appointment)
  }

  function cancelSelected() {
    if (!selected) return
    setAppointments((prev) => prev.filter((appointment) => appointment.id !== selected.id))
    setSelected(null)
    setToastOpen(true)
  }

  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-space-xl p-space-lg">
      <h1 className="text-heading text-text-neutral">Mis citas</h1>

      {appointments.length === 0 ? (
        <p className="text-body text-text-neutral-subtle">No tienes ninguna cita pendiente.</p>
      ) : (
        <ul className="flex flex-col gap-space-lg">
          {appointments.map((appointment) => (
            <li key={appointment.id}>
              <Card
                iconStart={IconCalendarEvent}
                title={appointment.title}
                titleLevel={2}
                description={`${appointment.date} a las ${appointment.time}, con ${appointment.professional}`}
                footer={
                  // Hay un botón igual en cada tarjeta: aria-label añade de qué
                  // cita es, para quien los recorre con un lector de pantalla.
                  <Button
                    variant="error"
                    aria-label={`Cancelar cita: ${appointment.title}, ${appointment.date}`}
                    onClick={() => askToCancel(appointment)}
                  >
                    Cancelar cita
                  </Button>
                }
              />
            </li>
          ))}
        </ul>
      )}

      <Dialog
        open={selected !== null}
        onClose={() => setSelected(null)}
        title="¿Cancelar la cita?"
        description={
          selected
            ? `Perderás la cita de ${selected.title} del ${selected.date} a las ${selected.time}. Si cambias de idea, tendrás que pedir otra.`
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

      <Toast open={toastOpen} onClose={() => setToastOpen(false)}>
        Cita cancelada
      </Toast>
    </main>
  )
}
