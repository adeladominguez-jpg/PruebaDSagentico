import type { Meta, StoryObj } from '@storybook/react-vite'

// Vista previa provisional de Switch, para aprobar cómo se ve antes de
// construirlo. No es el componente: no tiene props ni lógica.
const meta = {
  title: 'Vista previa/Switch',
} satisfies Meta

export default meta

type Story = StoryObj<typeof meta>

const pista =
  'block h-6 w-11 cursor-pointer appearance-none rounded-switch-radius border-switch-border-width-default outline-switch-border-focus-inverted'
const bola =
  'pointer-events-none absolute top-switch-padding left-switch-padding size-4 rounded-switch-radius'
const texto =
  'text-switch-font-size leading-switch-line-height font-switch-font-weight'

const bolaNormal = 'bg-switch-background-neutral-inverted'
const bolaDisabled =
  'border-switch-border-width-default border-switch-border-neutral-strong bg-switch-background-neutral'
const anillo =
  'ring-switch-border-width-focus ring-switch-border-focus outline-switch-border-width-focus outline-offset-switch-focus-offset'

const desactivada = 'border-switch-border-neutral-strong'
const activada = 'border-switch-border-brand'

const estados = [
  {
    nombre: 'Reposo',
    pistas: [
      `${desactivada} bg-switch-background-neutral`,
      `${activada} bg-switch-background-brand`,
    ],
  },
  {
    nombre: 'Hover',
    pistas: [
      `${desactivada} bg-switch-background-neutral-hover`,
      `${activada} bg-switch-background-brand-hover`,
    ],
  },
  {
    nombre: 'Focus',
    pistas: [
      `${desactivada} bg-switch-background-neutral ${anillo}`,
      `${activada} bg-switch-background-brand ${anillo}`,
    ],
  },
  {
    nombre: 'Disabled',
    disabled: true,
    pistas: [
      `${desactivada} bg-switch-background-neutral-disabled`,
      `${desactivada} bg-switch-background-neutral-disabled`,
    ],
  },
]

function Muestra({
  clases,
  checked,
  disabled = false,
  children = 'Recordatorios de la medicación',
}: {
  clases: string
  checked: boolean
  disabled?: boolean
  children?: string
}) {
  return (
    <label className="inline-flex items-start gap-switch-gap">
      <span className="relative shrink-0">
        <input
          type="checkbox"
          role="switch"
          defaultChecked={checked}
          disabled={disabled}
          className={`${pista} ${clases}`}
        />
        <span
          aria-hidden="true"
          className={`${bola} ${disabled ? bolaDisabled : bolaNormal} ${checked ? 'translate-x-5' : ''}`}
        />
      </span>
      <span
        className={`${texto} ${disabled ? 'text-switch-text-neutral-disabled' : 'text-switch-text-neutral'}`}
      >
        {children}
      </span>
    </label>
  )
}

export const Estados: Story = {
  render: () => (
    <div className="flex flex-col gap-8">
      <div className="grid grid-cols-2 gap-x-12 gap-y-8">
        {estados.flatMap(({ nombre, pistas, disabled }) =>
          pistas.map((clases, i) => (
            <div key={`${nombre}-${i}`} className="flex flex-col gap-2">
              <Muestra clases={clases} checked={i === 1} disabled={disabled} />
              <p>
                {nombre} · {i === 1 ? 'activado' : 'desactivado'}
              </p>
            </div>
          )),
        )}
      </div>
      <div className="flex w-72 flex-col gap-2">
        <Muestra clases={estados[0].pistas[1]} checked>
          Avisos de citas, análisis pendientes y cambios en la medicación
        </Muestra>
        <p>Texto en varias líneas</p>
      </div>
    </div>
  ),
}
