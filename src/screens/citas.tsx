import {
  IconCalendarEvent,
  IconCalendarX,
  IconDental,
  IconEye,
  IconMapPin,
} from '@tabler/icons-react'
import type { TablerIcon } from '@tabler/icons-react'
import { useRef, useState } from 'react'
import { Badge } from '../components/Badge'
import { Button } from '../components/Button'
import type { ButtonProps } from '../components/Button'
import { Card } from '../components/Card'

// Pantalla de citas de Faro: las próximas citas, con la opción de cancelarlas.
// Las citas son de ejemplo: al recargar la página vuelven a su estado inicial.

type Appointment = {
  id: string
  title: string
  professional: string
  date: string
  place: string
  icon: TablerIcon
  cancelled: boolean
}

const exampleAppointments: Appointment[] = [
  {
    id: 'dentista',
    title: 'Revisión dental',
    professional: 'Dra. Marta Ruiz',
    date: 'Jueves, 14 de enero de 2027, 10:30',
    place: 'Clínica Dental Sol, consulta 2',
    icon: IconDental,
    cancelled: false,
  },
  {
    id: 'vista',
    title: 'Revisión de la vista',
    professional: 'Dr. Javier Molina',
    date: 'Martes, 2 de febrero de 2027, 17:00',
    place: 'Centro de Salud Norte, planta 1',
    icon: IconEye,
    cancelled: false,
  },
]

export default function Appointments() {
  const [appointments, setAppointments] = useState(exampleAppointments)
  const [selected, setSelected] = useState<Appointment | null>(null)
  const [statusMessage, setStatusMessage] = useState('')
  const dialogRef = useRef<HTMLDialogElement>(null)

  function askToCancel(appointment: Appointment) {
    setSelected(appointment)
    dialogRef.current?.showModal()
  }

  function confirmCancel() {
    if (!selected) return
    setAppointments((prev) =>
      prev.map((a) => (a.id === selected.id ? { ...a, cancelled: true } : a)),
    )
    setStatusMessage(`Cita cancelada: ${selected.title}`)
    dialogRef.current?.close()
  }

  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-5 px-4 py-8">
      <header className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold">Citas</h1>
        <p className="text-sm text-slate-600">
          Consulta tus próximas citas y cancela las que no necesites.
        </p>
      </header>

      <p role="status" className="sr-only">
        {statusMessage}
      </p>

      <section aria-labelledby="proximas-citas" className="flex flex-col gap-4">
        <h2 id="proximas-citas" className="text-base font-semibold">
          Próximas citas
        </h2>
        {appointments.map((appointment) => (
          <Card
            key={appointment.id}
            icon={appointment.icon}
            title={appointment.title}
            description={appointment.professional}
            footer={
              appointment.cancelled ? (
                <Badge icon={IconCalendarX}>Cita cancelada</Badge>
              ) : (
                <CancelButton
                  icon={IconCalendarX}
                  aria-label={`Cancelar cita: ${appointment.title}`}
                  onClick={() => askToCancel(appointment)}
                >
                  Cancelar cita
                </CancelButton>
              )
            }
          >
            <ul className="flex flex-col gap-2 text-sm">
              <li className="flex items-center gap-2">
                <IconCalendarEvent
                  size={18}
                  aria-hidden="true"
                  className="shrink-0 text-slate-500"
                />
                {appointment.date}
              </li>
              <li className="flex items-center gap-2">
                <IconMapPin
                  size={18}
                  aria-hidden="true"
                  className="shrink-0 text-slate-500"
                />
                {appointment.place}
              </li>
            </ul>
          </Card>
        ))}
      </section>

      {/* Confirmación, para no cancelar una cita sin querer */}
      <dialog
        ref={dialogRef}
        aria-labelledby="titulo-confirmar"
        aria-describedby="texto-confirmar"
        className="m-auto w-full max-w-sm rounded-xl bg-white p-5 text-slate-900 shadow-md backdrop:bg-slate-900/50"
      >
        <h2 id="titulo-confirmar" className="text-base font-semibold">
          ¿Quieres cancelar esta cita?
        </h2>
        <p id="texto-confirmar" className="mt-1 text-sm text-slate-600">
          {selected?.title} con {selected?.professional}. {selected?.date}.
        </p>
        <div className="mt-5 flex flex-wrap justify-end gap-2">
          <Button variant="secondary" onClick={() => dialogRef.current?.close()}>
            Mantener cita
          </Button>
          <CancelButton onClick={confirmCancel}>Sí, cancelar</CancelButton>
        </div>
      </dialog>
    </main>
  )
}

// Botón de cancelar cita: rojo #e11d48 y esquinas de 16 px, frente a los 8 px
// del resto de botones. El «!» hace que estas clases ganen a las de Button.
function CancelButton(props: Omit<ButtonProps, 'variant' | 'className'>) {
  return (
    <Button
      {...props}
      variant="danger"
      className="rounded-2xl! bg-[#e11d48]! enabled:hover:bg-rose-700! enabled:active:bg-rose-800! focus-visible:outline-[#e11d48]!"
    />
  )
}
