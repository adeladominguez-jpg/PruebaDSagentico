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

// Pantalla de citas de Faro: la persona ve sus próximas citas y puede
// cancelarlas. Las citas son de ejemplo: cancelar solo cambia lo que se ve en
// la pantalla y, al recargar, vuelven a aparecer.

type Appointment = {
  id: string
  title: string
  professional: string
  place: string
  date: string
  icon: TablerIcon
}

const exampleAppointments: Appointment[] = [
  {
    id: 'dentista',
    title: 'Dentista',
    professional: 'Dra. Marta Ruiz',
    place: 'Clínica Dental Sol',
    date: 'Jueves, 14 de enero de 2027, 10:30',
    icon: IconDental,
  },
  {
    id: 'medicina-general',
    title: 'Medicina general',
    professional: 'Dr. Luis Ortega',
    place: 'Centro de Salud Norte',
    date: 'Miércoles, 3 de febrero de 2027, 09:15',
    icon: IconStethoscope,
  },
  {
    id: 'revision-vista',
    title: 'Revisión de la vista',
    professional: 'Dra. Elena Vidal',
    place: 'Centro Óptico Río',
    date: 'Martes, 9 de marzo de 2027, 17:00',
    icon: IconEye,
  },
]

// Aspecto propio del botón de cancelar: rojo #e11d48 y esquinas de 16 px (el
// resto de botones tiene 8 px). El «!» hace que estas clases ganen a las de
// Button, que ya trae su color y su redondeo.
const cancelButtonClasses =
  'rounded-2xl! bg-[#e11d48]! enabled:hover:bg-[#be123c]! enabled:active:bg-[#9f1239]! focus-visible:outline-[#e11d48]!'

export default function Appointments() {
  const [cancelledIds, setCancelledIds] = useState<string[]>([])

  function cancel(id: string) {
    setCancelledIds((prev) => [...prev, id])
  }

  function restore(id: string) {
    setCancelledIds((prev) => prev.filter((cancelledId) => cancelledId !== id))
  }

  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-5 px-4 py-10">
      <h1 className="text-2xl font-semibold">Citas</h1>
      <h2 className="text-base font-semibold">Próximas citas</h2>
      <ul className="flex flex-col gap-4">
        {exampleAppointments.map((appointment) => (
          <li key={appointment.id}>
            <AppointmentCard
              appointment={appointment}
              cancelled={cancelledIds.includes(appointment.id)}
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
  cancelled: boolean
  onCancel: () => void
  onRestore: () => void
}

function AppointmentCard({
  appointment,
  cancelled,
  onCancel,
  onRestore,
}: AppointmentCardProps) {
  const { title, professional, place, date, icon } = appointment

  return (
    <Card
      icon={icon}
      title={title}
      description={`${professional} · ${place}`}
      footer={
        // Los dos botones ocupan el mismo sitio, así que quien usa el teclado
        // no pierde el foco al cancelar o deshacer.
        cancelled ? (
          <Button
            variant="secondary"
            aria-label={`Deshacer la cancelación: ${title}`}
            onClick={onRestore}
          >
            Deshacer
          </Button>
        ) : (
          <Button
            variant="danger"
            icon={IconCalendarX}
            className={cancelButtonClasses}
            aria-label={`Cancelar cita: ${title}`}
            onClick={onCancel}
          >
            Cancelar cita
          </Button>
        )
      }
    >
      <div className="flex flex-wrap items-center gap-2">
        <p className="flex items-center gap-1.5 text-sm">
          <IconCalendarEvent size={16} aria-hidden="true" className="shrink-0" />
          <span className={cancelled ? 'line-through' : undefined}>{date}</span>
        </p>
        <span role="status">
          {cancelled && (
            <Badge variant="danger" size="sm">
              Cita cancelada
            </Badge>
          )}
        </span>
      </div>
    </Card>
  )
}
