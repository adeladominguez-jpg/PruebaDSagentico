import { IconCalendarEvent } from '@tabler/icons-react'
import { useEffect, useRef, useState } from 'react'
import { Button, Card, Dialog, Toast } from '@/components'

// Pantalla de citas de Faro: la persona ve sus próximas citas y puede cancelar
// cada una, después de confirmarlo. Las citas son de ejemplo: al recargar la
// página vuelven a salir.

type Appointment = {
  id: string
  title: string
  date: string
  time: string
  professional: string
  place: string
}

const exampleAppointments: Appointment[] = [
  {
    id: 'ejemplo-1',
    title: 'Medicina general',
    date: '12 de enero',
    time: '10:30',
    professional: 'la doctora Ruiz',
    place: 'Centro de salud Norte, consulta 4',
  },
  {
    id: 'ejemplo-2',
    title: 'Análisis de sangre',
    date: '19 de enero',
    time: '08:15',
    professional: 'el equipo de enfermería',
    place: 'Centro de salud Norte, sala de extracciones',
  },
  {
    id: 'ejemplo-3',
    title: 'Fisioterapia',
    date: '2 de febrero',
    time: '17:00',
    professional: 'el fisioterapeuta Martín',
    place: 'Clínica del Parque, planta 1',
  },
]

export default function Appointments() {
  const [appointments, setAppointments] = useState(exampleAppointments)
  // La cita que se está a punto de cancelar: mientras hay una, el diálogo está abierto.
  const [selected, setSelected] = useState<Appointment | null>(null)
  const [cancelled, setCancelled] = useState<Appointment | null>(null)
  const [toastOpen, setToastOpen] = useState(false)
  const headingRef = useRef<HTMLHeadingElement>(null)

  // Al cancelar una cita desaparece el botón que abrió el diálogo. El foco va
  // al título, para que quien usa el teclado o un lector de pantalla no se pierda.
  useEffect(() => {
    if (cancelled) headingRef.current?.focus()
  }, [cancelled])

  function askToCancel(appointment: Appointment) {
    setToastOpen(false)
    setSelected(appointment)
  }

  function cancelSelected() {
    if (!selected) return
    setAppointments((prev) => prev.filter(({ id }) => id !== selected.id))
    setCancelled(selected)
    setSelected(null)
    setToastOpen(true)
  }

  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-space-xl p-space-xl">
      <h1 ref={headingRef} tabIndex={-1} className="text-heading text-text-neutral">
        Mis citas
      </h1>

      {appointments.length === 0 && (
        <Card
          titleLevel={2}
          iconStart={IconCalendarEvent}
          title="Sin citas próximas"
          description="Cuando tengas una cita, la verás aquí."
        />
      )}

      {appointments.map((appointment) => (
        <Card
          key={appointment.id}
          titleLevel={2}
          iconStart={IconCalendarEvent}
          title={appointment.title}
          description={`${appointment.date} a las ${appointment.time}, con ${appointment.professional}`}
          footer={
            <Button
              variant="error"
              // Hay un botón por cita: el nombre dice cuál cancela cada uno.
              aria-label={`Cancelar cita: ${appointment.title}, ${appointment.date}`}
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
        {cancelled ? `Cita cancelada: ${cancelled.title}, ${cancelled.date}` : 'Cita cancelada'}
      </Toast>
    </main>
  )
}
