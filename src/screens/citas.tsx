import { IconDental, IconEye, IconStethoscope, type TablerIcon } from '@tabler/icons-react'
import { useState } from 'react'
import { Badge, Button, Card, Dialog, PageTitle, Toast } from '@/components'

type Appointment = {
  id: string
  title: string
  date: string
  professional: string
  icon: TablerIcon
}

// Citas de ejemplo: los datos de verdad los pondrá la app.
const appointments: Appointment[] = [
  {
    id: 'general',
    title: 'Medicina general',
    date: '12 de enero a las 10:30',
    professional: 'la doctora Ruiz',
    icon: IconStethoscope,
  },
  {
    id: 'dental',
    title: 'Revisión dental',
    date: '21 de enero a las 17:00',
    professional: 'el doctor Vidal',
    icon: IconDental,
  },
  {
    id: 'vision',
    title: 'Revisión de la vista',
    date: '3 de febrero a las 9:15',
    professional: 'la doctora Soler',
    icon: IconEye,
  },
]

export default function Appointments() {
  const [cancelledIds, setCancelledIds] = useState<string[]>([])
  // La cita elegida se conserva al cerrar el diálogo, para que su texto no
  // cambie mientras se cierra.
  const [selected, setSelected] = useState(appointments[0])
  const [dialogOpen, setDialogOpen] = useState(false)
  const [toastOpen, setToastOpen] = useState(false)

  function askToCancel(appointment: Appointment) {
    setSelected(appointment)
    setToastOpen(false)
    setDialogOpen(true)
  }

  function cancelAppointment() {
    setCancelledIds((ids) => [...ids, selected.id])
    setDialogOpen(false)
    setToastOpen(true)
  }

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-space-xl px-space-lg pt-space-2xl pb-space-5xl">
      <PageTitle>Citas</PageTitle>

      {appointments.map((appointment) => {
        const cancelled = cancelledIds.includes(appointment.id)
        return (
          <Card
            key={appointment.id}
            title={appointment.title}
            titleLevel={2}
            description={`${appointment.date}, con ${appointment.professional}`}
            iconStart={appointment.icon}
            footer={
              cancelled ? (
                <Badge>Cancelada</Badge>
              ) : (
                <Button variant="error" onClick={() => askToCancel(appointment)}>
                  Cancelar cita
                </Button>
              )
            }
          />
        )
      })}

      <Dialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        title="¿Cancelar la cita?"
        description={`Perderás la cita del ${selected.date} con ${selected.professional}. No se puede deshacer: si cambias de idea, tendrás que pedir otra.`}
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
