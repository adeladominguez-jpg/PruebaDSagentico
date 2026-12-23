import {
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

// Pantalla de citas de Faro: la persona ve sus próximas citas y puede
// cancelarlas. Las citas son de ejemplo y los cambios no se guardan.

type Appointment = {
  id: string
  title: string
  professional: string
  icon: TablerIcon
  date: string
  time: string
  place: string
}

const exampleAppointments: Appointment[] = [
  {
    id: 'dentista',
    title: 'Dentista',
    professional: 'Dra. Marta Ruiz',
    icon: IconDental,
    date: 'Martes, 12 de enero de 2027',
    time: '10:30',
    place: 'Clínica Dental Sol',
  },
  {
    id: 'vista',
    title: 'Revisión de la vista',
    professional: 'Dr. Andrés Gil',
    icon: IconEye,
    date: 'Jueves, 28 de enero de 2027',
    time: '17:00',
    place: 'Centro Óptico Norte',
  },
  {
    id: 'medicina-general',
    title: 'Medicina general',
    professional: 'Dra. Elena Vidal',
    icon: IconStethoscope,
    date: 'Miércoles, 10 de febrero de 2027',
    time: '09:15',
    place: 'Centro de Salud Río',
  },
]

// Aspecto propio del botón de cancelar: rojo #e11d48 y esquinas de 16 px (los
// demás botones llevan 8 px). El «!» final hace que estas clases ganen a las
// que Button trae de serie.
const cancelButtonClasses =
  'rounded-2xl! bg-[#e11d48]! enabled:hover:bg-[#be123c]! enabled:active:bg-[#9f1239]! focus-visible:outline-[#e11d48]!'

export default function Citas() {
  const [cancelledIds, setCancelledIds] = useState<string[]>([])
  // Tras deshacer, el foco del teclado vuelve al botón de cancelar de esa cita.
  const [restoredId, setRestoredId] = useState<string | null>(null)

  function cancel(id: string) {
    setCancelledIds((prev) => [...prev, id])
    setRestoredId(null)
  }

  function restore(id: string) {
    setCancelledIds((prev) => prev.filter((other) => other !== id))
    setRestoredId(id)
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <div className="flex flex-wrap items-center gap-2">
        <h1 className="text-2xl font-semibold">Citas</h1>
        <Badge variant="info" size="sm">
          Citas de ejemplo
        </Badge>
      </div>

      <h2 className="mt-6 text-lg font-semibold">Próximas citas</h2>
      <ul className="mt-3 flex flex-col gap-4">
        {exampleAppointments.map((appointment) => (
          <li key={appointment.id}>
            <AppointmentCard
              appointment={appointment}
              isCancelled={cancelledIds.includes(appointment.id)}
              focusCancel={restoredId === appointment.id}
              onCancel={() => cancel(appointment.id)}
              onRestore={() => restore(appointment.id)}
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
  focusCancel: boolean
  onCancel: () => void
  onRestore: () => void
}

function AppointmentCard({
  appointment,
  isCancelled,
  focusCancel,
  onCancel,
  onRestore,
}: AppointmentCardProps) {
  const { title, professional, icon, date, time, place } = appointment

  return (
    <Card
      icon={icon}
      title={title}
      description={professional}
      footer={
        isCancelled ? (
          <>
            <Badge variant="danger" icon={IconCalendarX}>
              Cita cancelada
            </Badge>
            <Button
              key="restore"
              variant="secondary"
              onClick={onRestore}
              autoFocus
              aria-label={`Deshacer la cancelación: ${title}`}
              className="ml-auto"
            >
              Deshacer
            </Button>
          </>
        ) : (
          <Button
            key="cancel"
            variant="danger"
            icon={IconCalendarX}
            onClick={onCancel}
            autoFocus={focusCancel}
            aria-label={`Cancelar cita: ${title}`}
            className={cancelButtonClasses}
          >
            Cancelar cita
          </Button>
        )
      }
    >
      <p className={`text-sm ${isCancelled ? 'text-slate-600 line-through' : ''}`}>
        <span className="font-medium">
          {date}, {time}
        </span>
        <br />
        {place}
      </p>
    </Card>
  )
}
