import {
  IconArrowBackUp,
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
// Las citas son de ejemplo: al recargar la página vuelven a su estado inicial.

type Appointment = {
  id: string
  title: string
  professional: string
  date: string
  time: string
  place: string
  icon: TablerIcon
}

const exampleAppointments: Appointment[] = [
  {
    id: 'dentista',
    title: 'Dentista',
    professional: 'Dra. Marta Ruiz',
    date: 'Martes, 12 de enero',
    time: '10:30',
    place: 'Clínica Dental Sol, consulta 2',
    icon: IconDental,
  },
  {
    id: 'medicina-general',
    title: 'Medicina general',
    professional: 'Dr. Javier Soler',
    date: 'Jueves, 21 de enero',
    time: '09:15',
    place: 'Centro de Salud Norte, consulta 5',
    icon: IconStethoscope,
  },
  {
    id: 'revision-vista',
    title: 'Revisión de la vista',
    professional: 'Dra. Lucía Vidal',
    date: 'Miércoles, 3 de febrero',
    time: '17:00',
    place: 'Centro Óptico Faro, planta 1',
    icon: IconEye,
  },
]

// Rojo y esquinas propios de «Cancelar cita», distintos de los de Button.
// El «!» final hace que ganen a las clases que Button ya trae.
const cancelButtonClasses =
  'rounded-2xl! bg-[#e11d48]! enabled:hover:bg-[#be123c]! enabled:active:bg-[#9f1239]! focus-visible:outline-[#e11d48]!'

export default function Appointments() {
  const [cancelledIds, setCancelledIds] = useState<string[]>([])

  function cancel(id: string) {
    setCancelledIds((prev) => [...prev, id])
  }

  function undoCancel(id: string) {
    setCancelledIds((prev) => prev.filter((cancelledId) => cancelledId !== id))
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-2xl font-semibold">Citas</h1>
      <p className="mt-2 text-slate-600">Tus próximas citas médicas.</p>

      <ul className="mt-5 flex flex-col gap-4">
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
  const { title, professional, date, time, place, icon } = appointment

  return (
    <Card
      icon={icon}
      title={title}
      description={professional}
      footer={
        // Es el mismo botón en los dos estados, para que el foco del teclado
        // no se pierda al cancelar o deshacer.
        <Button
          variant={isCancelled ? 'secondary' : 'danger'}
          icon={isCancelled ? IconArrowBackUp : undefined}
          className={isCancelled ? undefined : cancelButtonClasses}
          onClick={isCancelled ? onUndo : onCancel}
          aria-label={
            isCancelled
              ? `Deshacer la cancelación: ${title}, ${date}`
              : `Cancelar cita: ${title}, ${date}`
          }
        >
          {isCancelled ? 'Deshacer' : 'Cancelar cita'}
        </Button>
      }
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="text-sm">
          <p className="font-medium">
            {date}, {time}
          </p>
          <p className="mt-1 text-slate-600">{place}</p>
        </div>
        <span role="status">
          {isCancelled && <Badge variant="danger">Cita cancelada</Badge>}
        </span>
      </div>
    </Card>
  )
}
