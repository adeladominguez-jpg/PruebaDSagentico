// Vista previa provisional de PageTitle, para darle el visto bueno antes de
// construirlo. Se borra cuando exista el componente.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button, Card } from '@/components'

const meta = {
  title: 'Vista previa/PageTitle',
} satisfies Meta

export default meta

const titleClasses =
  'text-page-title-text-neutral text-page-title-font-size leading-page-title-line-height font-page-title-font-weight'

export const Estados: StoryObj<typeof meta> = {
  render: () => (
    <div className="flex flex-wrap items-start gap-space-2xl">
      <figure className="flex w-80 flex-col gap-space-lg">
        <h1 className={titleClasses}>Citas</h1>
        <Card
          variant="secondary"
          title="Medicina general"
          titleLevel={2}
          description="Martes 12 de enero, a las 10:30"
          footer={<Button variant="secondary">Ver la cita</Button>}
        />
        <figcaption className="text-caption text-text-neutral-subtle">
          En una pantalla, con una Card debajo
        </figcaption>
      </figure>
      <figure className="flex w-80 flex-col gap-space-lg">
        <h1 className={titleClasses}>Mis análisis de sangre y orina</h1>
        <figcaption className="text-caption text-text-neutral-subtle">
          Un título largo, en una pantalla estrecha
        </figcaption>
      </figure>
    </div>
  ),
}
