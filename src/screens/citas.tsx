import {
  IconCalendarOff,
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
// cancelarlas. Las citas son de ejemplo: al recargar, vuelven a su estado
// inicial.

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
    title: 'Dentista',
    professional: 'Dra. Marta Ruiz',
    date: 'Martes, 12 de enero de 2027, 10:30',
    place: 'Clínica Dental Sol, consulta 2',
    icon: IconDental,
    cancelled: false,
  },
  {
    id: 'medicina-general',
    title: 'Medicina general',
    professional: 'Dr. Luis Ortega',
    date: 'Jueves, 21 de enero de 2027, 9:15',
    place: 'Centro de Salud Norte, consulta 14',
    icon: IconStethoscope,
    cancelled: false,
  },
  {
    id: 'vista',
    title: 'Revisión de la vista',
    professional: 'Dra. Ana Vidal',
    date: 'Miércoles, 3 de febrero de 2027, 17:00',
    place: 'Centro Óptico Sur, planta 1',
    icon: IconEye,
    cancelled: false,
  },
]

export default function Citas() {
  const [appointments, setAppointments] = useState(exampleAppointments)
  const [selected, setSelected] = useState<Appointment | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)

  const lastCancelled = appointments.find(
    (a) => a.id === selected?.id && a.cancelled,
  )

  function askToCancel(appointment: Appointment) {
    setSelected(appointment)
    dialogRef.current?.showModal()
  }

  function confirmCancel() {
    setAppointments((prev) =>
      prev.map((a) => (a.id === selected?.id ? { ...a, cancelled: true } : a)),
    )
    dialogRef.current?.close()
    // El botón que abrió el aviso desaparece: el foco pasa al título.
    headingRef.current?.focus()
  }

  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-5 px-4 py-10">
      <h1
        ref={headingRef}
        tabIndex={-1}
        className="text-2xl font-semibold outline-none"
      >
        Citas
      </h1>

      <section aria-labelledby="proximas-citas" className="flex flex-col gap-4">
        <h2 id="proximas-citas" className="text-base font-semibold">
          Próximas citas
        </h2>
        <ul className="flex flex-col gap-4">
          {appointments.map((appointment) => (
            <li key={appointment.id}>
              <Card
                icon={appointment.icon}
                title={appointment.title}
                description={appointment.professional}
                footer={
                  appointment.cancelled ? (
                    <Badge icon={IconCalendarOff}>Cita cancelada</Badge>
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
                <p className="text-sm font-medium">{appointment.date}</p>
                <p className="text-sm text-slate-600">{appointment.place}</p>
              </Card>
            </li>
          ))}
        </ul>
      </section>

      {/* Aviso para lectores de pantalla */}
      <p role="status" className="sr-only">
        {lastCancelled && `Cita cancelada: ${lastCancelled.title}`}
      </p>

      <dialog
        ref={dialogRef}
        aria-labelledby="cancelar-titulo"
        aria-describedby="cancelar-detalle"
        className="m-auto w-full max-w-md rounded-xl bg-white p-5 text-slate-900 shadow-md backdrop:bg-slate-900/50"
      >
        <h2 id="cancelar-titulo" className="text-base font-semibold">
          ¿Quieres cancelar esta cita?
        </h2>
        <p id="cancelar-detalle" className="mt-1 text-sm text-slate-600">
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

// Botón de cancelar cita: rojo #e11d48 y esquinas de 12 px, en lugar del rojo
// y los 8 px de Button `danger`. Los «!» hacen que estas clases ganen siempre
// a las de Button. #be123c y #9f1239 son tonos más oscuros del mismo rojo.
function CancelButton(props: Omit<ButtonProps, 'variant' | 'className'>) {
  return (
    <Button
      variant="danger"
      className="rounded-xl! bg-[#e11d48]! enabled:hover:bg-[#be123c]! enabled:active:bg-[#9f1239]! focus-visible:outline-[#e11d48]!"
      {...props}
    />
  )
}
