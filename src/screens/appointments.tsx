import { IconCalendarEvent, IconCalendarOff } from '@tabler/icons-react'
import { useState } from 'react'
import { Button, Card, Dialog, Toast } from '@/components'

type Appointment = {
  id: string
  title: string
  /** Día y hora, como se leen en la tarjeta: «12 de enero a las 10:30». */
  date: string
  /** Con quién es, con su artículo: «la doctora Ruiz». */
  professional: string
}

// Citas de ejemplo: la app todavía no tiene datos de verdad.
const exampleAppointments: Appointment[] = [
  { id: 'checkup', title: 'Revisión general', date: '12 de enero a las 10:30', professional: 'la doctora Ruiz' },
  { id: 'blood-test', title: 'Análisis de sangre', date: '20 de enero a las 8:15', professional: 'el enfermero Soto' },
  { id: 'physio', title: 'Fisioterapia', date: '3 de febrero a las 17:00', professional: 'la fisioterapeuta Vega' },
]

export default function Appointments() {
  const [appointments, setAppointments] = useState(exampleAppointments)
  // La cita que se está a punto de cancelar. Si hay una, el diálogo está abierto.
  const [selected, setSelected] = useState<Appointment | null>(null)
  const [isToastOpen, setIsToastOpen] = useState(false)

  function askToCancel(appointment: Appointment) {
    setIsToastOpen(false)
    setSelected(appointment)
  }

  function cancelSelected() {
    setAppointments((prev) => prev.filter((appointment) => appointment.id !== selected?.id))
    setSelected(null)
    setIsToastOpen(true)
  }

  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-space-lg px-space-md pt-space-xl pb-space-4xl">
      <h1 className="text-heading text-text-neutral">Mis citas</h1>

      {appointments.length === 0 && (
        <Card
          iconStart={IconCalendarOff}
          title="No tienes citas"
          titleLevel={2}
          description="Cuando pidas una, la verás aquí."
        />
      )}

      {appointments.map((appointment) => (
        <Card
          key={appointment.id}
          iconStart={IconCalendarEvent}
          title={appointment.title}
          titleLevel={2}
          description={`${appointment.date}, con ${appointment.professional}`}
          footer={
            <Button
              variant="error"
              // Todos los botones dicen lo mismo: el nombre añade de qué cita es.
              aria-label={`Cancelar cita: ${appointment.title}`}
              onClick={() => askToCancel(appointment)}
            >
              Cancelar cita
            </Button>
          }
        />
      ))}

      <Dialog
        open={selected !== null}
        onClose={() => setSelected(null)}
        title="¿Cancelar la cita?"
        description={
          selected
            ? `Perderás tu hora del ${selected.date} con ${selected.professional}. Si cambias de idea, tendrás que pedir otra.`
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

      <Toast open={isToastOpen} variant="success" onClose={() => setIsToastOpen(false)}>
        Cita cancelada
      </Toast>
    </main>
  )
}
