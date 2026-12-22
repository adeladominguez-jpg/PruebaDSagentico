import { IconCalendarEvent } from '@tabler/icons-react'
import { useEffect, useRef, useState } from 'react'
import { Badge, Button, Card, Dialog, Toast } from '@/components'

// Pantalla de citas de Faro: las próximas citas, cada una con su botón para
// cancelarla. Los datos son de ejemplo: al recargar, vuelven a estar todas.

type Appointment = {
  id: string
  title: string
  date: string
  time: string
  doctor: string
  isCancelled: boolean
}

const exampleAppointments: Appointment[] = [
  {
    id: 'ejemplo-1',
    title: 'Medicina general',
    date: '12 de enero',
    time: '10:30',
    doctor: 'la doctora Ruiz',
    isCancelled: false,
  },
  {
    id: 'ejemplo-2',
    title: 'Análisis de sangre',
    date: '19 de enero',
    time: '08:15',
    doctor: 'el enfermero Soto',
    isCancelled: false,
  },
  {
    id: 'ejemplo-3',
    title: 'Dermatología',
    date: '3 de febrero',
    time: '17:00',
    doctor: 'el doctor Vidal',
    isCancelled: false,
  },
]

export default function Appointments() {
  const [appointments, setAppointments] = useState(exampleAppointments)
  // La cita que se está a punto de cancelar: mientras la hay, el diálogo está abierto.
  const [selected, setSelected] = useState<Appointment | null>(null)
  // La última cita cancelada: mientras la hay, se ve el aviso.
  const [lastCancelled, setLastCancelled] = useState<Appointment | null>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)

  // Al cancelar, el botón que tenía el foco desaparece. El foco pasa al título
  // para que quien usa el teclado o un lector de pantalla no se pierda.
  useEffect(() => {
    if (lastCancelled) headingRef.current?.focus()
  }, [lastCancelled])

  function askToCancel(appointment: Appointment) {
    setLastCancelled(null)
    setSelected(appointment)
  }

  function cancelSelected() {
    if (!selected) return
    setAppointments((prev) =>
      prev.map((a) => (a.id === selected.id ? { ...a, isCancelled: true } : a)),
    )
    setLastCancelled(selected)
    setSelected(null)
  }

  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-space-xl p-space-xl">
      <h1 ref={headingRef} tabIndex={-1}>
        Mis citas
      </h1>

      {appointments.map((appointment) => (
        <Card
          key={appointment.id}
          iconStart={IconCalendarEvent}
          title={appointment.title}
          titleLevel={2}
          description={`${appointment.date} a las ${appointment.time}, con ${appointment.doctor}`}
          footer={
            appointment.isCancelled ? undefined : (
              <Button
                variant="error"
                // El nombre dice qué cita es: hay un botón igual en cada tarjeta.
                aria-label={`Cancelar cita: ${appointment.title}, ${appointment.date}`}
                onClick={() => askToCancel(appointment)}
              >
                Cancelar cita
              </Button>
            )
          }
        >
          {appointment.isCancelled ? <Badge>Cancelada</Badge> : undefined}
        </Card>
      ))}

      <Dialog
        open={selected !== null}
        onClose={() => setSelected(null)}
        title="¿Cancelar la cita?"
        description={
          selected
            ? `Perderás tu cita de ${selected.title} del ${selected.date} a las ${selected.time}. Si cambias de idea, tendrás que pedir otra.`
            : undefined
        }
        footer={
          <>
            <Button variant="secondary" onClick={() => setSelected(null)}>
              Conservar cita
            </Button>
            <Button variant="error" onClick={cancelSelected}>
              Cancelar cita
            </Button>
          </>
        }
      />

      <Toast open={lastCancelled !== null} onClose={() => setLastCancelled(null)}>
        {lastCancelled ? `Cita de ${lastCancelled.title} cancelada` : ''}
      </Toast>
    </main>
  )
}
