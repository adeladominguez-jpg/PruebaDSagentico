import {
  IconCalendarX,
  IconDental,
  IconEye,
  IconStethoscope,
  type TablerIcon,
} from '@tabler/icons-react'
import { useRef, useState } from 'react'
import { Badge } from '../components/Badge'
import { Button, type ButtonProps } from '../components/Button'
import { Card } from '../components/Card'

// Pantalla de citas de Faro: las próximas citas, con la opción de cancelarlas.
// Las citas son de ejemplo: los cambios se pierden al recargar la página.

type Appointment = {
  id: string
  title: string
  professional: string
  date: string
  time: string
  place: string
  icon: TablerIcon
  cancelled: boolean
}

const exampleAppointments: Appointment[] = [
  {
    id: 'dentista',
    title: 'Dentista',
    professional: 'Dra. Marta Ruiz',
    date: 'Martes, 12 de enero de 2027',
    time: '10:30',
    place: 'Clínica Dental Sol, consulta 2',
    icon: IconDental,
    cancelled: false,
  },
  {
    id: 'medicina-general',
    title: 'Medicina general',
    professional: 'Dr. Javier Soto',
    date: 'Jueves, 28 de enero de 2027',
    time: '09:15',
    place: 'Centro de Salud Norte, consulta 14',
    icon: IconStethoscope,
    cancelled: false,
  },
  {
    id: 'vista',
    title: 'Revisión de la vista',
    professional: 'Dra. Elena Vidal',
    date: 'Martes, 9 de febrero de 2027',
    time: '17:00',
    place: 'Centro Oftalmológico Mar, planta 1',
    icon: IconEye,
    cancelled: false,
  },
]

export default function Citas() {
  const [appointments, setAppointments] = useState(exampleAppointments)
  const [selected, setSelected] = useState<Appointment | null>(null)
  const [notice, setNotice] = useState('')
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
    setNotice(`Cita cancelada: ${selected.title}, ${selected.date}.`)
    dialogRef.current?.close()
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-10 text-slate-900">
      <h1 className="text-2xl font-semibold">Citas</h1>
      <p className="mt-2 text-slate-600">
        Consulta tus próximas citas y cancela las que no necesites.
      </p>
      <p role="status" className="sr-only">
        {notice}
      </p>

      <h2 className="mt-8 text-lg font-semibold">Próximas citas</h2>
      <ul className="mt-4 flex flex-col gap-4">
        {appointments.map((appointment) => (
          <li key={appointment.id}>
            <Card
              icon={appointment.icon}
              title={appointment.title}
              description={appointment.professional}
              footer={
                appointment.cancelled ? (
                  <Badge variant="neutral">Cancelada</Badge>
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
              <p className="text-sm font-medium">
                {appointment.date}, {appointment.time}
              </p>
              <p className="mt-1 text-sm text-slate-600">{appointment.place}</p>
            </Card>
          </li>
        ))}
      </ul>

      {/* Confirmación, para que nadie cancele una cita sin querer. */}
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
          {selected &&
            `${selected.title} con ${selected.professional}. ${selected.date}, ${selected.time}.`}
        </p>
        <div className="mt-5 flex flex-wrap justify-end gap-2">
          <Button
            variant="secondary"
            onClick={() => dialogRef.current?.close()}
          >
            Mantener cita
          </Button>
          <CancelButton onClick={confirmCancel}>Sí, cancelar</CancelButton>
        </div>
      </dialog>
    </main>
  )
}

// Rojo #e11d48 y esquinas de 16 px (los demás botones tienen 8 px).
// El «!» hace que estas clases ganen a las que Button ya trae.
function CancelButton(props: Omit<ButtonProps, 'variant' | 'className'>) {
  return (
    <Button
      variant="danger"
      className="rounded-2xl! bg-[#e11d48]! enabled:hover:bg-[#be123c]! enabled:active:bg-[#9f1239]! focus-visible:outline-[#e11d48]!"
      {...props}
    />
  )
}
