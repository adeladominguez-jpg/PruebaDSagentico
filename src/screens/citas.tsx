import { IconCalendarEvent } from '@tabler/icons-react'
import { useEffect, useRef, useState } from 'react'
import { Button, Card, Dialog, Toast } from '@/components'

// Pantalla de citas de Faro: la persona ve sus próximas citas y puede cancelar
// una, después de confirmarlo. Las citas son de ejemplo: al recargar la página
// vuelven a salir todas.

type Appointment = {
  id: string
  title: string
  date: string
  doctor: string
  place: string
}

const exampleAppointments: Appointment[] = [
  {
    id: 'medicina-general',
    title: 'Medicina general',
    date: '12 de enero a las 10:30',
    doctor: 'la doctora Ruiz',
    place: 'Centro de salud Norte, consulta 4',
  },
  {
    id: 'dermatologia',
    title: 'Dermatología',
    date: '3 de febrero a las 17:15',
    doctor: 'el doctor Vidal',
    place: 'Hospital Central, planta 2',
  },
]

export default function Appointments() {
  const [appointments, setAppointments] = useState<Appointment[]>(exampleAppointments)
  // La cita que se está a punto de cancelar. Mientras hay una, el diálogo está abierto.
  const [selected, setSelected] = useState<Appointment | null>(null)
  const [toastOpen, setToastOpen] = useState(false)
  const titleRef = useRef<HTMLHeadingElement>(null)

  // Al cancelar una cita desaparece su botón, que es donde volvería el foco. Se
  // lleva al título, para que quien usa el teclado no pierda su sitio.
  useEffect(() => {
    if (appointments.length < exampleAppointments.length) titleRef.current?.focus()
  }, [appointments])

  function askToCancel(appointment: Appointment) {
    setToastOpen(false)
    setSelected(appointment)
  }

  function cancelSelected() {
    setAppointments((prev) => prev.filter((appointment) => appointment.id !== selected?.id))
    setSelected(null)
    setToastOpen(true)
  }

  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-space-lg px-space-md py-space-xl">
      <h1
        ref={titleRef}
        tabIndex={-1}
        className="self-start rounded-radius-sm text-heading text-text-neutral outline-border-focus-inverted focus-visible:ring-width-focus focus-visible:ring-border-focus focus-visible:outline-width-focus focus-visible:outline-offset-2"
      >
        Mis citas
      </h1>

      {appointments.length === 0 && (
        <p className="text-body text-text-neutral-subtle">No tienes ninguna cita pendiente.</p>
      )}

      {appointments.map((appointment) => (
        <Card
          key={appointment.id}
          titleLevel={2}
          iconStart={IconCalendarEvent}
          title={appointment.title}
          description={`${appointment.date}, con ${appointment.doctor}`}
          footer={
            <Button
              variant="error"
              // Hay un botón igual en cada cita: el nombre dice cuál cancela.
              aria-label={`Cancelar cita de ${appointment.title}`}
              onClick={() => askToCancel(appointment)}
            >
              Cancelar cita
            </Button>
          }
        >
          <p className="text-body">{appointment.place}</p>
        </Card>
      ))}

      <Dialog
        open={selected !== null}
        onClose={() => setSelected(null)}
        title="¿Cancelar la cita?"
        description={
          selected
            ? `Perderás la cita de ${selected.title} del ${selected.date}, con ${selected.doctor}. Si cambias de idea, tendrás que pedir otra.`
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

      <Toast variant="success" open={toastOpen} onClose={() => setToastOpen(false)}>
        Cita cancelada
      </Toast>
    </main>
  )
}
