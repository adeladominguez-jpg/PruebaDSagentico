import { IconCalendar } from '@tabler/icons-react'
import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { Button, Card, Dialog, Toast } from '@/components'

// Pantalla de citas de Faro: enseña las próximas citas y deja cancelarlas,
// confirmándolo antes. Las citas son de ejemplo: al recargar, vuelven a salir.

type Appointment = {
  id: string
  title: string
  date: string
  professional: string
}

const exampleAppointments: Appointment[] = [
  {
    id: 'ejemplo-1',
    title: 'Medicina general',
    date: '12 de enero a las 10:30',
    professional: 'la doctora Ruiz',
  },
  {
    id: 'ejemplo-2',
    title: 'Dentista',
    date: '21 de enero a las 17:00',
    professional: 'el doctor Vidal',
  },
  {
    id: 'ejemplo-3',
    title: 'Revisión de la vista',
    date: '3 de febrero a las 9:15',
    professional: 'la doctora Molina',
  },
]

export default function Appointments() {
  const [appointments, setAppointments] = useState(exampleAppointments)
  // La cita que se está a punto de cancelar. Si hay una, el diálogo está abierto.
  const [selected, setSelected] = useState<Appointment | null>(null)
  const [isToastOpen, setIsToastOpen] = useState(false)
  const titleRef = useRef<HTMLHeadingElement>(null)

  function askToCancel(appointment: Appointment) {
    // Se cierra el aviso anterior para que el lector de pantalla diga el nuevo.
    setIsToastOpen(false)
    setSelected(appointment)
  }

  function cancelAppointment() {
    if (!selected) return
    flushSync(() => {
      setAppointments((prev) => prev.filter(({ id }) => id !== selected.id))
      setSelected(null)
      setIsToastOpen(true)
    })
    // El botón que abrió el diálogo ya no existe: sin esto, quien usa el
    // teclado o un lector de pantalla perdería su sitio.
    titleRef.current?.focus()
  }

  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-space-xl p-space-lg">
      <h1 ref={titleRef} tabIndex={-1}>
        Mis citas
      </h1>

      {appointments.length === 0 ? (
        <Card
          iconStart={IconCalendar}
          title="Sin citas pendientes"
          titleLevel={2}
          description="Cuando tengas una cita nueva, la verás aquí."
        />
      ) : (
        <ul className="flex flex-col gap-space-lg">
          {appointments.map((appointment) => (
            <li key={appointment.id}>
              <Card
                iconStart={IconCalendar}
                title={appointment.title}
                titleLevel={2}
                description={`${appointment.date}, con ${appointment.professional}`}
                footer={
                  <Button variant="error" onClick={() => askToCancel(appointment)}>
                    Cancelar cita
                  </Button>
                }
              />
            </li>
          ))}
        </ul>
      )}

      <Dialog
        open={selected !== null}
        onClose={() => setSelected(null)}
        title="¿Cancelar la cita?"
        description={
          selected
            ? `${selected.title}, ${selected.date}, con ${selected.professional}. Desaparecerá de tu lista y, si cambias de idea, tendrás que pedir otra.`
            : undefined
        }
        footer={
          <>
            <Button variant="secondary" onClick={() => setSelected(null)}>
              Mantener cita
            </Button>
            <Button variant="error" onClick={cancelAppointment}>
              Cancelar cita
            </Button>
          </>
        }
      />

      <Toast open={isToastOpen} onClose={() => setIsToastOpen(false)}>
        Cita cancelada
      </Toast>
    </main>
  )
}
