import { IconCalendarEvent, IconDental, IconEye, IconStethoscope, type TablerIcon } from '@tabler/icons-react'
import { useEffect, useRef, useState } from 'react'
import { Badge } from '../components/Badge'
import { Button } from '../components/Button'
import { Card } from '../components/Card'

// Pantalla de citas de Faro: la persona ve sus próximas citas y puede
// cancelarlas. Las citas son de ejemplo y los cambios no se guardan: al
// recargar la página vuelven a aparecer como al principio.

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
    professional: 'Dra. Marta Soler',
    date: 'Martes 12 de enero de 2027, 10:30',
    place: 'Clínica Dental Alameda',
    icon: IconDental,
  },
  {
    id: 'medicina-general',
    title: 'Medicina general',
    professional: 'Dr. Luis Ferrer',
    date: 'Miércoles 3 de febrero de 2027, 09:15',
    place: 'Centro de Salud Norte',
    icon: IconStethoscope,
  },
  {
    id: 'vista',
    title: 'Revisión de la vista',
    professional: 'Dra. Inés Vidal',
    date: 'Jueves 18 de marzo de 2027, 17:00',
    place: 'Centro Óptico Mirador',
    icon: IconEye,
  },
]

// Aspecto propio del botón de cancelar cita: rojo #e11d48 (más oscuro con el
// ratón encima y al pulsar) y esquinas de 16 px, frente a los 8 px del resto.
// El «!» hace que estas clases ganen a las que ya trae Button.
const cancelButtonClasses =
  'rounded-2xl! bg-[#e11d48]! enabled:hover:bg-[#be123c]! enabled:active:bg-[#9f1239]! focus-visible:outline-[#e11d48]!'

export default function Citas() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="text-2xl font-semibold text-slate-900">Citas</h1>
      <p className="mt-1 text-slate-600">
        Consulta tus citas y cancela las que no necesites.
      </p>

      <h2 className="mt-8 text-lg font-semibold text-slate-900">Próximas citas</h2>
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

// 'kept' es igual que 'initial', pero después de decidir no cancelar.
type Step = 'initial' | 'confirming' | 'kept' | 'cancelled'

function AppointmentCard({ appointment }: { appointment: Appointment }) {
  const [step, setStep] = useState<Step>('initial')
  const buttonRef = useRef<HTMLButtonElement>(null)
  const messageRef = useRef<HTMLParagraphElement>(null)

  // Al cambiar de paso desaparece el botón pulsado. Se lleva el foco a lo que
  // lo sustituye para no perder el sitio con teclado o lector de pantalla.
  useEffect(() => {
    if (step === 'initial') return
    const target = step === 'cancelled' ? messageRef.current : buttonRef.current
    target?.focus()
  }, [step])

  const questionId = `cancelar-${appointment.id}`

  return (
    <Card
      icon={appointment.icon}
      title={appointment.title}
      description={`${appointment.professional} · ${appointment.place}`}
      footer={
        step === 'cancelled' ? (
          <p ref={messageRef} tabIndex={-1} className="text-sm text-slate-600 outline-none">
            Has cancelado esta cita.
          </p>
        ) : step === 'confirming' ? (
          <div
            key="confirm"
            role="group"
            aria-labelledby={questionId}
            className="flex flex-wrap items-center gap-2"
          >
            <p id={questionId} className="w-full text-sm font-medium text-slate-900">
              ¿Seguro que quieres cancelar esta cita?
            </p>
            <Button
              ref={buttonRef}
              variant="secondary"
              aria-describedby={questionId}
              onClick={() => setStep('kept')}
            >
              Mantener cita
            </Button>
            <Button
              variant="danger"
              className={cancelButtonClasses}
              onClick={() => setStep('cancelled')}
            >
              Sí, cancelar
            </Button>
          </div>
        ) : (
          <Button
            key="cancel"
            ref={buttonRef}
            variant="danger"
            className={cancelButtonClasses}
            onClick={() => setStep('confirming')}
          >
            Cancelar cita
            <span className="sr-only">: {appointment.title}, {appointment.date}</span>
          </Button>
        )
      }
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="flex items-center gap-2 text-sm text-slate-900">
          <IconCalendarEvent size={18} aria-hidden="true" className="shrink-0 text-slate-500" />
          {appointment.date}
        </p>
        {step === 'cancelled' ? (
          <Badge variant="danger" size="sm">Cancelada</Badge>
        ) : (
          <Badge variant="success" size="sm">Confirmada</Badge>
        )}
      </div>
    </Card>
  )
}
