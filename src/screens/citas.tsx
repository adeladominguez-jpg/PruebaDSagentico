import { IconCalendarEvent } from '@tabler/icons-react'
import { useState } from 'react'
import { Badge, Button, Card, Dialog, Toast } from '@/components'

// Pantalla de citas de Faro: la persona ve sus próximas citas y puede
// cancelarlas. Las citas son de ejemplo: al recargar la página, vuelven.

type Appointment = {
  id: string
  title: string
  date: string
  professional: string
  cancelled: boolean
}

const exampleAppointments: Appointment[] = [
  {
    id: 'medicina-general',
    title: 'Medicina general',
    date: '12 de enero a las 10:30',
    professional: 'la doctora Ruiz',
    cancelled: false,
  },
  {
    id: 'dentista',
    title: 'Dentista',
    date: '20 de enero a las 17:00',
    professional: 'el doctor Vidal',
    cancelled: false,
  },
]

export default function Citas() {
  const [appointments, setAppointments] = useState(exampleAppointments)
  // La cita que se está a punto de cancelar. Si hay una, el diálogo está abierto.
  const [selected, setSelected] = useState<Appointment | null>(null)
  const [toastOpen, setToastOpen] = useState(false)

  function openDialog(appointment: Appointment) {
    // Se cierra el aviso anterior para que el lector de pantalla diga el nuevo.
    setToastOpen(false)
    setSelected(appointment)
  }

  function cancelSelected() {
    setAppointments((current) =>
      current.map((appointment) =>
        appointment.id === selected?.id ? { ...appointment, cancelled: true } : appointment,
      ),
    )
    setSelected(null)
    setToastOpen(true)
  }

  return (
    <main className="mx-auto flex max-w-2xl flex-col gap-space-xl p-space-lg">
      <h1>Mis citas</h1>

      {appointments.map((appointment) => (
        <Card
          key={appointment.id}
          title={appointment.title}
          titleLevel={2}
          description={`${appointment.date}, con ${appointment.professional}`}
          iconStart={IconCalendarEvent}
          footer={
            appointment.cancelled ? undefined : (
              // Solo abre el diálogo: el botón rojo es el que cancela, dentro.
              <Button
                variant="secondary"
                aria-label={`Cancelar cita: ${appointment.title}`}
                onClick={() => openDialog(appointment)}
              >
                Cancelar cita
              </Button>
            )
          }
        >
          {appointment.cancelled ? (
            <Badge>Cancelada</Badge>
          ) : (
            <Badge variant="success">Confirmada</Badge>
          )}
        </Card>
      ))}

      <Dialog
        open={selected !== null}
        onClose={() => setSelected(null)}
        title="¿Cancelar la cita?"
        description={
          selected
            ? `Perderás tu cita del ${selected.date} con ${selected.professional}. No se puede deshacer: si cambias de idea, tendrás que pedir otra.`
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
        Cita cancelada
      </Toast>
    </main>
  )
}
