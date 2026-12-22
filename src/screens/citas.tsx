import { IconCalendarEvent } from '@tabler/icons-react'
import { useEffect, useRef, useState } from 'react'
import { Button, Card, Dialog, Toast } from '@/components'

// Pantalla de citas de Faro: la persona ve sus próximas citas y puede cancelar
// una. Las citas son de ejemplo: al recargar la página, vuelven a salir.

type Appointment = {
  id: string
  title: string
  /** Cuándo es y con quién, en una frase: es la descripción de la tarjeta. */
  details: string
  place: string
}

const exampleAppointments: Appointment[] = [
  {
    id: 'medicina-general',
    title: 'Medicina general',
    details: '12 de enero a las 10:30, con la doctora Ruiz',
    place: 'Centro de salud Norte, consulta 4',
  },
  {
    id: 'analisis-de-sangre',
    title: 'Análisis de sangre',
    details: '19 de enero a las 8:15, en ayunas',
    place: 'Centro de salud Norte, sala de extracciones',
  },
  {
    id: 'dermatologia',
    title: 'Dermatología',
    details: '3 de febrero a las 17:00, con el doctor Vidal',
    place: 'Hospital del Mar, planta 2',
  },
]

export default function Appointments() {
  const [appointments, setAppointments] = useState(exampleAppointments)
  // La cita elegida se conserva al cerrar el diálogo, para que su texto no
  // cambie mientras se cierra.
  const [selected, setSelected] = useState<Appointment | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [toastOpen, setToastOpen] = useState(false)
  const firstButtonRef = useRef<HTMLButtonElement>(null)

  // Al cancelar una cita desaparece su tarjeta, y con ella el botón al que
  // volvería el foco. Se lleva al de la primera cita que queda, para no perder
  // el sitio con el teclado.
  useEffect(() => {
    if (appointments.length < exampleAppointments.length) firstButtonRef.current?.focus()
  }, [appointments])

  function askToCancel(appointment: Appointment) {
    setSelected(appointment)
    setToastOpen(false)
    setDialogOpen(true)
  }

  function cancelAppointment() {
    setAppointments((current) => current.filter(({ id }) => id !== selected?.id))
    setDialogOpen(false)
    setToastOpen(true)
  }

  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-space-xl px-space-lg py-space-2xl">
      <h1 className="text-heading">Mis citas</h1>

      {appointments.length === 0 && <p>No tienes ninguna cita pendiente.</p>}

      {appointments.map((appointment, index) => (
        <Card
          key={appointment.id}
          iconStart={IconCalendarEvent}
          title={appointment.title}
          titleLevel={2}
          description={appointment.details}
          footer={
            <Button
              ref={index === 0 ? firstButtonRef : undefined}
              variant="error"
              onClick={() => askToCancel(appointment)}
            >
              Cancelar cita
            </Button>
          }
        >
          <p>{appointment.place}</p>
        </Card>
      ))}

      <Dialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        title="¿Cancelar la cita?"
        description={
          selected
            ? `${selected.title}: ${selected.details}. Perderás la hora y, si la necesitas, tendrás que pedir otra.`
            : undefined
        }
        footer={
          <>
            <Button variant="secondary" onClick={() => setDialogOpen(false)}>
              Mantener cita
            </Button>
            <Button variant="error" onClick={cancelAppointment}>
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
