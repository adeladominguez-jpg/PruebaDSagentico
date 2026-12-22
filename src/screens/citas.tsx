import {
  IconCalendarEvent,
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
  date: string
  place: string
  icon: TablerIcon
}

const exampleAppointments: Appointment[] = [
  {
    id: 'dentista',
    title: 'Dentista',
    date: 'Jueves, 14 de enero de 2027, 10:30',
    place: 'Clínica dental, consulta 2',
    icon: IconDental,
  },
  {
    id: 'medicina-general',
    title: 'Medicina general',
    date: 'Miércoles, 3 de febrero de 2027, 09:15',
    place: 'Centro de salud, consulta 5',
    icon: IconStethoscope,
  },
  {
    id: 'vista',
    title: 'Revisión de la vista',
    date: 'Martes, 9 de marzo de 2027, 17:00',
    place: 'Centro de especialidades, planta 1',
    icon: IconEye,
  },
]

// Aspecto propio del botón de cancelar cita: rojo #e11d48 y esquinas de 16 px
// (los demás botones tienen 8 px). El «!» hace que estas clases ganen a las
// que ya trae Button.
const cancelButtonClasses =
  'rounded-2xl! bg-[#e11d48]! enabled:hover:bg-rose-700! enabled:active:bg-rose-800! focus-visible:outline-[#e11d48]!'

export default function Citas() {
  const [cancelledIds, setCancelledIds] = useState<string[]>([])

  function cancel(id: string) {
    setCancelledIds((prev) => [...prev, id])
  }

  function restore(id: string) {
    setCancelledIds((prev) => prev.filter((cancelledId) => cancelledId !== id))
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-2xl font-semibold">Citas</h1>
      <h2 className="mt-1 text-slate-600">Tus próximas citas</h2>

      <ul className="mt-6 flex flex-col gap-4">
        {exampleAppointments.map(({ id, title, date, place, icon }) => {
          const isCancelled = cancelledIds.includes(id)

          return (
            <li key={id}>
              <Card
                icon={icon}
                title={title}
                description={place}
                footer={
                  isCancelled ? (
                    <Button
                      variant="secondary"
                      aria-label={`Deshacer la cancelación: ${title}`}
                      onClick={() => restore(id)}
                    >
                      Deshacer
                    </Button>
                  ) : (
                    <Button
                      variant="danger"
                      className={cancelButtonClasses}
                      aria-label={`Cancelar cita: ${title}`}
                      onClick={() => cancel(id)}
                    >
                      Cancelar cita
                    </Button>
                  )
                }
              >
                <div className="flex flex-wrap items-center gap-3">
                  <p className="flex items-center gap-2 text-sm">
                    <IconCalendarEvent
                      size={18}
                      aria-hidden="true"
                      className="shrink-0 text-slate-500"
                    />
                    <span className={isCancelled ? 'line-through' : undefined}>
                      {date}
                    </span>
                  </p>
                  <span role="status">
                    {isCancelled && (
                      <Badge variant="danger" size="sm">
                        Cita cancelada
                      </Badge>
                    )}
                  </span>
                </div>
              </Card>
            </li>
          )
        })}
      </ul>
    </main>
  )
}
