import { IconCalendarEvent } from '@tabler/icons-react'
import { useEffect, useRef, useState } from 'react'
import { Button, Card, Dialog, Toast } from '@/components'

// Pantalla de citas de Faro: la persona ve sus próximas citas y puede cancelar
// cada una. Las citas son de ejemplo: al recargar la página, vuelven.

type Appointment = {
  id: string
  specialty: string
  date: string
  doctor: string
}

const exampleAppointments: Appointment[] = [
  {
    id: 'ejemplo-1',
    specialty: 'Medicina general',
    date: '12 de enero a las 10:30',
    doctor: 'la doctora Ruiz',
  },
  {
    id: 'ejemplo-2',
    specialty: 'Dermatología',
    date: '3 de febrero a las 16:00',
    doctor: 'el doctor Vidal',
  },
]

export default function Appointments() {
  const [appointments, setAppointments] = useState(exampleAppointments)
  // Cita por la que pregunta el diálogo. Sin ella, el diálogo está cerrado.
  const [toCancel, setToCancel] = useState<Appointment | null>(null)
  // Última cita cancelada, mientras se ve su aviso.
  const [cancelled, setCancelled] = useState<Appointment | null>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)

  // Al cancelar, el botón que abrió el diálogo desaparece con su cita. El foco
  // va al título, para que quien usa el teclado no pierda su sitio.
  useEffect(() => {
    if (cancelled) headingRef.current?.focus()
  }, [cancelled])

  function askToCancel(appointment: Appointment) {
    setCancelled(null)
    setToCancel(appointment)
  }

  function confirmCancel() {
    if (!toCancel) return
    setAppointments((prev) => prev.filter(({ id }) => id !== toCancel.id))
    setCancelled(toCancel)
    setToCancel(null)
  }

  function closeToast() {
    setCancelled(null)
    headingRef.current?.focus()
  }

  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-space-lg p-space-md">
      <h1 ref={headingRef} tabIndex={-1}>
        Mis citas
      </h1>

      {appointments.length === 0 ? (
        <Card
          titleLevel={2}
          iconStart={IconCalendarEvent}
          title="No tienes citas"
          description="Cuando tengas una, la verás aquí."
        />
      ) : (
        <ul className="flex flex-col gap-space-md">
          {appointments.map((appointment) => (
            <li key={appointment.id}>
              <Card
                titleLevel={2}
                iconStart={IconCalendarEvent}
                title={appointment.specialty}
                description={`${appointment.date}, con ${appointment.doctor}`}
                footer={
                  <Button
                    variant="error"
                    // Hay un botón igual en cada cita: el nombre dice de cuál es.
                    aria-label={`Cancelar cita de ${appointment.specialty}`}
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
        open={toCancel !== null}
        onClose={() => setToCancel(null)}
        title="¿Cancelar la cita?"
        description={
          toCancel
            ? `Perderás tu cita de ${toCancel.specialty} del ${toCancel.date}, con ${toCancel.doctor}. No se puede recuperar: tendrías que pedir otra.`
            : undefined
        }
        footer={
          <>
            {/* No dice «Cancelar», para no confundirlo con cancelar la cita. */}
            <Button variant="secondary" onClick={() => setToCancel(null)}>
              Mantener cita
            </Button>
            <Button variant="error" onClick={confirmCancel}>
              Cancelar cita
            </Button>
          </>
        }
      />

      <Toast open={cancelled !== null} onClose={closeToast}>
        Cita cancelada
      </Toast>
    </main>
  )
}
