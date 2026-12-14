// Piezas de la página «Fundamentos/Semánticos» de Storybook.
// Leen el grupo «semantic» de tokens/tokens.json y siguen cada alias hasta su
// primitivo: no guardan ningún valor propio. La clase de Tailwind de cada token
// sale de src/styles/token-classes.json, que genera «npm run tokens».
import { IconHeartbeat } from '@tabler/icons-react'
import type { CSSProperties, ReactNode } from 'react'

type Nodo = Record<string, unknown>
type Token = { $value: unknown; $description?: string }
type Entrada = { nombre: string; token: Token }
// Clases de Tailwind de cada token, por su nombre completo sin «$root».
type Clases = Record<string, string[]>

const hijo = (nodo: Nodo, clave: string) => nodo[clave] as Nodo

function buscar(raiz: Nodo, ruta: string): Token {
  return ruta.split('.').reduce<Nodo>((nodo, clave) => hijo(nodo, clave), raiz) as Token
}

// Sigue los alias («{color.gray.50}») hasta el valor de verdad.
function resolver(raiz: Nodo, valor: unknown): unknown {
  if (typeof valor === 'string' && valor.startsWith('{')) {
    return resolver(raiz, buscar(raiz, valor.slice(1, -1)).$value)
  }
  return valor
}

// Los tokens de un grupo, con su nombre corto: «neutral», «neutral.subtle»…
// El token «$root» de un grupo se nombra como el propio grupo.
function tokensDe(grupo: Nodo, prefijo = ''): Entrada[] {
  const salida: Entrada[] = []
  for (const [clave, valor] of Object.entries(grupo)) {
    if (clave.startsWith('$') && clave !== '$root') continue
    const nodo = valor as Nodo
    const nombre = clave === '$root' ? prefijo : prefijo ? `${prefijo}.${clave}` : clave
    if ('$value' in nodo) salida.push({ nombre, token: nodo as Token })
    else salida.push(...tokensDe(nodo, nombre))
  }
  return salida
}

// Un token por su nombre corto dentro de un grupo («brand.hover», «neutral»).
function porNombre(grupo: Nodo, nombre: string): Token {
  const nodo = nombre.split('.').reduce<Nodo>((n, clave) => hijo(n, clave), grupo)
  return ('$value' in nodo ? nodo : hijo(nodo, '$root')) as Token
}

function luminancia(hex: string) {
  const canal = (i: number) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  }
  return 0.2126 * canal(1) + 0.7152 * canal(3) + 0.0722 * canal(5)
}

function contraste(a: string, b: string) {
  const [l1, l2] = [luminancia(a), luminancia(b)].sort((x, y) => y - x)
  return (l1 + 0.05) / (l2 + 0.05)
}

const semantic = (tokens: Nodo) => hijo(tokens, 'semantic')
const color = (tokens: Nodo, elemento: string) => hijo(hijo(semantic(tokens), 'color'), elemento)
// Una lista de letras («Space Grotesk», «sans-serif»…) escrita como en CSS.
const familiaCss = (lista: string[]) => lista.map((f) => (f.includes(' ') ? `"${f}"` : f)).join(', ')

// Con qué texto se usa cada fondo, y sobre qué fondo se usa cada texto o icono.
function textoSobreFondo(nombre: string) {
  const [rol, modo] = nombre.split('.')
  if (rol === 'neutral') {
    if (modo === 'inverted') return 'neutral.inverted'
    if (modo === 'disabled') return 'neutral.disabled'
    return 'neutral'
  }
  return modo === 'subtle' ? rol : `${rol}.inverted`
}

function fondoDe(nombre: string) {
  const [rol, modo] = nombre.split('.')
  if (modo === 'inverted') return rol === 'neutral' ? 'neutral.inverted' : rol
  if (modo === 'disabled') return 'neutral.disabled'
  return 'neutral'
}

const estilos = {
  nota: { margin: '0 0 16px', fontSize: 14, opacity: 0.75 } satisfies CSSProperties,
  rejilla: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
    gap: 12,
  } satisfies CSSProperties,
  tarjeta: {
    border: '1px solid color-mix(in srgb, currentColor 15%, transparent)',
    borderRadius: 10,
    overflow: 'hidden',
    fontSize: 12,
  } satisfies CSSProperties,
  pie: { padding: '8px 10px', lineHeight: 1.45 } satisfies CSSProperties,
  codigo: {
    fontFamily: 'ui-monospace, Menlo, monospace',
    fontSize: 12,
    overflowWrap: 'anywhere',
  } satisfies CSSProperties,
  fila: {
    display: 'flex',
    alignItems: 'center',
    gap: 16,
    padding: '6px 0',
  } satisfies CSSProperties,
}

function Nota({ children }: { children: ReactNode }) {
  return <p style={estilos.nota}>{children}</p>
}

// Las clases de Tailwind de un token, separadas por «·».
function ListaClases({ clases, token }: { clases: Clases; token: string }) {
  return (
    <>
      {(clases[token] ?? []).map((clase, i) => (
        <span key={clase}>
          {i > 0 && ' · '}
          <code style={{ ...estilos.codigo, fontWeight: 600 }}>{clase}</code>
        </span>
      ))}
    </>
  )
}

function ClaseTailwind({ clases, token }: { clases: Clases; token: string }) {
  return (
    <span style={{ ...estilos.codigo, display: 'block', marginTop: 2 }}>
      clase: <ListaClases clases={clases} token={token} />
    </span>
  )
}

// Nombre del token, primitivo al que apunta y valor final.
function Ficha({
  nombre,
  alias,
  valor,
  clases,
  extra,
}: {
  nombre: string
  alias: string
  valor: string
  clases: Clases
  extra?: ReactNode
}) {
  return (
    <div style={estilos.pie}>
      <strong style={{ ...estilos.codigo, display: 'block' }}>{nombre}</strong>
      <span style={{ ...estilos.codigo, display: 'block', opacity: 0.8 }}>
        → {alias} · {valor}
      </span>
      <ClaseTailwind clases={clases} token={`semantic.${nombre}`} />
      {extra}
    </div>
  )
}

function Contraste({
  valor,
  minimo,
  etiqueta = 'Contraste',
}: {
  valor: number
  minimo?: number
  etiqueta?: string
}) {
  const cumple = minimo === undefined || valor >= minimo
  return (
    <span style={{ display: 'block' }}>
      {etiqueta} {valor.toFixed(2)}:1
      {minimo !== undefined && (cumple ? ` ✓ (mínimo ${minimo}:1)` : ` ✗ (mínimo ${minimo}:1)`)}
    </span>
  )
}

// Fondos: cada fondo con el texto que lleva encima.
export function ColoresFondo({ tokens, clases }: { tokens: Nodo; clases: Clases }) {
  const fondos = color(tokens, 'background')
  const textos = color(tokens, 'text')
  return (
    <div style={estilos.rejilla}>
      {tokensDe(fondos).map(({ nombre, token }) => {
        const fondo = resolver(tokens, token.$value) as string
        const nombreTexto = textoSobreFondo(nombre)
        const texto = resolver(tokens, porNombre(textos, nombreTexto).$value) as string
        return (
          <div key={nombre} style={estilos.tarjeta} title={token.$description}>
            <div style={{ background: fondo, color: texto, padding: '18px 12px', fontSize: 15 }}>
              Aa · text.{nombreTexto}
            </div>
            <Ficha
              nombre={`color.background.${nombre}`}
              alias={String(token.$value)}
              valor={fondo}
              clases={clases}
              extra={
                <Contraste
                  valor={contraste(texto, fondo)}
                  minimo={nombre.endsWith('disabled') ? undefined : 4.5}
                />
              }
            />
          </div>
        )
      })}
    </div>
  )
}

// Textos e iconos: cada uno sobre el fondo en el que se usa, con su contraste.
export function ColoresTexto({
  tokens,
  clases,
  elemento,
}: {
  tokens: Nodo
  clases: Clases
  elemento: 'text' | 'icon'
}) {
  const fondos = color(tokens, 'background')
  return (
    <div style={estilos.rejilla}>
      {tokensDe(color(tokens, elemento)).map(({ nombre, token }) => {
        const valor = resolver(tokens, token.$value) as string
        const nombreFondo = fondoDe(nombre)
        const fondo = resolver(tokens, porNombre(fondos, nombreFondo).$value) as string
        return (
          <div key={nombre} style={estilos.tarjeta} title={token.$description}>
            <div
              style={{
                background: fondo,
                color: valor,
                padding: '16px 12px',
                fontSize: 15,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              {elemento === 'icon' ? (
                <IconHeartbeat size={24} aria-hidden="true" />
              ) : (
                <span>Tu próxima cita es el martes</span>
              )}
              <span style={{ fontSize: 11, opacity: 0.85 }}>sobre background.{nombreFondo}</span>
            </div>
            <Ficha
              nombre={`color.${elemento}.${nombre}`}
              alias={String(token.$value)}
              valor={valor}
              clases={clases}
              extra={
                <Contraste
                  valor={contraste(valor, fondo)}
                  minimo={nombre.endsWith('disabled') ? undefined : elemento === 'text' ? 4.5 : 3}
                />
              }
            />
          </div>
        )
      })}
    </div>
  )
}

// Bordes: una caja con cada borde sobre el fondo principal. Los dos anillos del
// foco se enseñan juntos, como en los componentes: el de color (focus) sobre el
// fondo claro y el blanco (focus.inverted) sobre el oscuro.
export function ColoresBorde({ tokens, clases }: { tokens: Nodo; clases: Clases }) {
  const fondos = color(tokens, 'background')
  const bordes = color(tokens, 'border')
  const fondoClaro = resolver(tokens, porNombre(fondos, 'neutral').$value) as string
  const fondoOscuro = resolver(tokens, porNombre(fondos, 'neutral.inverted').$value) as string
  const anilloDentro = resolver(tokens, porNombre(bordes, 'focus').$value) as string
  const anilloFuera = resolver(tokens, porNombre(bordes, 'focus.inverted').$value) as string
  return (
    <div style={estilos.rejilla}>
      {tokensDe(bordes).map(({ nombre, token }) => {
        const valor = resolver(tokens, token.$value) as string
        const esFoco = nombre === 'focus' || nombre === 'focus.inverted'
        const fondo = nombre === 'focus.inverted' ? fondoOscuro : fondoClaro
        const decorativo = nombre === 'neutral'
        return (
          <div key={nombre} style={estilos.tarjeta} title={token.$description}>
            <div style={{ background: fondo, padding: 16 }}>
              <div
                style={{
                  height: 40,
                  borderRadius: 8,
                  border: esFoco ? undefined : `2px solid ${valor}`,
                  boxShadow: esFoco ? `0 0 0 2px ${anilloDentro}` : undefined,
                  outline: esFoco ? `2px solid ${anilloFuera}` : undefined,
                  outlineOffset: esFoco ? 2 : undefined,
                }}
              />
            </div>
            <Ficha
              nombre={`color.border.${nombre}`}
              alias={String(token.$value)}
              valor={valor}
              clases={clases}
              extra={
                <>
                  <Contraste
                    valor={contraste(valor, fondo)}
                    minimo={decorativo ? undefined : 3}
                  />
                  {esFoco && (
                    <Contraste
                      etiqueta="Entre los dos anillos"
                      valor={contraste(anilloDentro, anilloFuera)}
                      minimo={9}
                    />
                  )}
                </>
              }
            />
          </div>
        )
      })}
    </div>
  )
}

// Colores de detrás: cada uno tapa una pantalla de ejemplo, con un panel claro
// encima, como hace un diálogo. Son transparentes, así que no miden contraste.
export function ColoresDetras({ tokens, clases }: { tokens: Nodo; clases: Clases }) {
  const fondos = color(tokens, 'background')
  const textos = color(tokens, 'text')
  const fondoClaro = resolver(tokens, porNombre(fondos, 'neutral').$value) as string
  const fondoMarca = resolver(tokens, porNombre(fondos, 'brand').$value) as string
  const texto = resolver(tokens, porNombre(textos, 'neutral').$value) as string
  return (
    <div style={estilos.rejilla}>
      {tokensDe(color(tokens, 'backdrop')).map(({ nombre, token }) => {
        const valor = resolver(tokens, token.$value) as string
        return (
          <div key={nombre} style={estilos.tarjeta} title={token.$description}>
            <div
              style={{
                position: 'relative',
                background: fondoClaro,
                color: texto,
                padding: 16,
                fontSize: 13,
              }}
            >
              {/* Una pantalla de ejemplo: tres barras que hacen de contenido. */}
              {['60%', '85%', '45%'].map((ancho, i) => (
                <div
                  key={ancho}
                  style={{
                    height: 10,
                    width: ancho,
                    marginTop: i === 0 ? 0 : 10,
                    background: i === 0 ? fondoMarca : texto,
                    borderRadius: 4,
                  }}
                />
              ))}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: valor,
                  display: 'grid',
                  placeItems: 'center',
                }}
              >
                <div
                  style={{
                    background: fondoClaro,
                    color: texto,
                    padding: '6px 12px',
                    borderRadius: 8,
                  }}
                >
                  Diálogo
                </div>
              </div>
            </div>
            <Ficha
              nombre={`color.backdrop.${nombre}`}
              alias={String(token.$value)}
              valor={valor}
              clases={clases}
            />
          </div>
        )
      })}
    </div>
  )
}

// Estilos de texto: una frase de ejemplo con cada uno.
export function EstilosTexto({ tokens, clases }: { tokens: Nodo; clases: Clases }) {
  const tipografia = hijo(semantic(tokens), 'typography')
  return (
    <div>
      {Object.entries(tipografia)
        .filter(([clave]) => !clave.startsWith('$'))
        .map(([nombre, nodo]) => {
          const estilo = nodo as Nodo
          const pieza = (p: string) => estilo[p] as Token
          const valor = (p: string) => resolver(tokens, pieza(p).$value) as string | number
          const familia = resolver(tokens, pieza('font-family').$value) as string[]
          return (
            <div
              key={nombre}
              style={{
                padding: '14px 0',
                borderBottom: '1px solid color-mix(in srgb, currentColor 15%, transparent)',
              }}
            >
              <div
                style={{
                  fontFamily: familiaCss(familia),
                  fontSize: valor('font-size'),
                  lineHeight: valor('line-height'),
                  fontWeight: valor('font-weight'),
                }}
              >
                {nombre === 'display' ? '12.480 pasos' : 'Revisión anual de la vista'}
              </div>
              <div style={{ ...estilos.codigo, marginTop: 6, opacity: 0.85 }}>
                <strong>typography.{nombre}</strong> · {String(estilo.$description ?? '')}
                <br />
                clase: <ListaClases clases={clases} token={`semantic.typography.${nombre}.font-size`} />{' '}
                (tamaño, interlineado y peso juntos; por separado:{' '}
                <ListaClases clases={clases} token={`semantic.typography.${nombre}.line-height`} /> y{' '}
                <ListaClases clases={clases} token={`semantic.typography.${nombre}.font-weight`} />)
                · letra: <ListaClases clases={clases} token={`semantic.typography.${nombre}.font-family`} />
                <br />
                font-family → {String(pieza('font-family').$value)} · {familia[0]} | font-size → {String(pieza('font-size').$value)} · {valor('font-size')} | line-height →{' '}
                {String(pieza('line-height').$value)} · {valor('line-height')} | font-weight →{' '}
                {String(pieza('font-weight').$value)} · {valor('font-weight')}
              </div>
            </div>
          )
        })}
    </div>
  )
}

function enPx(medida: string) {
  const numero = parseFloat(medida)
  return medida.endsWith('rem') ? numero * 16 : numero
}

// Espaciado: barras del ancho de cada talla.
export function Espacios({ tokens, clases }: { tokens: Nodo; clases: Clases }) {
  return (
    <div>
      {tokensDe(hijo(semantic(tokens), 'space')).map(({ nombre, token }) => {
        const valor = resolver(tokens, token.$value) as string
        return (
          <div key={nombre} style={estilos.fila} title={token.$description}>
            <span style={{ ...estilos.codigo, width: 260, flexShrink: 0 }}>
              <strong>space.{nombre}</strong> → {String(token.$value)}
            </span>
            <span style={{ ...estilos.codigo, width: 230, flexShrink: 0 }}>
              <ListaClases clases={clases} token={`semantic.space.${nombre}`} />
            </span>
            <span style={{ width: 60, flexShrink: 0, fontSize: 12 }}>{enPx(valor)}px</span>
            <div style={{ width: valor, height: 16, borderRadius: 3, background: 'currentColor' }} />
          </div>
        )
      })}
    </div>
  )
}

// Radios: un cuadrado por talla.
export function RadiosSemanticos({ tokens, clases }: { tokens: Nodo; clases: Clases }) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24 }}>
      {tokensDe(hijo(semantic(tokens), 'radius')).map(({ nombre, token }) => {
        const valor = resolver(tokens, token.$value) as string
        return (
          <div key={nombre} style={{ textAlign: 'center', fontSize: 12 }} title={token.$description}>
            <div
              style={{
                width: 72,
                height: 72,
                margin: '0 auto 6px',
                borderRadius: valor,
                border: '2px solid currentColor',
              }}
            />
            <strong style={estilos.codigo}>radius.{nombre}</strong>
            <br />
            <span style={estilos.codigo}>→ {String(token.$value)}</span>
            <br />
            {nombre === 'full' ? 'redondo del todo' : valor}
            <br />
            <ListaClases clases={clases} token={`semantic.radius.${nombre}`} />
          </div>
        )
      })}
    </div>
  )
}

// Grosores de borde: una caja por grosor.
export function GrosoresSemanticos({ tokens, clases }: { tokens: Nodo; clases: Clases }) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24 }}>
      {tokensDe(hijo(semantic(tokens), 'border-width')).map(({ nombre, token }) => {
        const valor = resolver(tokens, token.$value) as string
        return (
          <div key={nombre} style={{ textAlign: 'center', fontSize: 12 }} title={token.$description}>
            <div
              style={{
                width: 88,
                height: 48,
                margin: '0 auto 6px',
                borderRadius: 8,
                border: `${valor} solid currentColor`,
              }}
            />
            <strong style={estilos.codigo}>border-width.{nombre}</strong>
            <br />
            <span style={estilos.codigo}>→ {String(token.$value)}</span>
            <br />
            {valor}
            <br />
            <ListaClases clases={clases} token={`semantic.border-width.${nombre}`} />
          </div>
        )
      })}
    </div>
  )
}

// Elevación: una tarjeta con cada sombra, montada con sus piezas.
export function Elevaciones({ tokens, clases }: { tokens: Nodo; clases: Clases }) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 40, padding: '8px 0 24px' }}>
      {tokensDe(hijo(semantic(tokens), 'elevation')).map(({ nombre, token }) => {
        const piezas = token.$value as Record<string, string>
        const v = (p: string) => resolver(tokens, piezas[p]) as string
        const sombra = `${v('offsetX')} ${v('offsetY')} ${v('blur')} ${v('spread')} ${v('color')}`
        return (
          <div key={nombre} style={{ fontSize: 12, width: 240 }} title={token.$description}>
            <div
              style={{
                height: 80,
                borderRadius: 10,
                background: 'Canvas',
                boxShadow: sombra,
                marginBottom: 12,
              }}
            />
            <strong style={estilos.codigo}>elevation.{nombre}</strong>
            <ClaseTailwind clases={clases} token={`semantic.elevation.${nombre}`} />
            <div style={{ ...estilos.codigo, opacity: 0.85, lineHeight: 1.5 }}>
              offsetY → {piezas.offsetY} · {v('offsetY')}
              <br />
              blur → {piezas.blur} · {v('blur')}
              <br />
              color → {piezas.color} · {v('color')}
            </div>
            <Nota>{token.$description}</Nota>
          </div>
        )
      })}
    </div>
  )
}

// Tamaño de icono: el mismo icono con cada talla.
export function TamanosIcono({ tokens, clases }: { tokens: Nodo; clases: Clases }) {
  return (
    <div>
      {tokensDe(hijo(semantic(tokens), 'icon-size')).map(({ nombre, token }) => {
        const valor = resolver(tokens, token.$value) as string
        return (
          <div key={nombre} style={estilos.fila} title={token.$description}>
            <span style={{ ...estilos.codigo, width: 260, flexShrink: 0 }}>
              <strong>icon-size.{nombre}</strong> → {String(token.$value)}
            </span>
            <span style={{ ...estilos.codigo, width: 230, flexShrink: 0 }}>
              <ListaClases clases={clases} token={`semantic.icon-size.${nombre}`} />
            </span>
            <span style={{ width: 60, flexShrink: 0, fontSize: 12 }}>{enPx(valor)}px</span>
            <IconHeartbeat aria-hidden="true" style={{ width: valor, height: valor, flexShrink: 0 }} />
          </div>
        )
      })}
    </div>
  )
}

// ---------------------------------------------------------------------------
// Tokens de componente: cada uno con el semántico al que apunta.

type EntradaTipada = Entrada & { tipo: string }

// Como tokensDe, pero guarda también el $type de cada token (propio o heredado).
function tokensConTipo(grupo: Nodo, prefijo = '', tipo = ''): EntradaTipada[] {
  const tipoGrupo = typeof grupo.$type === 'string' ? grupo.$type : tipo
  const salida: EntradaTipada[] = []
  for (const [clave, valor] of Object.entries(grupo)) {
    if (clave.startsWith('$') && clave !== '$root') continue
    const nodo = valor as Nodo
    const nombre = clave === '$root' ? prefijo : prefijo ? `${prefijo}.${clave}` : clave
    if ('$value' in nodo) {
      const tipoToken = typeof nodo.$type === 'string' ? nodo.$type : tipoGrupo
      salida.push({ nombre, token: nodo as Token, tipo: tipoToken })
    } else {
      salida.push(...tokensConTipo(nodo, nombre, tipoGrupo))
    }
  }
  return salida
}

// Una sombra se resuelve pieza a pieza.
function sombraCss(tokens: Nodo, valor: unknown) {
  const piezas = resolver(tokens, valor) as Record<string, string>
  const v = (p: string) => resolver(tokens, piezas[p]) as string
  return `${v('offsetX')} ${v('offsetY')} ${v('blur')} ${v('spread')} ${v('color')}`
}

function Muestra({ tokens, tipo, valor }: { tokens: Nodo; tipo: string; valor: unknown }) {
  const final = resolver(tokens, valor)
  if (tipo === 'color') {
    return (
      <span
        style={{
          display: 'inline-block',
          width: 28,
          height: 28,
          borderRadius: 6,
          background: final as string,
          border: '1px solid color-mix(in srgb, currentColor 15%, transparent)',
        }}
      />
    )
  }
  if (tipo === 'shadow') {
    return (
      <span
        style={{
          display: 'inline-block',
          width: 48,
          height: 28,
          borderRadius: 6,
          background: 'Canvas',
          boxShadow: sombraCss(tokens, valor),
        }}
      />
    )
  }
  if (tipo === 'fontWeight') {
    return <span style={{ fontWeight: final as number, fontSize: 18 }}>Aa</span>
  }
  const px = enPx(String(final))
  return (
    <span
      style={{
        display: 'inline-block',
        width: Math.min(px, 96),
        height: 12,
        borderRadius: 2,
        background: 'currentColor',
      }}
    />
  )
}

function valorFinal(tokens: Nodo, tipo: string, valor: unknown) {
  if (tipo === 'shadow') return sombraCss(tokens, valor)
  return String(resolver(tokens, valor))
}

// Los nombres y valores no se parten: si la tabla no cabe, se desplaza de lado.
const celdaCodigo: CSSProperties = {
  ...estilos.codigo,
  overflowWrap: 'normal',
  whiteSpace: 'nowrap',
  padding: '6px 8px',
}

export function TokensComponente({ tokens, clases }: { tokens: Nodo; clases: Clases }) {
  const componentes = hijo(tokens, 'component')
  return (
    <div>
      {Object.entries(componentes)
        .filter(([clave]) => !clave.startsWith('$'))
        .map(([componente, grupo]) => {
          const filas = tokensConTipo(grupo as Nodo)
          return (
            <section key={componente} style={{ marginBottom: 32 }}>
              <h3 style={{ margin: '0 0 4px', fontSize: 16 }}>
                {componente} · {filas.length} tokens
              </h3>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
                  <thead>
                    <tr style={{ textAlign: 'left' }}>
                      <th style={{ padding: '6px 8px' }}>Token</th>
                      <th style={{ padding: '6px 8px' }}>Clase de Tailwind</th>
                      <th style={{ padding: '6px 8px' }}>Apunta a</th>
                      <th style={{ padding: '6px 8px' }}>Valor</th>
                      <th style={{ padding: '6px 8px' }}>Muestra</th>
                      <th style={{ padding: '6px 8px' }}>Para qué sirve</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filas.map(({ nombre, token, tipo }) => (
                      <tr
                        key={nombre}
                        style={{
                          borderTop: '1px solid color-mix(in srgb, currentColor 12%, transparent)',
                        }}
                      >
                        <td style={{ ...celdaCodigo, fontWeight: 600 }}>
                          {componente}.{nombre}
                        </td>
                        <td style={celdaCodigo}>
                          <ListaClases clases={clases} token={`component.${componente}.${nombre}`} />
                        </td>
                        <td style={celdaCodigo}>
                          {String(token.$value)}
                        </td>
                        <td style={celdaCodigo}>
                          {valorFinal(tokens, tipo, token.$value)}
                        </td>
                        <td style={{ padding: '6px 8px' }}>
                          <Muestra tokens={tokens} tipo={tipo} valor={token.$value} />
                        </td>
                        <td style={{ padding: '6px 8px', minWidth: 240 }}>{token.$description}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )
        })}
    </div>
  )
}
