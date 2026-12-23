import {
  IconCalendarEvent,
  IconDental,
  IconEye,
  IconStethoscope,
  type TablerIcon,
} from '@tabler/icons-react'
import { useRef, useState } from 'react'
import { Badge } from '../components/Badge'
import { Button } from '../components/Button'
import { Card } from '../components/Card'

// Pantalla de citas de Faro: las próximas citas, con la opción de cancelarlas.
// Las citas son de ejemplo: al recargar la página vuelven a su estado inicial.

type Appointment = {
  id: string
  title: string
  professional: string
  place: string
  date: string
  icon: TablerIcon
  cancelled: boolean
}

const exampleAppointments: Appointment[] = [
  {
    id: 'dentista',
    title: 'Dentista',
    professional: 'Dra. Marta Ruiz',
    place: 'Clínica Dental Sol',
    date: '2027-01-12T10:30',
    icon: IconDental,
    cancelled: false,
  },
  {
    id: 'medicina-general',
    title: 'Medicina general',
    professional: 'Dr. Javier Soto',
    place: 'Centro de Salud Norte',
    date: '2027-01-21T09:15',
    icon: IconStethoscope,
    cancelled: false,
  },
  {
    id: 'vista',
    title: 'Revisión de la vista',
    professional: 'Dra. Elena Gil',
    place: 'Centro Óptico Mirador',
    date: '2027-02-04T17:00',
    icon: IconEye,
    cancelled: false,
  },
]

// Aspecto propio del botón de cancelar cita: rojo #e11d48 y esquinas de 16 px
// (los demás botones llevan 8 px). El «!» hace que gane al estilo de Button.
const cancelButtonClasses =
  'rounded-2xl! bg-[#e11d48]! enabled:hover:bg-[#be123c]! enabled:active:bg-[#9f1239]! focus-visible:outline-[#e11d48]!'

function formatDate(date: string) {
  return new Date(date).toLocaleString('es-ES', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export default function Citas() {
  const [appointments, setAppointments] = useState(exampleAppointments)
  const [selected, setSelected] = useState<Appointment | null>(null)
  const [notice, setNotice] = useState('')
  const dialogRef = useRef<HTMLDialogElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)

  function askToCancel(appointment: Appointment) {
    setSelected(appointment)
    dialogRef.current?.showModal()
  }

  function confirmCancel() {
    if (!selected) return
    setAppointments((prev) =>
      prev.map((a) => (a.id === selected.id ? { ...a, cancelled: true } : a)),
    )
    setNotice(`Has cancelado la cita: ${selected.title}.`)
    dialogRef.current?.close()
    // El botón de esa cita desaparece, así que el foco pasa al título.
    headingRef.current?.focus()
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="text-2xl font-semibold">Citas</h1>
      <h2
        ref={headingRef}
        tabIndex={-1}
        className="mt-1 text-slate-600 outline-none"
      >
        Tus próximas citas
      </h2>
      <p role="status" className="mt-4 text-sm text-slate-600">
        {notice}
      </p>

      <ul className="mt-4 flex flex-col gap-4">
        {appointments.map((appointment) => (
          <li key={appointment.id}>
            <Card
              icon={appointment.icon}
              title={appointment.title}
              description={`${appointment.professional} · ${appointment.place}`}
              footer={
                appointment.cancelled ? (
                  <Badge variant="danger">Cita cancelada</Badge>
                ) : (
                  <Button
                    variant="danger"
                    className={cancelButtonClasses}
                    aria-label={`Cancelar cita: ${appointment.title}`}
                    onClick={() => askToCancel(appointment)}
                  >
                    Cancelar cita
                  </Button>
                )
              }
            >
              <p className="flex items-center gap-2 text-sm">
                <IconCalendarEvent
                  size={18}
                  aria-hidden="true"
                  className="shrink-0 text-slate-600"
                />
                <time
                  dateTime={appointment.date}
                  className={
                    appointment.cancelled ? 'text-slate-600 line-through' : ''
                  }
                >
                  {formatDate(appointment.date)}
                </time>
              </p>
            </Card>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-labelledby="cancelar-titulo"
        aria-describedby="cancelar-detalle"
        className="m-auto w-[calc(100%-2rem)] max-w-md rounded-xl bg-white p-5 text-slate-900 shadow-md backdrop:bg-slate-900/50"
      >
        <h2 id="cancelar-titulo" className="text-base font-semibold">
          ¿Quieres cancelar esta cita?
        </h2>
        <p id="cancelar-detalle" className="mt-1 text-sm text-slate-600">
          {selected && `${selected.title}, ${formatDate(selected.date)}.`}
        </p>
        <div className="mt-5 flex flex-wrap justify-end gap-2">
          <Button
            variant="secondary"
            onClick={() => dialogRef.current?.close()}
          >
            Mantener cita
          </Button>
          <Button
            variant="danger"
            className={cancelButtonClasses}
            onClick={confirmCancel}
          >
            Sí, cancelar cita
          </Button>
        </div>
      </dialog>
    </main>
  )
}
