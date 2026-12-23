import {
  IconCalendarEvent,
  IconCalendarX,
  IconDental,
  IconEye,
  IconStethoscope,
  type TablerIcon,
} from '@tabler/icons-react'
import { useState } from 'react'
import { Badge } from '../components/Badge'
import { Button } from '../components/Button'
import { Card } from '../components/Card'

// Pantalla de citas de Faro: las próximas citas, con la opción de cancelarlas.
// Las citas son de ejemplo y los cambios se pierden al recargar la página.

type Appointment = {
  id: string
  title: string
  professional: string
  date: string
  place: string
  icon: TablerIcon
}

const exampleAppointments: Appointment[] = [
  {
    id: 'dentista',
    title: 'Dentista',
    professional: 'Dra. Laura Vidal',
    date: 'Martes, 12 de enero de 2027, 10:30',
    place: 'Clínica Dental Sol, consulta 2',
    icon: IconDental,
  },
  {
    id: 'medicina-general',
    title: 'Medicina general',
    professional: 'Dr. Andrés Molina',
    date: 'Jueves, 21 de enero de 2027, 09:15',
    place: 'Centro de Salud Norte, consulta 14',
    icon: IconStethoscope,
  },
  {
    id: 'vista',
    title: 'Revisión de la vista',
    professional: 'Dra. Marta Rey',
    date: 'Lunes, 8 de febrero de 2027, 17:00',
    place: 'Centro Óptico Plaza, planta 1',
    icon: IconEye,
  },
]

// Aspecto propio del botón de cancelar: rojo #e11d48 (más oscuro con el ratón
// encima y al pulsar) y esquinas de 16 px, frente a los 8 px de los demás.
// El «!» hace que estos valores ganen a los que ya trae Button.
const cancelButtonClasses =
  'rounded-2xl! bg-[#e11d48]! enabled:hover:bg-[#be123c]! enabled:active:bg-[#9f1239]! focus-visible:outline-[#e11d48]!'

export default function Citas() {
  const [cancelledIds, setCancelledIds] = useState<string[]>([])

  function cancel(id: string) {
    setCancelledIds((prev) => [...prev, id])
  }

  function undoCancel(id: string) {
    setCancelledIds((prev) => prev.filter((cancelledId) => cancelledId !== id))
  }

  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-5 px-4 py-8">
      <h1 className="text-2xl font-semibold">Citas</h1>
      <h2 className="text-base font-semibold">Próximas citas</h2>
      <ul className="flex flex-col gap-4">
        {exampleAppointments.map((appointment) => (
          <li key={appointment.id}>
            <AppointmentCard
              appointment={appointment}
              isCancelled={cancelledIds.includes(appointment.id)}
              onCancel={() => cancel(appointment.id)}
              onUndo={() => undoCancel(appointment.id)}
            />
          </li>
        ))}
      </ul>
    </main>
  )
}

type AppointmentCardProps = {
  appointment: Appointment
  isCancelled: boolean
  onCancel: () => void
  onUndo: () => void
}

function AppointmentCard({
  appointment,
  isCancelled,
  onCancel,
  onUndo,
}: AppointmentCardProps) {
  const { title, professional, date, place, icon } = appointment

  return (
    <Card
      icon={icon}
      title={title}
      description={professional}
      footer={
        isCancelled ? (
          <Button
            variant="secondary"
            onClick={onUndo}
            aria-label={`Deshacer la cancelación: ${title}`}
          >
            Deshacer
          </Button>
        ) : (
          <Button
            variant="danger"
            icon={IconCalendarX}
            className={cancelButtonClasses}
            onClick={onCancel}
            aria-label={`Cancelar cita: ${title}`}
          >
            Cancelar cita
          </Button>
        )
      }
    >
      <div className="flex flex-col items-start gap-2 text-sm">
        <p className="font-medium">{date}</p>
        <p className="text-slate-600">{place}</p>
        {/* El estado se anuncia a los lectores de pantalla cuando cambia. */}
        <div role="status">
          {isCancelled ? (
            <Badge variant="danger" size="sm" icon={IconCalendarX}>
              Cancelada
            </Badge>
          ) : (
            <Badge variant="success" size="sm" icon={IconCalendarEvent}>
              Confirmada
            </Badge>
          )}
        </div>
      </div>
    </Card>
  )
}
