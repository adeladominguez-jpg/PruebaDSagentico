import { IconCalendarEvent, IconCalendarOff } from '@tabler/icons-react'
import { useEffect, useRef, useState } from 'react'
import { Button, Card, Dialog, Toast } from '@/components'

// Pantalla de citas de Faro: la persona ve sus próximas citas y puede cancelar
// cada una, después de confirmarlo. Las citas son de ejemplo: al recargar la
// página, vuelven a salir todas.

type Appointment = {
  id: string
  specialty: string
  professional: string
  date: string
  time: string
}

const exampleAppointments: Appointment[] = [
  {
    id: 'ejemplo-1',
    specialty: 'Medicina general',
    professional: 'la doctora Ruiz',
    date: '12 de enero',
    time: '10:30',
  },
  {
    id: 'ejemplo-2',
    specialty: 'Dermatología',
    professional: 'el doctor Vidal',
    date: '21 de enero',
    time: '16:00',
  },
  {
    id: 'ejemplo-3',
    specialty: 'Fisioterapia',
    professional: 'la fisioterapeuta Lara Soto',
    date: '3 de febrero',
    time: '9:15',
  },
]

export default function Appointments() {
  const [appointments, setAppointments] = useState(exampleAppointments)
  // La cita que se está a punto de cancelar. Mientras hay una, el diálogo está abierto.
  const [selected, setSelected] = useState<Appointment | null>(null)
  const [notice, setNotice] = useState<string | null>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const nextFocus = useRef<number | null>(null)

  // Al cancelar una cita, su botón desaparece. El foco pasa al de la cita que
  // ocupa su lugar, para que quien usa el teclado no vuelva al principio.
  useEffect(() => {
    if (nextFocus.current === null) return
    const buttons = listRef.current?.querySelectorAll('button')
    buttons?.[Math.min(nextFocus.current, buttons.length - 1)]?.focus()
    nextFocus.current = null
  }, [appointments])

  function askToCancel(appointment: Appointment) {
    setNotice(null)
    setSelected(appointment)
  }

  function cancelSelected() {
    if (!selected) return
    nextFocus.current = appointments.findIndex(({ id }) => id === selected.id)
    setAppointments(appointments.filter(({ id }) => id !== selected.id))
    setNotice(`Cita de ${selected.specialty} cancelada`)
    setSelected(null)
  }

  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-space-lg p-space-lg">
      <h1>Mis citas</h1>

      <div ref={listRef} className="flex flex-col gap-space-lg">
        {appointments.map((appointment) => (
          <Card
            key={appointment.id}
            titleLevel={2}
            iconStart={IconCalendarEvent}
            title={appointment.specialty}
            description={`${appointment.date} a las ${appointment.time}, con ${appointment.professional}`}
            footer={
              <Button
                variant="error"
                // Hay un botón igual en cada cita: el lector de pantalla dice de cuál es.
                aria-label={`Cancelar cita de ${appointment.specialty}`}
                onClick={() => askToCancel(appointment)}
              >
                Cancelar cita
              </Button>
            }
          />
        ))}
        {appointments.length === 0 && (
          <Card
            titleLevel={2}
            iconStart={IconCalendarOff}
            title="No tienes citas"
            description="Cuando tengas una, la verás aquí."
          />
        )}
      </div>

      <Dialog
        open={selected !== null}
        onClose={() => setSelected(null)}
        title="¿Cancelar la cita?"
        description={
          selected
            ? `Perderás tu cita de ${selected.specialty} del ${selected.date} a las ${selected.time}, con ${selected.professional}. Si cambias de idea, tendrás que pedir otra.`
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

      <Toast open={notice !== null} onClose={() => setNotice(null)}>
        {notice ?? ''}
      </Toast>
    </main>
  )
}
