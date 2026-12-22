import {
  IconCalendarEvent,
  IconDental,
  IconHeartbeat,
  IconStethoscope,
  type TablerIcon,
} from '@tabler/icons-react'
import { useState } from 'react'
import { Badge } from '../components/Badge'
import { Button } from '../components/Button'
import { Card } from '../components/Card'

// Pantalla de citas de Faro: la persona ve sus próximas citas y puede
// cancelarlas. Las citas son de ejemplo: al recargar la página vuelven a
// aparecer como estaban.

type Appointment = {
  id: string
  specialty: string
  professional: string
  date: string
  place: string
  icon: TablerIcon
}

const exampleAppointments: Appointment[] = [
  {
    id: 'cita-1',
    specialty: 'Medicina general',
    professional: 'Dra. Elena Ruiz',
    date: 'Martes, 12 de enero de 2027, 09:30',
    place: 'Centro de Salud Norte, consulta 4',
    icon: IconStethoscope,
  },
  {
    id: 'cita-2',
    specialty: 'Cardiología',
    professional: 'Dr. Marcos Vidal',
    date: 'Jueves, 21 de enero de 2027, 12:00',
    place: 'Hospital Central, planta 2',
    icon: IconHeartbeat,
  },
  {
    id: 'cita-3',
    specialty: 'Odontología',
    professional: 'Dra. Carmen Soto',
    date: 'Miércoles, 3 de febrero de 2027, 17:15',
    place: 'Clínica Dental Faro',
    icon: IconDental,
  },
]

// Aspecto propio del botón de cancelar cita: rojo #e11d48 y esquinas de 16 px
// (los demás botones tienen 8 px). El «!» hace que estos valores ganen a los
// de la variante 'danger' de Button.
const cancelButtonClasses =
  'rounded-2xl! bg-[#e11d48]! enabled:hover:bg-rose-700! enabled:active:bg-rose-800! focus-visible:outline-[#e11d48]!'

export default function Appointments() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-2xl font-semibold text-slate-900">Citas</h1>
      <h2 className="mt-2 text-sm text-slate-600">Tus próximas citas</h2>
      <ul className="mt-5 flex flex-col gap-4">
        {exampleAppointments.map((appointment) => (
          <li key={appointment.id}>
            <AppointmentCard appointment={appointment} />
          </li>
        ))}
      </ul>
    </main>
  )
}

function AppointmentCard({ appointment }: { appointment: Appointment }) {
  const [status, setStatus] = useState<'active' | 'confirming' | 'cancelled'>(
    'active',
  )

  return (
    <Card
      icon={appointment.icon}
      title={appointment.specialty}
      description={appointment.professional}
      footer={
        <>
          {status === 'active' && (
            <Button
              variant="danger"
              className={cancelButtonClasses}
              aria-label={`Cancelar cita de ${appointment.specialty}`}
              onClick={() => setStatus('confirming')}
            >
              Cancelar cita
            </Button>
          )}
          {status === 'confirming' && (
            <>
              <p className="w-full text-sm">¿Seguro que quieres cancelar esta cita?</p>
              {/* El foco pasa aquí para que un segundo Intro no cancele sin querer. */}
              <Button
                variant="secondary"
                autoFocus
                onClick={() => setStatus('active')}
              >
                No, mantenerla
              </Button>
              <Button
                variant="danger"
                className={cancelButtonClasses}
                onClick={() => setStatus('cancelled')}
              >
                Sí, cancelar cita
              </Button>
            </>
          )}
          {/* Siempre presente para que los lectores de pantalla anuncien el cambio. */}
          <span role="status">
            {status === 'cancelled' && <Badge variant="danger">Cita cancelada</Badge>}
          </span>
        </>
      }
    >
      <p className="flex items-center gap-2 text-sm font-medium">
        <IconCalendarEvent size={18} aria-hidden="true" className="shrink-0" />
        {appointment.date}
      </p>
      <p className="mt-1 text-sm text-slate-600">{appointment.place}</p>
    </Card>
  )
}
