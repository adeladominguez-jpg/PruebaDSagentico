import { IconCalendarEvent, IconCalendarOff } from '@tabler/icons-react'
import { useEffect, useRef, useState } from 'react'
import { Button, Card, Dialog, PageTitle, Toast } from '@/components'

// Pantalla de citas: la persona ve sus próximas citas y puede cancelarlas. Las
// citas son de ejemplo: al recargar la página vuelven a salir.

type Appointment = {
  id: string
  title: string
  day: string
  time: string
  professional: string
  place: string
}

const exampleAppointments: Appointment[] = [
  {
    id: 'ejemplo-1',
    title: 'Revisión de medicina general',
    day: '12 de enero',
    time: '10:30',
    professional: 'la doctora Ruiz',
    place: 'Centro de salud Norte, consulta 4',
  },
  {
    id: 'ejemplo-2',
    title: 'Análisis de sangre',
    day: '21 de enero',
    time: '8:15',
    professional: 'el equipo de enfermería',
    place: 'Centro de salud Norte, sala de extracciones',
  },
  {
    id: 'ejemplo-3',
    title: 'Fisioterapia',
    day: '3 de febrero',
    time: '17:00',
    professional: 'el fisioterapeuta Martín',
    place: 'Hospital del Río, planta 1',
  },
]

export default function Appointments() {
  const [appointments, setAppointments] = useState(exampleAppointments)
  const [toCancel, setToCancel] = useState<Appointment | null>(null)
  const [isToastOpen, setIsToastOpen] = useState(false)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const previousCount = useRef(appointments.length)

  // Al cancelar una cita desaparece el botón que abrió el diálogo, y el foco se
  // perdería. Se lleva al título de la lista, para seguir desde ahí.
  useEffect(() => {
    if (appointments.length < previousCount.current) headingRef.current?.focus()
    previousCount.current = appointments.length
  }, [appointments])

  function askToCancel(appointment: Appointment) {
    setIsToastOpen(false)
    setToCancel(appointment)
  }

  function cancelAppointment() {
    if (!toCancel) return
    setAppointments((prev) => prev.filter(({ id }) => id !== toCancel.id))
    setToCancel(null)
    setIsToastOpen(true)
  }

  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-space-xl px-space-lg pt-space-2xl pb-space-5xl">
      <PageTitle>Citas</PageTitle>

      <section className="flex flex-col gap-space-lg">
        <h2 ref={headingRef} tabIndex={-1}>
          Próximas
        </h2>
        {appointments.length === 0 && (
          <Card
            iconStart={IconCalendarOff}
            title="No tienes citas próximas"
            description="Cuando tengas una, aparecerá aquí."
          />
        )}
        {appointments.map((appointment) => (
          <Card
            key={appointment.id}
            iconStart={IconCalendarEvent}
            title={appointment.title}
            description={`${appointment.day} a las ${appointment.time}, con ${appointment.professional}`}
            footer={
              // Hay un botón igual en cada tarjeta: el aria-label dice de qué
              // cita es a quien usa un lector de pantalla.
              <Button
                variant="error"
                aria-label={`Cancelar cita: ${appointment.title}, ${appointment.day}`}
                onClick={() => askToCancel(appointment)}
              >
                Cancelar cita
              </Button>
            }
          >
            <p>{appointment.place}</p>
          </Card>
        ))}
      </section>

      <Dialog
        open={toCancel !== null}
        onClose={() => setToCancel(null)}
        title="¿Cancelar la cita?"
        description={
          toCancel
            ? `${toCancel.title}, el ${toCancel.day} a las ${toCancel.time}. Perderás la hora y no podrás recuperarla.`
            : undefined
        }
        footer={
          <>
            <Button variant="secondary" onClick={() => setToCancel(null)}>
              Mantener cita
            </Button>
            <Button variant="error" onClick={cancelAppointment}>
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
