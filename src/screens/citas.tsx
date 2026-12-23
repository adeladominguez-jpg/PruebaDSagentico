import { IconCalendarEvent } from '@tabler/icons-react'
import { useState } from 'react'
import { Badge, Button, Card, Dialog, PageTitle, Toast } from '@/components'

// Pantalla de citas: la persona ve sus próximas citas y puede cancelarlas. Las
// citas son de ejemplo: al recargar la página, vuelven a estar como al principio.

type Appointment = {
  id: string
  specialty: string
  date: string
  time: string
  doctor: string
  place: string
  cancelled: boolean
}

const exampleAppointments: Appointment[] = [
  {
    id: 'cita-1',
    specialty: 'Medicina general',
    date: '12 de enero',
    time: '10:30',
    doctor: 'la doctora Ruiz',
    place: 'Centro de salud Norte, consulta 4',
    cancelled: false,
  },
  {
    id: 'cita-2',
    specialty: 'Dermatología',
    date: '21 de enero',
    time: '16:15',
    doctor: 'el doctor Vidal',
    place: 'Hospital Central, planta 2',
    cancelled: false,
  },
  {
    id: 'cita-3',
    specialty: 'Fisioterapia',
    date: '3 de febrero',
    time: '9:00',
    doctor: 'la doctora Soto',
    place: 'Centro de salud Norte, sala 1',
    cancelled: false,
  },
]

export default function Appointments() {
  const [appointments, setAppointments] = useState(exampleAppointments)
  // La cita que se está a punto de cancelar. Si hay una, el diálogo está abierto.
  const [selected, setSelected] = useState<Appointment | null>(null)
  const [toastOpen, setToastOpen] = useState(false)

  function askToCancel(appointment: Appointment) {
    setToastOpen(false)
    setSelected(appointment)
  }

  function cancelSelected() {
    if (!selected) return
    setAppointments((prev) =>
      prev.map((item) => (item.id === selected.id ? { ...item, cancelled: true } : item)),
    )
    setSelected(null)
    setToastOpen(true)
  }

  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-space-xl px-space-lg pt-space-2xl pb-space-5xl">
      <PageTitle>Citas</PageTitle>

      <section className="flex flex-col gap-space-lg">
        <h2>Próximas</h2>
        {appointments.map((appointment) => (
          <Card
            key={appointment.id}
            iconStart={IconCalendarEvent}
            title={appointment.specialty}
            description={`${appointment.date} a las ${appointment.time}, con ${appointment.doctor}`}
            footer={
              !appointment.cancelled && (
                <Button variant="error" onClick={() => askToCancel(appointment)}>
                  Cancelar cita
                </Button>
              )
            }
          >
            <div className="flex flex-col items-start gap-space-sm">
              <p>{appointment.place}</p>
              {appointment.cancelled ? (
                <Badge>Cancelada</Badge>
              ) : (
                <Badge variant="success">Confirmada</Badge>
              )}
            </div>
          </Card>
        ))}
      </section>

      <Dialog
        open={selected !== null}
        onClose={() => setSelected(null)}
        title="¿Cancelar la cita?"
        description={
          selected
            ? `Perderás tu cita de ${selected.specialty} del ${selected.date} a las ${selected.time}, con ${selected.doctor}. No se puede deshacer: si cambias de idea, tendrás que pedir otra.`
            : undefined
        }
        footer={
          <>
            {/* No dice «Cancelar», para que no se confunda con «Cancelar cita». */}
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
        Cita cancelada
      </Toast>
    </main>
  )
}
