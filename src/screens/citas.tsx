import {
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

// Pantalla de citas de Faro: las próximas citas, con la opción de cancelarlas.
// Los datos son de ejemplo y los cambios se pierden al recargar la página.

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
    place: 'Clínica Dental Sol, consulta 2',
    icon: IconDental,
  },
  {
    id: 'medicina-general',
    title: 'Medicina general',
    professional: 'Dr. Luis Ortega',
    date: 'Jueves, 21 de enero de 2027, 09:15',
    place: 'Centro de Salud Norte, consulta 14',
    icon: IconStethoscope,
  },
  {
    id: 'vista',
    title: 'Revisión de la vista',
    professional: 'Dra. Elena Campos',
    date: 'Miércoles, 3 de febrero de 2027, 17:00',
    place: 'Centro Óptico Faro, planta 1',
    icon: IconEye,
  },
]

// Color y esquinas propios del botón de cancelar cita. El «!» hace que ganen
// a los de la variante danger de Button, que usa red-700 y rounded-lg.
const cancelButtonClasses =
  'rounded-2xl! bg-[#e11d48]! enabled:hover:bg-[#be123c]! enabled:active:bg-[#9f1239]! focus-visible:outline-[#e11d48]!'

export default function Citas() {
  const [cancelledIds, setCancelledIds] = useState<string[]>([])
  // Última cita modificada: su nuevo botón recibe el foco, para no perder el
  // sitio al usar el teclado.
  const [lastChangedId, setLastChangedId] = useState<string>()

  function cancel(id: string) {
    setCancelledIds((prev) => [...prev, id])
    setLastChangedId(id)
  }

  function restore(id: string) {
    setCancelledIds((prev) => prev.filter((cancelledId) => cancelledId !== id))
    setLastChangedId(id)
  }

  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-5 px-4 py-10">
      <h1 className="text-2xl font-semibold">Citas</h1>
      <h2 className="text-base font-semibold">Próximas citas</h2>

      <ul className="flex flex-col gap-4">
        {exampleAppointments.map((appointment) => {
          const { id, title, professional, date, place, icon } = appointment
          const isCancelled = cancelledIds.includes(id)
          const shouldFocus = lastChangedId === id

          return (
            <li key={id}>
              <Card
                icon={icon}
                title={title}
                description={professional}
                footer={
                  isCancelled ? (
                    <>
                      <Badge variant="danger">Cita cancelada</Badge>
                      <Button
                        key="restore"
                        variant="secondary"
                        className="ml-auto"
                        autoFocus={shouldFocus}
                        aria-label={`Deshacer la cancelación: ${title}`}
                        onClick={() => restore(id)}
                      >
                        Deshacer
                      </Button>
                    </>
                  ) : (
                    <Button
                      key="cancel"
                      variant="danger"
                      icon={IconCalendarX}
                      className={cancelButtonClasses}
                      autoFocus={shouldFocus}
                      aria-label={`Cancelar cita: ${title}`}
                      onClick={() => cancel(id)}
                    >
                      Cancelar cita
                    </Button>
                  )
                }
              >
                <div
                  className={`flex flex-col gap-1 text-sm ${isCancelled ? 'line-through' : ''}`}
                >
                  <p className="font-medium">{date}</p>
                  <p className="text-slate-600">{place}</p>
                </div>
              </Card>
            </li>
          )
        })}
      </ul>
    </main>
  )
}
