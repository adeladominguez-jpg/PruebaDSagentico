import {
  IconCalendarX,
  IconClock,
  IconDental,
  IconEye,
  IconMapPin,
  IconStethoscope,
  type TablerIcon,
} from '@tabler/icons-react'
import { useState } from 'react'
import { Badge } from '../components/Badge'
import { Button } from '../components/Button'
import { Card } from '../components/Card'

// Pantalla de citas de Faro: las próximas citas, con la opción de cancelarlas.
// Los datos son de ejemplo y los cambios se pierden al recargar la página.

type Appointment = {
  id: string
  title: string
  professional: string
  date: string
  place: string
  icon: TablerIcon
}

const appointments: Appointment[] = [
  {
    id: 'dentista',
    title: 'Dentista',
    professional: 'Dra. Elena Ruiz',
    date: 'Martes, 12 de enero, 10:30',
    place: 'Clínica Dental Sur, consulta 2',
    icon: IconDental,
  },
  {
    id: 'vista',
    title: 'Revisión de la vista',
    professional: 'Dr. Marcos Vidal',
    date: 'Jueves, 21 de enero, 17:00',
    place: 'Centro Óptico Norte, planta 1',
    icon: IconEye,
  },
  {
    id: 'general',
    title: 'Medicina general',
    professional: 'Dra. Carmen Soler',
    date: 'Lunes, 8 de febrero, 09:15',
    place: 'Centro de Salud Central, consulta 14',
    icon: IconStethoscope,
  },
]

// Rojo y esquinas propios del botón de cancelar cita. Los «!» hacen que ganen
// a los estilos de la variante danger de Button (red-700 y rounded-lg).
const cancelButtonClasses =
  'rounded-2xl! bg-[#e11d48]! enabled:hover:bg-[#be123c]! enabled:active:bg-[#9f1239]! focus-visible:outline-[#e11d48]!'

export default function Citas() {
  const [cancelledIds, setCancelledIds] = useState<string[]>([])

  function cancel(id: string) {
    setCancelledIds((prev) => [...prev, id])
  }

  function undo(id: string) {
    setCancelledIds((prev) => prev.filter((cancelledId) => cancelledId !== id))
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-2xl font-semibold">Citas</h1>
      <h2 className="mt-2 text-slate-600">Tus próximas citas</h2>

      <ul className="mt-6 flex flex-col gap-4">
        {appointments.map((appointment) => (
          <li key={appointment.id}>
            <AppointmentCard
              appointment={appointment}
              isCancelled={cancelledIds.includes(appointment.id)}
              onCancel={() => cancel(appointment.id)}
              onUndo={() => undo(appointment.id)}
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
      <div className="flex flex-col gap-2 text-sm">
        <p className="flex items-center gap-2">
          <IconClock size={18} aria-hidden="true" className="shrink-0 text-slate-600" />
          <span className={isCancelled ? 'text-slate-600 line-through' : undefined}>
            {date}
          </span>
        </p>
        <p className="flex items-center gap-2">
          <IconMapPin size={18} aria-hidden="true" className="shrink-0 text-slate-600" />
          {place}
        </p>
        <div role="status">
          {isCancelled && <Badge variant="danger">Cita cancelada</Badge>}
        </div>
      </div>
    </Card>
  )
}
