import { IconDental, IconEye, IconStethoscope, type TablerIcon } from '@tabler/icons-react'
import { useEffect, useRef, useState } from 'react'
import { Button, Card, Dialog, Toast } from '@/components'

// Pantalla de citas de Faro: las próximas citas, cada una con su botón para
// cancelarla. Las citas son de ejemplo: al recargar la página, vuelven a salir.

type Appointment = {
  id: string
  title: string
  date: string
  time: string
  professional: string
  icon: TablerIcon
}

const exampleAppointments: Appointment[] = [
  {
    id: 'medicina-general',
    title: 'Revisión de medicina general',
    date: '12 de enero',
    time: '10:30',
    professional: 'la doctora Ruiz',
    icon: IconStethoscope,
  },
  {
    id: 'dentista',
    title: 'Limpieza dental',
    date: '21 de enero',
    time: '17:00',
    professional: 'el doctor Vidal',
    icon: IconDental,
  },
  {
    id: 'oftalmologia',
    title: 'Revisión de la vista',
    date: '3 de febrero',
    time: '09:15',
    professional: 'la doctora Soler',
    icon: IconEye,
  },
]

export default function Appointments() {
  const [appointments, setAppointments] = useState(exampleAppointments)
  // La cita que se está a punto de cancelar. Mientras hay una, el diálogo está abierto.
  const [selected, setSelected] = useState<Appointment | null>(null)
  const [toastOpen, setToastOpen] = useState(false)
  const listRef = useRef<HTMLUListElement>(null)

  // Al cancelar, desaparece el botón que abrió el diálogo y el foco se
  // perdería: se lleva al botón de la primera cita que queda.
  useEffect(() => {
    if (appointments.length < exampleAppointments.length) {
      listRef.current?.querySelector('button')?.focus()
    }
  }, [appointments])

  function askToCancel(appointment: Appointment) {
    // Cierra el aviso anterior, para que el lector de pantalla diga el nuevo.
    setToastOpen(false)
    setSelected(appointment)
  }

  function cancelSelected() {
    if (!selected) return
    setAppointments((prev) => prev.filter(({ id }) => id !== selected.id))
    setSelected(null)
    setToastOpen(true)
  }

  return (
    <main className="mx-auto flex max-w-2xl flex-col gap-space-xl p-space-lg">
      <h1>Próximas citas</h1>

      {appointments.length > 0 ? (
        <ul ref={listRef} className="flex flex-col gap-space-lg">
          {appointments.map((appointment) => (
            <li key={appointment.id}>
              <Card
                iconStart={appointment.icon}
                title={appointment.title}
                titleLevel={2}
                description={`${appointment.date} a las ${appointment.time}, con ${appointment.professional}`}
                footer={
                  <Button variant="error" onClick={() => askToCancel(appointment)}>
                    Cancelar cita
                  </Button>
                }
              />
            </li>
          ))}
        </ul>
      ) : (
        <Card title="Sin citas próximas" titleLevel={2} description="Cuando tengas una, la verás aquí" />
      )}

      <Dialog
        open={selected !== null}
        onClose={() => setSelected(null)}
        title="¿Cancelar la cita?"
        description={
          selected
            ? `Perderás la cita del ${selected.date} a las ${selected.time} con ${selected.professional}. Si cambias de idea, tendrás que pedir otra.`
            : undefined
        }
        footer={
          <>
            <Button variant="secondary" onClick={() => setSelected(null)}>
              Mantener cita
            </Button>
            <Button variant="error" onClick={cancelSelected}>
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
