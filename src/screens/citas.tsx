import {
  IconCalendarEvent,
  IconDental,
  IconEye,
  IconMapPin,
  IconStethoscope,
  type TablerIcon,
} from '@tabler/icons-react'
import { useState, type ComponentProps } from 'react'
import { Badge } from '../components/Badge'
import { Button } from '../components/Button'
import { Card } from '../components/Card'

// Pantalla de citas de Faro: la persona ve sus próximas citas y puede
// cancelarlas. Las citas son de ejemplo: al recargar la página vuelven a
// aparecer como al principio.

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
    professional: 'Dra. Marta Ruiz',
    date: 'Martes, 12 de enero de 2027, 10:30',
    place: 'Clínica dental, sala 2',
    icon: IconDental,
  },
  {
    id: 'vista',
    title: 'Revisión de la vista',
    professional: 'Dr. Pablo Serrano',
    date: 'Jueves, 28 de enero de 2027, 17:00',
    place: 'Centro de salud, planta 1',
    icon: IconEye,
  },
  {
    id: 'medicina-general',
    title: 'Medicina general',
    professional: 'Dra. Lucía Navarro',
    date: 'Lunes, 15 de febrero de 2027, 9:15',
    place: 'Centro de salud, consulta 4',
    icon: IconStethoscope,
  },
]

export default function Citas() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-2xl font-semibold text-slate-900">Citas</h1>
      <h2 className="mt-1 text-slate-600">Tus próximas citas</h2>
      <ul className="mt-6 flex flex-col gap-4">
        {exampleAppointments.map((appointment) => (
          <li key={appointment.id}>
            <AppointmentCard appointment={appointment} />
          </li>
        ))}
      </ul>
    </main>
  )
}

// 'kept' es como 'scheduled', pero después de decidir no cancelar.
type Step = 'scheduled' | 'confirming' | 'kept' | 'cancelled'

// Al pulsar un botón, este desaparece y deja paso a otra cosa. Se lleva el foco
// a lo nuevo para que quien usa teclado o lector de pantalla no pierda el sitio.
function focusOnMount(node: HTMLElement | null) {
  node?.focus()
}

function AppointmentCard({ appointment }: { appointment: Appointment }) {
  const [step, setStep] = useState<Step>('scheduled')
  const { id, title, professional, date, place, icon } = appointment
  const questionId = `${id}-pregunta`

  return (
    <Card
      icon={icon}
      title={title}
      description={professional}
      footer={
        step === 'cancelled' ? (
          <p
            ref={focusOnMount}
            tabIndex={-1}
            className="flex flex-wrap items-center gap-2 text-sm text-slate-600 outline-hidden"
          >
            <Badge>Cancelada</Badge>
            Has cancelado esta cita.
          </p>
        ) : step === 'confirming' ? (
          <div
            role="group"
            aria-labelledby={questionId}
            className="flex flex-wrap items-center gap-2"
          >
            <p id={questionId} className="w-full text-sm font-medium">
              ¿Seguro que quieres cancelar esta cita?
            </p>
            <CancelButton onClick={() => setStep('cancelled')}>
              Sí, cancelar
            </CancelButton>
            <Button
              ref={focusOnMount}
              variant="secondary"
              onClick={() => setStep('kept')}
            >
              No, mantener
            </Button>
          </div>
        ) : (
          <CancelButton
            ref={step === 'kept' ? focusOnMount : undefined}
            aria-label={`Cancelar cita: ${title}`}
            onClick={() => setStep('confirming')}
          >
            Cancelar cita
          </CancelButton>
        )
      }
    >
      <div className="flex flex-col gap-2 text-sm">
        <p className="flex items-center gap-2">
          <IconCalendarEvent
            size={18}
            aria-hidden="true"
            className="shrink-0 text-slate-500"
          />
          {date}
        </p>
        <p className="flex items-center gap-2">
          <IconMapPin
            size={18}
            aria-hidden="true"
            className="shrink-0 text-slate-500"
          />
          {place}
        </p>
      </div>
    </Card>
  )
}

// Botón de peligro con un rojo propio (#e11d48) y esquinas de 16 px, en lugar
// de los 8 px del resto. Los «!» hacen falta para que estos valores ganen a los
// que Button ya trae puestos.
function CancelButton(props: Omit<ComponentProps<typeof Button>, 'variant' | 'className'>) {
  return (
    <Button
      {...props}
      variant="danger"
      className="rounded-2xl! bg-[#e11d48]! enabled:hover:bg-[#be123c]! enabled:active:bg-[#9f1239]! focus-visible:outline-[#e11d48]!"
    />
  )
}
