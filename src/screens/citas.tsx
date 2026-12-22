import {
  IconCalendarEvent,
  IconDental,
  IconEye,
  IconStethoscope,
  type TablerIcon,
} from '@tabler/icons-react'
import { useState } from 'react'
import { Badge } from '../components/Badge'
import { Button, type ButtonProps } from '../components/Button'
import { Card } from '../components/Card'

// Pantalla de citas de Faro: la persona ve sus próximas citas y puede
// cancelarlas. Las citas son de ejemplo: al recargar la página vuelven a
// estar como al principio.

type Appointment = {
  id: string
  title: string
  icon: TablerIcon
  professional: string
  place: string
  date: string
  time: string
}

const exampleAppointments: Appointment[] = [
  {
    id: 'dentista',
    title: 'Dentista',
    icon: IconDental,
    professional: 'Dra. Marta Ruiz',
    place: 'Clínica Dental Norte',
    date: 'Jueves, 14 de enero de 2027',
    time: '10:30',
  },
  {
    id: 'medicina-general',
    title: 'Medicina general',
    icon: IconStethoscope,
    professional: 'Dr. Luis Ortega',
    place: 'Centro de Salud Sur',
    date: 'Miércoles, 3 de febrero de 2027',
    time: '09:15',
  },
  {
    id: 'vista',
    title: 'Revisión de la vista',
    icon: IconEye,
    professional: 'Dra. Ana Vidal',
    place: 'Centro Óptico Plaza',
    date: 'Viernes, 12 de marzo de 2027',
    time: '17:00',
  },
]

export default function Appointments() {
  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-5 px-4 py-8">
      <h1 className="text-2xl font-semibold text-slate-900">Citas</h1>
      <section aria-labelledby="proximas-citas" className="flex flex-col gap-4">
        <h2 id="proximas-citas" className="text-base font-semibold text-slate-900">
          Próximas citas
        </h2>
        {exampleAppointments.map((appointment) => (
          <AppointmentCard key={appointment.id} appointment={appointment} />
        ))}
      </section>
    </main>
  )
}

// Botón rojo de cancelar. Parte de la variante 'danger' de Button y cambia el
// color y el redondeo solo aquí. El «!» hace que estas clases ganen a las que
// ya trae Button.
function CancelButton(props: Omit<ButtonProps, 'variant' | 'className'>) {
  return (
    <Button
      variant="danger"
      className="rounded-2xl! bg-[#e11d48]! enabled:hover:bg-rose-700! enabled:active:bg-rose-800! focus-visible:outline-[#e11d48]!"
      {...props}
    />
  )
}

// Lleva el foco al mensaje final, porque el botón pulsado desaparece.
function focusOnMount(element: HTMLElement | null) {
  element?.focus()
}

function AppointmentCard({ appointment }: { appointment: Appointment }) {
  const [status, setStatus] = useState<'active' | 'confirming' | 'cancelled'>('active')
  // Tras elegir «No, mantener», el foco vuelve al botón de cancelar.
  const [wasKept, setWasKept] = useState(false)

  const { title, icon, professional, place, date, time } = appointment

  function keep() {
    setWasKept(true)
    setStatus('active')
  }

  return (
    <Card
      icon={icon}
      title={title}
      description={`${professional} · ${place}`}
      footer={
        <>
          {status === 'active' && (
            <CancelButton
              aria-label={`Cancelar cita: ${title}`}
              autoFocus={wasKept}
              onClick={() => setStatus('confirming')}
            >
              Cancelar cita
            </CancelButton>
          )}
          {status === 'confirming' && (
            <div
              role="group"
              aria-label={`¿Seguro que quieres cancelar la cita de ${title}?`}
              className="flex flex-wrap items-center gap-2"
            >
              <p className="w-full text-sm text-slate-900">
                ¿Seguro que quieres cancelar esta cita?
              </p>
              <Button variant="secondary" autoFocus onClick={keep}>
                No, mantener
              </Button>
              <CancelButton onClick={() => setStatus('cancelled')}>
                Sí, cancelar
              </CancelButton>
            </div>
          )}
          {status === 'cancelled' && (
            <p
              ref={focusOnMount}
              tabIndex={-1}
              className="flex flex-wrap items-center gap-2 text-sm text-slate-600 focus:outline-hidden"
            >
              <Badge variant="danger">Cancelada</Badge>
              Has cancelado esta cita.
            </p>
          )}
        </>
      }
    >
      <p className="flex items-center gap-2 text-sm text-slate-900">
        <IconCalendarEvent
          size={18}
          aria-hidden="true"
          className="shrink-0 text-slate-500"
        />
        {date}, {time}
      </p>
    </Card>
  )
}
