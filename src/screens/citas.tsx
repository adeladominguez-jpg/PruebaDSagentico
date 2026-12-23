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
// cancelarlas. Las citas son de ejemplo: al recargar la página vuelven a
// aparecer todas.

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
    date: 'Martes, 12 de enero de 2027',
    time: '10:30',
    place: 'Clínica Dental Sol',
    icon: IconDental,
  },
  {
    id: 'medicina-general',
    title: 'Medicina general',
    professional: 'Dr. Javier Soto',
    date: 'Miércoles, 3 de febrero de 2027',
    time: '09:15',
    place: 'Centro de Salud Norte',
    icon: IconStethoscope,
  },
  {
    id: 'vista',
    title: 'Revisión de la vista',
    professional: 'Dra. Elena Vidal',
    date: 'Jueves, 18 de marzo de 2027',
    time: '17:00',
    place: 'Hospital del Mar',
    icon: IconEye,
  },
]

// Aspecto propio del botón de cancelar cita: rojo #e11d48 y esquinas de 16 px
// (las del resto de botones son de 8 px). El «!» hace que estos valores ganen
// a los que trae Button.
const cancelButtonClasses =
  'rounded-2xl! bg-[#e11d48]! enabled:hover:bg-[#be123c]! enabled:active:bg-[#9f1239]! focus-visible:outline-[#e11d48]!'

// Lleva el foco a la pieza que acaba de aparecer, para que quien usa teclado o
// lector de pantalla no pierda el sitio.
function focusOnMount(element: HTMLElement | null) {
  element?.focus()
}

export default function Citas() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-2xl font-semibold text-slate-900">Citas</h1>
      <p className="mt-1 text-sm text-slate-600">
        Consulta tus citas y cancela las que no necesites.
      </p>

      <h2 className="mt-8 text-lg font-semibold text-slate-900">
        Próximas citas
      </h2>
      <ul className="mt-4 flex flex-col gap-4">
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
  const [wasKept, setWasKept] = useState(false)

  const { title, professional, date, time, place, icon } = appointment

  return (
    <Card
      icon={icon}
      title={title}
      description={`${professional} · ${place}`}
      footer={
        status === 'active' ? (
          <Button
            ref={wasKept ? focusOnMount : undefined}
            variant="danger"
            icon={IconCalendarX}
            className={cancelButtonClasses}
            aria-label={`Cancelar cita: ${title}, ${date}`}
            onClick={() => setStatus('confirming')}
          >
            Cancelar cita
          </Button>
        ) : status === 'confirming' ? (
          <div
            role="group"
            aria-label={`¿Seguro que quieres cancelar la cita de ${title}?`}
            className="flex flex-wrap items-center gap-2"
          >
            <p className="w-full text-sm text-slate-900">
              ¿Seguro que quieres cancelar esta cita?
            </p>
            <Button
              variant="danger"
              className={cancelButtonClasses}
              onClick={() => setStatus('cancelled')}
            >
              Sí, cancelar
            </Button>
            <Button
              ref={focusOnMount}
              variant="secondary"
              onClick={() => {
                setWasKept(true)
                setStatus('active')
              }}
            >
              Mantener cita
            </Button>
          </div>
        ) : (
          <p
            ref={focusOnMount}
            tabIndex={-1}
            className="text-sm text-slate-600 outline-hidden"
          >
            Has cancelado esta cita.
          </p>
        )
      }
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="flex items-center gap-2 text-sm text-slate-900">
          <IconCalendarEvent
            size={18}
            aria-hidden="true"
            className="shrink-0 text-slate-500"
          />
          {date}, {time}
        </p>
        {status === 'cancelled' && <Badge variant="danger">Cancelada</Badge>}
      </div>
    </Card>
  )
}
