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
import { Button, type ButtonProps } from '../components/Button'
import { Card } from '../components/Card'

// Pantalla de citas de Faro: la persona ve sus próximas citas y puede
// cancelarlas. Las citas son de ejemplo y la cancelación no se guarda: al
// recargar la página, vuelven a aparecer.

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
    professional: 'Limpieza y revisión con la Dra. Vidal',
    date: 'Jueves, 14 de enero de 2027',
    time: '10:30',
    place: 'Clínica dental Alameda',
    icon: IconDental,
  },
  {
    id: 'medicina-general',
    title: 'Medicina general',
    professional: 'Revisión anual con el Dr. Romero',
    date: 'Miércoles, 3 de febrero de 2027',
    time: '09:15',
    place: 'Centro de salud Norte, consulta 4',
    icon: IconStethoscope,
  },
  {
    id: 'vista',
    title: 'Revisión de la vista',
    professional: 'Consulta con la Dra. Soler',
    date: 'Martes, 9 de marzo de 2027',
    time: '17:00',
    place: 'Centro oftalmológico Mirador',
    icon: IconEye,
  },
]

export default function Citas() {
  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-6 px-4 py-8">
      <header className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold text-slate-900">Citas</h1>
        <p className="text-sm text-slate-600">
          Consulta tus próximas citas y cancela las que no necesites.
        </p>
      </header>

      <section aria-labelledby="proximas-citas" className="flex flex-col gap-4">
        <h2 id="proximas-citas" className="text-lg font-semibold text-slate-900">
          Próximas citas
        </h2>
        <ul className="flex flex-col gap-4">
          {exampleAppointments.map((appointment) => (
            <li key={appointment.id}>
              <AppointmentCard appointment={appointment} />
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}

type AppointmentStatus = 'active' | 'confirming' | 'cancelled'

function AppointmentCard({ appointment }: { appointment: Appointment }) {
  const { title, professional, date, time, place, icon } = appointment
  const [status, setStatus] = useState<AppointmentStatus>('active')
  // Al volver atrás, el foco del teclado regresa al botón de cancelar.
  const [wasKept, setWasKept] = useState(false)

  function keep() {
    setWasKept(true)
    setStatus('active')
  }

  return (
    <Card
      icon={icon}
      title={title}
      description={professional}
      footer={
        status === 'active' ? (
          <CancelButton
            key="ask"
            icon={IconCalendarX}
            aria-label={`Cancelar cita: ${title}, ${date}`}
            autoFocus={wasKept}
            onClick={() => setStatus('confirming')}
          >
            Cancelar cita
          </CancelButton>
        ) : status === 'confirming' ? (
          <div
            role="group"
            aria-label={`Confirmar la cancelación: ${title}`}
            className="flex flex-wrap items-center gap-2"
          >
            <p className="w-full text-sm text-slate-900">
              ¿Seguro que quieres cancelar esta cita?
            </p>
            <CancelButton key="confirm" onClick={() => setStatus('cancelled')}>
              Sí, cancelar cita
            </CancelButton>
            <Button variant="secondary" autoFocus onClick={keep}>
              Mantener cita
            </Button>
          </div>
        ) : undefined
      }
    >
      <div className="flex flex-col gap-2 text-sm text-slate-900">
        <p className="flex items-center gap-2">
          <IconClock size={18} aria-hidden="true" className="shrink-0 text-slate-500" />
          {date}, a las {time}
        </p>
        <p className="flex items-center gap-2">
          <IconMapPin size={18} aria-hidden="true" className="shrink-0 text-slate-500" />
          {place}
        </p>
        {status === 'cancelled' && (
          // Recibe el foco para que los lectores de pantalla lo anuncien.
          <p
            tabIndex={-1}
            ref={(element) => element?.focus()}
            className="mt-1 self-start outline-hidden"
          >
            <Badge variant="danger" icon={IconCalendarX}>
              Cita cancelada
            </Badge>
          </p>
        )}
      </div>
    </Card>
  )
}

// Botón rojo de cancelar. Es una excepción pedida para esta pantalla: rojo
// #e11d48 y esquinas de 12 px, en vez del rojo y los 8 px de Button.
// Los «!» hacen que estas clases ganen siempre a las que ya trae Button.
function CancelButton(props: Omit<ButtonProps, 'variant' | 'className'>) {
  return (
    <Button
      {...props}
      variant="danger"
      className="rounded-xl! bg-[#e11d48]! enabled:hover:bg-rose-700! enabled:active:bg-rose-800! focus-visible:outline-[#e11d48]!"
    />
  )
}
