import {
  IconCalendarOff,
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
// Las citas son de ejemplo y los cambios no se guardan: al recargar la página
// vuelven a su estado inicial.

type Appointment = {
  id: string
  title: string
  professional: string
  icon: TablerIcon
  date: string
  place: string
  isCancelled: boolean
}

const exampleAppointments: Appointment[] = [
  {
    id: 'dentista',
    title: 'Dentista',
    professional: 'Dra. Marta Ruiz',
    icon: IconDental,
    date: 'Jueves, 14 de enero de 2027, 10:30',
    place: 'Clínica Dental Sol, Calle Mayor 12',
    isCancelled: false,
  },
  {
    id: 'medicina-general',
    title: 'Medicina general',
    professional: 'Dr. Javier Soler',
    icon: IconStethoscope,
    date: 'Miércoles, 3 de febrero de 2027, 09:15',
    place: 'Centro de Salud Norte, consulta 4',
    isCancelled: false,
  },
  {
    id: 'vista',
    title: 'Revisión de la vista',
    professional: 'Dra. Lucía Vega',
    icon: IconEye,
    date: 'Martes, 9 de marzo de 2027, 17:00',
    place: 'Hospital Central, planta 2',
    isCancelled: false,
  },
]

// Rojo y esquinas propios del botón de cancelar cita. El «!» final hace que
// ganen al rojo y al redondeo que Button ya trae en su variante 'danger'.
const cancelButtonClasses = [
  'rounded-2xl!',
  'bg-[#e11d48]!',
  'enabled:hover:bg-[#be123c]!',
  'enabled:active:bg-[#9f1239]!',
  'focus-visible:outline-[#e11d48]!',
].join(' ')

export default function Citas() {
  const [appointments, setAppointments] = useState(exampleAppointments)

  function setCancelled(id: string, isCancelled: boolean) {
    setAppointments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, isCancelled } : a)),
    )
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="text-2xl font-semibold">Citas</h1>
      <h2 className="mt-1 text-sm text-slate-600">Tus próximas citas</h2>

      <ul className="mt-5 flex flex-col gap-4">
        {appointments.map((appointment) => (
          <li key={appointment.id}>
            <AppointmentCard
              appointment={appointment}
              onCancel={() => setCancelled(appointment.id, true)}
              onUndo={() => setCancelled(appointment.id, false)}
            />
          </li>
        ))}
      </ul>
    </main>
  )
}

type AppointmentCardProps = {
  appointment: Appointment
  onCancel: () => void
  onUndo: () => void
}

function AppointmentCard({ appointment, onCancel, onUndo }: AppointmentCardProps) {
  const { title, professional, icon, date, place, isCancelled } = appointment

  return (
    <Card
      title={title}
      description={professional}
      icon={icon}
      footer={
        <>
          {isCancelled ? (
            <Button
              variant="secondary"
              aria-label={`Deshacer la cancelación: ${title}`}
              onClick={onUndo}
            >
              Deshacer
            </Button>
          ) : (
            <Button
              variant="danger"
              className={cancelButtonClasses}
              aria-label={`Cancelar cita: ${title}`}
              onClick={onCancel}
            >
              Cancelar cita
            </Button>
          )}
          {/* Siempre presente, para que los lectores de pantalla avisen del cambio. */}
          <span role="status">
            {isCancelled && <Badge icon={IconCalendarOff}>Cita cancelada</Badge>}
          </span>
        </>
      }
    >
      <div
        className={`flex flex-col gap-2 text-sm ${
          isCancelled ? 'text-slate-600 line-through' : ''
        }`}
      >
        <p className="flex items-center gap-2">
          <IconClock size={18} aria-hidden="true" className="shrink-0 text-slate-500" />
          {date}
        </p>
        <p className="flex items-center gap-2">
          <IconMapPin size={18} aria-hidden="true" className="shrink-0 text-slate-500" />
          {place}
        </p>
      </div>
    </Card>
  )
}
