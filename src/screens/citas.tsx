import { IconCalendarEvent } from '@tabler/icons-react'
import { useState } from 'react'
import { Button, Card, Dialog, PageTitle, Toast } from '@/components'

// Pantalla de citas: la persona ve sus próximas citas y puede cancelarlas. Las
// citas son de ejemplo y se guardan solo mientras la pantalla está abierta.

type Appointment = {
  id: string
  specialty: string
  date: string
  professional: string
  place: string
}

const exampleAppointments: Appointment[] = [
  {
    id: 'ejemplo-1',
    specialty: 'Medicina general',
    date: '12 de enero a las 10:30',
    professional: 'la doctora Ruiz',
    place: 'Centro de salud Norte, consulta 4',
  },
  {
    id: 'ejemplo-2',
    specialty: 'Análisis de sangre',
    date: '19 de enero a las 8:15',
    professional: 'el equipo de enfermería',
    place: 'Centro de salud Norte, sala de extracciones',
  },
  {
    id: 'ejemplo-3',
    specialty: 'Dermatología',
    date: '3 de febrero a las 16:00',
    professional: 'el doctor Vidal',
    place: 'Hospital del Mar, planta 2',
  },
]

export default function Appointments() {
  const [appointments, setAppointments] = useState(exampleAppointments)
  // La cita que se está a punto de cancelar. Si hay una, el diálogo está abierto.
  const [toCancel, setToCancel] = useState<Appointment | null>(null)
  const [isToastOpen, setIsToastOpen] = useState(false)

  function askToCancel(appointment: Appointment) {
    setIsToastOpen(false)
    setToCancel(appointment)
  }

  function cancelAppointment() {
    if (!toCancel) return
    setAppointments((prev) => prev.filter((a) => a.id !== toCancel.id))
    setToCancel(null)
    setIsToastOpen(true)
  }

  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-space-xl px-space-lg pt-space-2xl pb-space-5xl">
      <PageTitle>Citas</PageTitle>

      {appointments.length === 0 ? (
        <Card
          iconStart={IconCalendarEvent}
          title="No tienes citas"
          titleLevel={2}
          description="Cuando tengas una, la verás aquí."
        />
      ) : (
        <ul className="flex flex-col gap-space-lg">
          {appointments.map((appointment) => (
            <li key={appointment.id}>
              <Card
                iconStart={IconCalendarEvent}
                title={appointment.specialty}
                titleLevel={2}
                description={`${appointment.date}, con ${appointment.professional}`}
                footer={
                  <Button variant="error" onClick={() => askToCancel(appointment)}>
                    Cancelar cita
                  </Button>
                }
              >
                <p>{appointment.place}</p>
              </Card>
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
            ? `${toCancel.specialty}, ${toCancel.date}, con ${toCancel.professional}. Si la cancelas, no podrás recuperarla: tendrás que pedir otra.`
            : undefined
        }
        footer={
          <>
            {/* No dice «Cancelar», para que no se confunda con «Cancelar cita». */}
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
