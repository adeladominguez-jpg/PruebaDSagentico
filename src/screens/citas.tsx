import { IconCalendarEvent } from '@tabler/icons-react'
import { useEffect, useRef, useState } from 'react'
import { Button, Card, Dialog, Toast } from '@/components'

// Pantalla de citas de Faro: la persona ve sus próximas citas y puede cancelar
// una. Las citas son de ejemplo y no se guardan: al recargar, vuelven a salir.

type Appointment = {
  id: string
  title: string
  date: string
  time: string
  doctor: string
}

const exampleAppointments: Appointment[] = [
  { id: 'general', title: 'Medicina general', date: '12 de enero', time: '10:30', doctor: 'la doctora Ruiz' },
  { id: 'dentista', title: 'Dentista', date: '21 de enero', time: '17:00', doctor: 'el doctor Vidal' },
  { id: 'vista', title: 'Revisión de la vista', date: '3 de febrero', time: '09:15', doctor: 'la doctora Soler' },
]

export default function Appointments() {
  const [appointments, setAppointments] = useState(exampleAppointments)
  const [selected, setSelected] = useState<Appointment | null>(null)
  const [toastOpen, setToastOpen] = useState(false)
  const listRef = useRef<HTMLUListElement>(null)
  const nextFocusIndex = useRef<number | null>(null)

  // Al cancelar una cita, su botón desaparece. El foco pasa al de la cita que
  // ocupa su lugar, para que quien usa el teclado no vuelva al principio.
  useEffect(() => {
    if (nextFocusIndex.current === null) return
    const index = Math.min(nextFocusIndex.current, appointments.length - 1)
    nextFocusIndex.current = null
    listRef.current?.children[index]?.querySelector('button')?.focus()
  }, [appointments])

  function askToCancel(appointment: Appointment) {
    setToastOpen(false)
    setSelected(appointment)
  }

  function cancelSelected() {
    if (!selected) return
    nextFocusIndex.current = appointments.indexOf(selected)
    setAppointments(appointments.filter((appointment) => appointment.id !== selected.id))
    setSelected(null)
    setToastOpen(true)
  }

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-space-xl p-space-lg">
      <h1>Citas</h1>

      {appointments.length === 0 ? (
        <p>No tienes próximas citas.</p>
      ) : (
        <ul ref={listRef} className="flex flex-col gap-space-lg">
          {appointments.map((appointment) => (
            <li key={appointment.id}>
              <Card
                titleLevel={2}
                iconStart={IconCalendarEvent}
                title={appointment.title}
                description={`${appointment.date} a las ${appointment.time}, con ${appointment.doctor}`}
                footer={
                  <Button
                    variant="error"
                    // Hay un botón igual por cita: el nombre dice cuál cancela.
                    aria-label={`Cancelar cita: ${appointment.title}`}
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
            ? `Perderás la cita con ${selected.doctor} del ${selected.date} a las ${selected.time}. Si cambias de idea, tendrás que pedir otra.`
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

      <Toast open={toastOpen} variant="success" onClose={() => setToastOpen(false)}>
        Cita cancelada
      </Toast>
    </main>
  )
}
