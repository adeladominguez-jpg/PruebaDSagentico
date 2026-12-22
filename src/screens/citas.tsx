import { IconDroplet, IconEye, IconStethoscope, type TablerIcon } from '@tabler/icons-react'
import { useState } from 'react'
import { Badge, Button, Card, Dialog, Toast } from '@/components'

// Pantalla de citas de Faro: la persona ve sus próximas citas y puede cancelar
// cada una. Las citas son de ejemplo: al recargar, vuelven a estar como al
// principio.

type Cita = {
  id: string
  titulo: string
  cuando: string
  conQuien: string
  lugar: string
  icono: TablerIcon
}

const citas: Cita[] = [
  {
    id: 'medicina-general',
    titulo: 'Medicina general',
    cuando: '12 de enero a las 10:30',
    conQuien: 'con la doctora Ruiz',
    lugar: 'Centro de salud Norte, consulta 4',
    icono: IconStethoscope,
  },
  {
    id: 'analisis-de-sangre',
    titulo: 'Análisis de sangre',
    cuando: '19 de enero a las 8:15',
    conQuien: 'con el enfermero Vidal',
    lugar: 'Centro de salud Norte, sala de extracciones',
    icono: IconDroplet,
  },
  {
    id: 'oftalmologia',
    titulo: 'Oftalmología',
    cuando: '3 de febrero a las 12:00',
    conQuien: 'con el doctor Soler',
    lugar: 'Hospital del Mar, planta 2',
    icono: IconEye,
  },
]

export default function Citas() {
  const [canceladas, setCanceladas] = useState<string[]>([])
  // La cita elegida se queda guardada al cerrar el diálogo, para que su texto
  // no cambie mientras se cierra.
  const [elegida, setElegida] = useState<Cita>(citas[0])
  const [dialogoAbierto, setDialogoAbierto] = useState(false)
  const [avisoAbierto, setAvisoAbierto] = useState(false)

  const pedirConfirmacion = (cita: Cita) => {
    setElegida(cita)
    setAvisoAbierto(false)
    setDialogoAbierto(true)
  }

  const cancelarCita = () => {
    setCanceladas((anteriores) => [...anteriores, elegida.id])
    setDialogoAbierto(false)
    setAvisoAbierto(true)
  }

  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-space-lg p-space-md">
      <h1>Mis citas</h1>

      <ul className="flex flex-col gap-space-md">
        {citas.map((cita) => {
          const cancelada = canceladas.includes(cita.id)
          return (
            <li key={cita.id}>
              <Card
                title={cita.titulo}
                titleLevel={2}
                description={`${cita.cuando}, ${cita.conQuien}`}
                iconStart={cita.icono}
                footer={
                  cancelada ? (
                    <Badge>Cancelada</Badge>
                  ) : (
                    // Hay un botón igual en cada cita: el aria-label dice cuál
                    // cancela a quien lo oye sin ver la tarjeta.
                    <Button
                      variant="error"
                      aria-label={`Cancelar cita de ${cita.titulo}, ${cita.cuando}`}
                      onClick={() => pedirConfirmacion(cita)}
                    >
                      Cancelar cita
                    </Button>
                  )
                }
              >
                <p>{cita.lugar}</p>
              </Card>
            </li>
          )
        })}
      </ul>

      <Dialog
        open={dialogoAbierto}
        onClose={() => setDialogoAbierto(false)}
        title="¿Cancelar la cita?"
        description={`Perderás tu hora de ${elegida.titulo} del ${elegida.cuando}, ${elegida.conQuien}. No se puede deshacer: si la necesitas, tendrás que pedir otra.`}
        footer={
          <>
            {/* No dice «Cancelar», para que no se confunda con cancelar la cita. */}
            <Button variant="secondary" onClick={() => setDialogoAbierto(false)}>
              Mantener cita
            </Button>
            <Button variant="error" onClick={cancelarCita}>
              Cancelar cita
            </Button>
          </>
        }
      />

      <Toast open={avisoAbierto} onClose={() => setAvisoAbierto(false)}>
        Cita cancelada
      </Toast>
    </main>
  )
}
