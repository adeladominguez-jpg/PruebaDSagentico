import { IconDental, IconEye, IconStethoscope, type TablerIcon } from '@tabler/icons-react'
import { useEffect, useRef, useState } from 'react'
import { Button, Card, Dialog, PageTitle, Toast } from '@/components'

type Appointment = {
  id: string
  title: string
  date: string
  professional: string
  place: string
  icon: TablerIcon
}

// Citas de ejemplo: la app todavía no tiene datos de verdad.
const initialAppointments: Appointment[] = [
  {
    id: 'dentista',
    title: 'Dentista',
    date: '12 de enero a las 10:30',
    professional: 'la doctora Ruiz',
    place: 'Clínica Dental Centro, consulta 2',
    icon: IconDental,
  },
  {
    id: 'vista',
    title: 'Revisión de la vista',
    date: '3 de febrero a las 17:00',
    professional: 'el doctor Vega',
    place: 'Centro de Salud Norte, planta 1',
    icon: IconEye,
  },
  {
    id: 'medicina-general',
    title: 'Medicina general',
    date: '18 de febrero a las 9:15',
    professional: 'la doctora Molina',
    place: 'Centro de Salud Norte, consulta 5',
    icon: IconStethoscope,
  },
]

export default function Citas() {
  const [appointments, setAppointments] = useState(initialAppointments)
  // La cita elegida se guarda aparte de si el diálogo está abierto.
  const [selected, setSelected] = useState<Appointment | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [toastOpen, setToastOpen] = useState(false)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const previousCount = useRef(appointments.length)

  // Al cancelar una cita desaparece el botón que abrió el diálogo, y el foco se
  // perdería. Pasa al primer botón de la lista o, si no quedan citas, al título.
  useEffect(() => {
    if (appointments.length < previousCount.current) {
      const target = listRef.current?.querySelector('button') ?? titleRef.current
      target?.focus()
    }
    previousCount.current = appointments.length
  }, [appointments])

  function askToCancel(appointment: Appointment) {
    setSelected(appointment)
    setToastOpen(false)
    setDialogOpen(true)
  }

  function cancelAppointment() {
    setAppointments((current) => current.filter(({ id }) => id !== selected?.id))
    setDialogOpen(false)
    setToastOpen(true)
  }

  return (
    <main className="mx-auto flex max-w-2xl flex-col gap-space-xl p-space-lg pb-space-5xl">
      <PageTitle ref={titleRef} tabIndex={-1}>
        Citas
      </PageTitle>

      <section className="flex flex-col gap-space-lg">
        <h2>Próximas</h2>
        {appointments.length === 0 && <p>No tienes citas próximas.</p>}
        <div ref={listRef} className="flex flex-col gap-space-lg">
          {appointments.map((appointment) => (
            <Card
              key={appointment.id}
              iconStart={appointment.icon}
              title={appointment.title}
              description={`${appointment.date}, con ${appointment.professional}`}
              footer={
                <Button
                  variant="error"
                  aria-label={`Cancelar cita: ${appointment.title}`}
                  onClick={() => askToCancel(appointment)}
                >
                  Cancelar cita
                </Button>
              }
            >
              <p>{appointment.place}</p>
            </Card>
          ))}
        </div>
      </section>

      <Dialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        title="¿Cancelar la cita?"
        description={
          selected
            ? `Perderás tu cita de ${selected.title} del ${selected.date}, con ${selected.professional}. Si cambias de idea, tendrás que pedir otra.`
            : undefined
        }
        footer={
          <>
            <Button variant="secondary" onClick={() => setDialogOpen(false)}>
              Mantener cita
            </Button>
            <Button variant="error" onClick={cancelAppointment}>
              Cancelar cita
            </Button>
          </>
        }
      />

      <Toast open={toastOpen} onClose={() => setToastOpen(false)}>
        Cita cancelada
      </Toast>
    </main>
  )
}
