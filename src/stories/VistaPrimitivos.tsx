// Piezas de la página «Fundamentos/Primitivos» de Storybook.
// Pintan cada grupo de tokens/tokens.json tal como viene en el archivo:
// no guardan ningún valor propio, así que si el archivo cambia, la página cambia.
import '@fontsource/space-grotesk/400.css'
import '@fontsource/space-grotesk/500.css'
import '@fontsource/space-grotesk/600.css'
import '@fontsource/space-grotesk/700.css'
import type { CSSProperties, ReactNode } from 'react'

type Grupo = Record<string, unknown>

// Devuelve los tokens de un grupo (sin $type ni $description), en orden.
// Los nombres que son números se ordenan por su valor: así «050» va entre «0» y «100»
// (al leer el archivo, el navegador pondría «050» al final). Los demás, como las
// tallas de texto o «full», mantienen el orden del archivo, después de los números.
function tokensDe<V>(grupo: Grupo): [string, V][] {
  const esNumero = (nombre: string) => /^\d+$/.test(nombre)
  return Object.entries(grupo)
    .filter(([nombre]) => !nombre.startsWith('$'))
    .sort(([a], [b]) => {
      if (esNumero(a) && esNumero(b)) return Number(a) - Number(b)
      return Number(esNumero(b)) - Number(esNumero(a))
    })
    .map(([nombre, token]) => [nombre, (token as { $value: V }).$value])
}

function subgrupos(grupo: Grupo): [string, Grupo][] {
  return Object.entries(grupo)
    .filter(([nombre]) => !nombre.startsWith('$'))
    .map(([nombre, sub]) => [nombre, sub as Grupo])
}

function descripcion(grupo: Grupo) {
  return typeof grupo.$description === 'string' ? grupo.$description : undefined
}

// Las medidas vienen como texto: «16px» o «1.5rem».
function enPx(medida: string) {
  const numero = parseFloat(medida)
  return medida.endsWith('rem') ? numero * 16 : numero
}

function textoMedida(medida: string) {
  return medida.endsWith('rem') ? `${medida} · ${enPx(medida)}px` : medida
}

function cssFamilia(familia: string[]) {
  return familia.map((f) => (f.includes(' ') ? `"${f}"` : f)).join(', ')
}

const estilos = {
  nota: { margin: '0 0 16px', fontSize: 14, opacity: 0.75 } satisfies CSSProperties,
  fila: {
    display: 'flex',
    alignItems: 'center',
    gap: 16,
    padding: '6px 0',
  } satisfies CSSProperties,
  nombre: {
    width: 190,
    flexShrink: 0,
    fontFamily: 'ui-monospace, Menlo, monospace',
    fontSize: 13,
  } satisfies CSSProperties,
  valor: { width: 150, flexShrink: 0, fontSize: 12, opacity: 0.75 } satisfies CSSProperties,
  rejilla: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 24,
    alignItems: 'flex-end',
  } satisfies CSSProperties,
  pieza: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 6,
    fontSize: 12,
    textAlign: 'center',
  } satisfies CSSProperties,
  borde: '1px solid color-mix(in srgb, currentColor 15%, transparent)',
}

function Nota({ children }: { children: ReactNode }) {
  return <p style={estilos.nota}>{children}</p>
}

// Colores: una fila por familia, con el nombre de cada tono y su valor.
// Un color suelto, como white, se muestra como una familia de un solo tono.
export function MuestrasColor({ grupo }: { grupo: Grupo }) {
  return (
    <div>
      {subgrupos(grupo).map(([familia, tonos]) => (
        <section key={familia} style={{ marginBottom: 28 }}>
          <h3 style={{ margin: '0 0 4px', fontSize: 16 }}>{familia}</h3>
          {descripcion(tonos) && <Nota>{descripcion(tonos)}</Nota>}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(84px, 1fr))',
              gap: 8,
            }}
          >
            {('$value' in tonos
              ? [['', tonos.$value as string] as [string, string]]
              : tokensDe<string>(tonos)
            ).map(([tono, valor]) => (
              <figure key={tono} style={{ margin: 0, fontSize: 11 }}>
                <div
                  style={{
                    height: 56,
                    borderRadius: 8,
                    background: valor,
                    border: estilos.borde,
                  }}
                />
                <figcaption style={{ marginTop: 6, lineHeight: 1.4 }}>
                  <strong style={{ display: 'block', fontSize: 12 }}>
                    {tono ? `${familia}-${tono}` : familia}
                  </strong>
                  <span style={{ display: 'block' }}>{valor}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}

// Espaciado: barras del ancho de cada paso.
export function BarrasEspaciado({ grupo }: { grupo: Grupo }) {
  return (
    <div>
      <Nota>{descripcion(grupo)}</Nota>
      {tokensDe<string>(grupo).map(([nombre, valor]) => (
        <div key={nombre} style={estilos.fila}>
          <span style={estilos.nombre}>spacing-{nombre}</span>
          <span style={estilos.valor}>{textoMedida(valor)}</span>
          <div
            style={{ width: valor, height: 16, borderRadius: 3, background: 'currentColor' }}
          />
        </div>
      ))}
    </div>
  )
}

// Radios: un cuadrado por radio.
export function Radios({ grupo }: { grupo: Grupo }) {
  return (
    <div>
      <Nota>{descripcion(grupo)}</Nota>
      <div style={estilos.rejilla}>
        {tokensDe<string>(grupo).map(([nombre, valor]) => (
          <div key={nombre} style={estilos.pieza}>
            <div
              style={{
                width: 72,
                height: 72,
                borderRadius: valor,
                border: '2px solid currentColor',
              }}
            />
            <strong>radius-{nombre}</strong>
            <span style={{ opacity: 0.75 }}>
              {nombre === 'full' ? 'redondo del todo' : textoMedida(valor)}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

// Grosores de borde: una caja por grosor.
export function GrosoresBorde({ grupo }: { grupo: Grupo }) {
  return (
    <div>
      <Nota>{descripcion(grupo)}</Nota>
      <div style={estilos.rejilla}>
        {tokensDe<string>(grupo).map(([nombre, valor]) => (
          <div key={nombre} style={estilos.pieza}>
            <div
              style={{
                width: 72,
                height: 48,
                borderRadius: 6,
                border: `${valor} solid currentColor`,
                outline:
                  nombre === '0'
                    ? '1px dashed color-mix(in srgb, currentColor 35%, transparent)'
                    : undefined,
              }}
            />
            <strong>border-width-{nombre}</strong>
            <span style={{ opacity: 0.75 }}>{textoMedida(valor)}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

// Familias tipográficas: una muestra con cada una y la lista de respaldo.
export function FamiliasTipograficas({ grupo }: { grupo: Grupo }) {
  return (
    <div>
      <Nota>{descripcion(grupo)}</Nota>
      {tokensDe<string[]>(grupo).map(([nombre, familia]) => (
        <div key={nombre} style={{ padding: '10px 0', borderBottom: estilos.borde }}>
          <div style={{ fontFamily: cssFamilia(familia), fontSize: 28 }}>
            Faro te acompaña · 0123456789
          </div>
          <div style={{ marginTop: 4, fontSize: 12 }}>
            <strong style={{ fontFamily: 'ui-monospace, Menlo, monospace' }}>
              font-family-{nombre}
            </strong>
            <span style={{ opacity: 0.75 }}> · {familia.join(', ')}</span>
          </div>
        </div>
      ))}
    </div>
  )
}

// Tamaños de texto: una línea de muestra por talla, en la familia sans.
export function TamanosTexto({ grupo, familia }: { grupo: Grupo; familia: string[] }) {
  return (
    <div>
      <Nota>{descripcion(grupo)}</Nota>
      {tokensDe<string>(grupo).map(([nombre, valor]) => (
        <div key={nombre} style={{ ...estilos.fila, alignItems: 'baseline' }}>
          <span style={estilos.nombre}>font-size-{nombre}</span>
          <span style={estilos.valor}>{textoMedida(valor)}</span>
          <span
            style={{
              fontFamily: cssFamilia(familia),
              fontSize: valor,
              whiteSpace: 'nowrap',
              lineHeight: 1.2,
            }}
          >
            Faro te acompaña
          </span>
        </div>
      ))}
    </div>
  )
}

// Pesos de texto: la misma frase con cada peso, en la familia sans.
export function PesosTexto({ grupo, familia }: { grupo: Grupo; familia: string[] }) {
  return (
    <div>
      <Nota>{descripcion(grupo)}</Nota>
      {tokensDe<number>(grupo).map(([nombre, valor]) => (
        <div key={nombre} style={{ ...estilos.fila, alignItems: 'baseline' }}>
          <span style={estilos.nombre}>font-weight-{nombre}</span>
          <span style={{ fontFamily: cssFamilia(familia), fontSize: 24, fontWeight: valor }}>
            Faro te acompaña
          </span>
        </div>
      ))}
    </div>
  )
}

// Interlineados: un párrafo de dos líneas con cada altura de línea.
// Las franjas de fondo marcan la altura de cada línea.
export function Interlineados({ grupo, familia }: { grupo: Grupo; familia: string[] }) {
  return (
    <div>
      <Nota>{descripcion(grupo)}</Nota>
      <div style={estilos.rejilla}>
        {tokensDe<string>(grupo).map(([nombre, valor]) => (
          <div
            key={nombre}
            style={{ ...estilos.pieza, alignItems: 'flex-start', textAlign: 'left' }}
          >
            <p
              style={{
                margin: 0,
                width: 150,
                fontFamily: cssFamilia(familia),
                fontSize: 14,
                lineHeight: valor,
                backgroundImage: `repeating-linear-gradient(to bottom, color-mix(in srgb, currentColor 8%, transparent) 0 ${valor}, transparent ${valor} calc(2 * ${valor}))`,
              }}
            >
              Toma una pastilla cada ocho horas.
            </p>
            <strong>line-height-{nombre}</strong>
            <span style={{ opacity: 0.75 }}>{textoMedida(valor)}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

// Sombra: cada pieza por separado, con una muestra que la usa.
// Para que se vea cada pieza, las otras dos se fijan en un valor medio.
export function PiezasSombra({ grupo }: { grupo: Grupo }) {
  const piezas = Object.fromEntries(subgrupos(grupo))
  const offset = tokensDe<string>(piezas.offset)
  const blur = tokensDe<string>(piezas.blur)
  const color = tokensDe<string>(piezas.color)
  const fijo = {
    offset: offset.find(([n]) => n === '400')![1],
    blur: blur.find(([n]) => n === '800')![1],
    color: color.find(([n]) => n === '25')![1],
  }

  const muestra = (sombra: string, nombre: string, detalle: string) => (
    <div key={nombre} style={estilos.pieza}>
      <div
        style={{ width: 88, height: 56, borderRadius: 8, background: 'Canvas', boxShadow: sombra }}
      />
      <strong>{nombre}</strong>
      <span style={{ opacity: 0.75 }}>{detalle}</span>
    </div>
  )

  return (
    <div>
      <Nota>{descripcion(grupo)}</Nota>
      <h3 style={{ fontSize: 15, margin: '8px 0 4px' }}>Desplazamiento</h3>
      <Nota>{descripcion(piezas.offset)} Muestra con blur 800 y color 25.</Nota>
      <div style={{ ...estilos.rejilla, marginBottom: 24 }}>
        {offset.map(([n, v]) =>
          muestra(`0 ${v} ${fijo.blur} ${fijo.color}`, `shadow-offset-${n}`, textoMedida(v)),
        )}
      </div>
      <h3 style={{ fontSize: 15, margin: '8px 0 4px' }}>Difuminado</h3>
      <Nota>{descripcion(piezas.blur)} Muestra con offset 400 y color 25.</Nota>
      <div style={{ ...estilos.rejilla, marginBottom: 24 }}>
        {blur.map(([n, v]) =>
          muestra(`0 ${fijo.offset} ${v} ${fijo.color}`, `shadow-blur-${n}`, textoMedida(v)),
        )}
      </div>
      <h3 style={{ fontSize: 15, margin: '8px 0 4px' }}>Color</h3>
      <Nota>{descripcion(piezas.color)} Muestra con offset 400 y blur 800.</Nota>
      <div style={estilos.rejilla}>
        {color.map(([n, v]) =>
          muestra(`0 ${fijo.offset} ${fijo.blur} ${v}`, `shadow-color-${n}`, `negro al ${n} %`),
        )}
      </div>
    </div>
  )
}

// Breakpoints: barras proporcionales al ancho de pantalla.
export function PuntosCorte({ grupo }: { grupo: Grupo }) {
  const puntos = tokensDe<string>(grupo)
  const mayor = Math.max(...puntos.map(([, v]) => enPx(v)))
  const tailwind: Record<string, string> = { '100': 'sm', '200': 'md', '300': 'lg', '400': 'xl', '500': '2xl' }
  return (
    <div>
      <Nota>{descripcion(grupo)}</Nota>
      {puntos.map(([nombre, valor]) => (
        <div key={nombre} style={estilos.fila}>
          <span style={estilos.nombre}>breakpoint-{nombre}</span>
          <span style={estilos.valor}>
            {textoMedida(valor)} · {tailwind[nombre]} en Tailwind
          </span>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div
              style={{
                width: `${(enPx(valor) / mayor) * 100}%`,
                height: 16,
                borderRadius: 3,
                background: 'currentColor',
              }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}
