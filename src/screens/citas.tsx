import {
  IconCalendarEvent,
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

// Pantalla de citas de Faro: la persona ve sus próximas citas y puede
// cancelarlas. Las citas son de ejemplo: al recargar vuelven a aparecer.

type Appointment = {
  id: string
  title: string
  professional: string
  place: string
  date: string
  time: string
  icon: TablerIcon
}

const exampleAppointments: Appointment[] = [
  {
    id: 'dentista',
    title: 'Dentista',
    professional: 'Dra. Marta Ruiz',
    place: 'Clínica Dental Sol',
    date: 'Jueves, 14 de enero de 2027',
    time: '10:30',
    icon: IconDental,
  },
  {
    id: 'vista',
    title: 'Revisión de la vista',
    professional: 'Dr. Pablo Serrano',
    place: 'Centro Óptico Norte',
    date: 'Miércoles, 3 de febrero de 2027',
    time: '17:00',
    icon: IconEye,
  },
  {
    id: 'medicina-general',
    title: 'Medicina general',
    professional: 'Dra. Lucía Gómez',
    place: 'Centro de Salud Río',
    date: 'Martes, 9 de marzo de 2027',
    time: '09:15',
    icon: IconStethoscope,
  },
]

export default function Citas() {
  const [cancelledIds, setCancelledIds] = useState<string[]>([])
  const [selected, setSelected] = useState<Appointment | null>(null)
  const [announcement, setAnnouncement] = useState('')
  const dialogRef = useRef<HTMLDialogElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)

  function askToCancel(appointment: Appointment) {
    setSelected(appointment)
    dialogRef.current?.showModal()
  }

  function confirmCancel() {
    if (!selected) return
    setCancelledIds((prev) => [...prev, selected.id])
    setAnnouncement(`Cita cancelada: ${selected.title}, ${selected.date}.`)
    dialogRef.current?.close()
    // El botón que abrió el aviso desaparece: el foco pasa al título.
    headingRef.current?.focus()
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="text-2xl font-semibold text-slate-900">Citas</h1>
      <h2
        ref={headingRef}
        tabIndex={-1}
        className="mt-1 text-base text-slate-600 outline-none"
      >
        Tus próximas citas
      </h2>
      <p role="status" className="sr-only">
        {announcement}
      </p>

      <ul className="mt-6 flex flex-col gap-4">
        {exampleAppointments.map((appointment) => {
          const isCancelled = cancelledIds.includes(appointment.id)

          return (
            <li key={appointment.id}>
              <Card
                icon={appointment.icon}
                title={appointment.title}
                description={`${appointment.professional} · ${appointment.place}`}
                footer={
                  isCancelled ? (
                    <Badge icon={IconCalendarX}>Cita cancelada</Badge>
                  ) : (
                    <CancelButton
                      aria-label={`Cancelar cita: ${appointment.title}`}
                      onClick={() => askToCancel(appointment)}
                    >
                      Cancelar cita
                    </CancelButton>
                  )
                }
              >
                <p
                  className={`flex items-center gap-2 text-sm ${
                    isCancelled ? 'text-slate-600 line-through' : 'text-slate-900'
                  }`}
                >
                  <IconCalendarEvent
                    size={18}
                    aria-hidden="true"
                    className="shrink-0 text-slate-500"
                  />
                  {appointment.date}, {appointment.time}
                </p>
              </Card>
            </li>
          )
        })}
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
          {selected &&
            `${selected.title} con ${selected.professional}. ${selected.date}, ${selected.time}.`}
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

// Botón de cancelar cita: rojo #e11d48 y esquinas de 16 px (los demás, 8 px).
// Las clases llevan «!» para imponerse a las de la variante danger de Button.
function CancelButton(props: Omit<ButtonProps, 'variant' | 'className'>) {
  return (
    <Button
      {...props}
      variant="danger"
      className="rounded-2xl! bg-[#e11d48]! enabled:hover:bg-[#be123c]! enabled:active:bg-[#9f1239]! focus-visible:outline-[#e11d48]!"
    />
  )
}
