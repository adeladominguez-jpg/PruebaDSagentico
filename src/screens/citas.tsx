import {
  IconCalendarX,
  IconDental,
  IconEye,
  IconStethoscope,
  type TablerIcon,
} from '@tabler/icons-react'
import { useState } from 'react'
import { Badge } from '../components/Badge'
import { Button, type ButtonProps } from '../components/Button'
import { Card } from '../components/Card'

// Pantalla de citas de Faro: las próximas citas, con la opción de cancelarlas.
// Las citas son de ejemplo y no se guardan: al recargar, vuelven a aparecer.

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
    id: 'ejemplo-1',
    specialty: 'Dentista',
    professional: 'Dra. Marta Ruiz',
    date: 'Martes, 12 de enero de 2027, 10:30',
    place: 'Clínica Dental Sol, consulta 2',
    icon: IconDental,
  },
  {
    id: 'ejemplo-2',
    specialty: 'Medicina general',
    professional: 'Dr. Javier Soto',
    date: 'Jueves, 21 de enero de 2027, 09:15',
    place: 'Centro de Salud Norte, consulta 14',
    icon: IconStethoscope,
  },
  {
    id: 'ejemplo-3',
    specialty: 'Revisión de la vista',
    professional: 'Dra. Elena Vidal',
    date: 'Miércoles, 3 de febrero de 2027, 17:00',
    place: 'Centro Óptico Faro, planta 1',
    icon: IconEye,
  },
]

export default function Citas() {
  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-4 px-4 py-6">
      <h1 className="text-2xl font-semibold">Citas</h1>
      <h2 className="text-base font-semibold">Próximas citas</h2>
      <ul className="flex flex-col gap-4">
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
  const [status, setStatus] = useState<
    'scheduled' | 'confirming' | 'kept' | 'cancelled'
  >('scheduled')
  const { specialty, professional, date, place, icon } = appointment

  // Al cambiar de paso, el foco pasa al elemento nuevo para que quien usa
  // teclado o lector de pantalla no pierda el sitio.
  return (
    <Card
      icon={icon}
      title={specialty}
      description={professional}
      footer={
        status === 'cancelled' ? (
          <p ref={focusOnMount} tabIndex={-1} className="outline-none">
            <Badge icon={IconCalendarX}>Cita cancelada</Badge>
          </p>
        ) : status === 'confirming' ? (
          <>
            <p className="w-full text-sm" id={`${appointment.id}-pregunta`}>
              ¿Seguro que quieres cancelar esta cita?
            </p>
            <CancelButton onClick={() => setStatus('cancelled')}>
              Sí, cancelar
            </CancelButton>
            <Button
              variant="secondary"
              autoFocus
              aria-describedby={`${appointment.id}-pregunta`}
              onClick={() => setStatus('kept')}
            >
              Mantener cita
            </Button>
          </>
        ) : (
          <CancelButton
            icon={IconCalendarX}
            autoFocus={status === 'kept'}
            aria-label={`Cancelar cita: ${specialty}`}
            onClick={() => setStatus('confirming')}
          >
            Cancelar cita
          </CancelButton>
        )
      }
    >
      <p className="text-sm font-medium">{date}</p>
      <p className="text-sm text-slate-600">{place}</p>
    </Card>
  )
}

function focusOnMount(element: HTMLElement | null) {
  element?.focus()
}

// Botón de cancelar con el rojo (#e11d48) y las esquinas (16 px, frente a los
// 8 px del resto) pedidos para esta pantalla. El «!» hace que estos valores
// ganen a los que trae la variante danger de Button.
function CancelButton(props: Omit<ButtonProps, 'variant' | 'className'>) {
  return (
    <Button
      {...props}
      variant="danger"
      className="rounded-2xl! bg-[#e11d48]! enabled:hover:bg-[#be123c]! enabled:active:bg-[#9f1239]! focus-visible:outline-[#e11d48]!"
    />
  )
}
