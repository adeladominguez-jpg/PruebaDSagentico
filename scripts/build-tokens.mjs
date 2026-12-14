// Genera, a partir de tokens/tokens.json, los archivos que usan el código y la
// documentación:
//
//   src/styles/tokens.css          una variable CSS por token
//   src/styles/theme.css           el bloque @theme de Tailwind, que convierte los
//                                  tokens semánticos y de componente en clases,
//                                  y la letra de toda la app
//   src/styles/token-classes.json  qué clase tiene cada token, para Storybook
//   docs/tokens.md                 la tabla token → clase de Tailwind
//
// Uso:
//   npm run tokens               escribe los archivos
//   npm run tokens -- --check    solo comprueba que están al día; no escribe nada
//
// Antes de escribir, comprueba que ninguna clase nueva se llama igual que una
// que ya trae Tailwind y que no se cambia ninguna de sus escalas.

import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { createRequire } from 'node:module'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { __unstable__loadDesignSystem as cargarTailwind } from 'tailwindcss'

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const soloComprobar = process.argv.includes('--check')

const ARCHIVOS = {
  tokens: 'src/styles/tokens.css',
  tema: 'src/styles/theme.css',
  clases: 'src/styles/token-classes.json',
  tabla: 'docs/tokens.md',
}

const PREFIJO = 'ds'

// La letra de toda la app es la del texto normal.
const LETRA_DE_LA_APP = ['semantic', 'typography', 'body', 'font-family']

const AVISO = [
  'ARCHIVO GENERADO: no lo edites a mano.',
  'Sale de tokens/tokens.json con «npm run tokens» (scripts/build-tokens.mjs).',
]

class ErrorDeTokens extends Error {}

const fallo = (mensaje) => {
  throw new ErrorDeTokens(mensaje)
}

// ---------------------------------------------------------------------------
// 1. Leer los tokens

// Al leer el JSON, JavaScript pone «050» detrás de «2400». Las claves que son
// números se ordenan de menor a mayor («050» va entre «0» y «100»), y detrás
// van las demás, en el orden del archivo.
function enOrden(nodo) {
  const entradas = Object.entries(nodo)
  const esNumero = ([clave]) => /^\d+$/.test(clave)
  return [
    ...entradas.filter(esNumero).sort(([a], [b]) => Number(a) - Number(b)),
    ...entradas.filter((entrada) => !esNumero(entrada)),
  ]
}

// Recorre el árbol y devuelve los tokens en orden. La ruta no lleva «$root»:
// el valor base de un grupo se llama como el grupo.
function aplanar(nodo, ruta = [], tipo, nombre = []) {
  const tipoGrupo = nodo.$type ?? tipo
  if ('$value' in nodo) {
    return [{ ruta, nombre: nombre.join('.'), tipo: tipoGrupo, valor: nodo.$value, descripcion: nodo.$description }]
  }
  const salida = []
  for (const [clave, hijo] of enOrden(nodo)) {
    if (clave.startsWith('$') && clave !== '$root') continue
    const rutaHijo = clave === '$root' ? ruta : [...ruta, clave]
    salida.push(...aplanar(hijo, rutaHijo, tipoGrupo, [...nombre, clave]))
  }
  return salida
}

const nivelDe = (ruta) =>
  ruta[0] === 'semantic' ? 'semantic' : ruta[0] === 'component' ? 'component' : 'primitive'

const variableCss = (ruta) => `--${PREFIJO}-${ruta.join('-')}`
const nombreCorto = (ruta) => ruta.join('.')

// ---------------------------------------------------------------------------
// 2. Escribir cada valor en CSS

const FAMILIAS_GENERICAS = new Set([
  'serif',
  'sans-serif',
  'monospace',
  'cursive',
  'fantasy',
  'system-ui',
  'ui-serif',
  'ui-sans-serif',
  'ui-monospace',
  'ui-rounded',
  'emoji',
  'math',
])

function valorCss(valor, tipo, rutas, dondeEsta) {
  if (typeof valor === 'string' && valor.startsWith('{')) {
    const destino = valor
      .slice(1, -1)
      .split('.')
      .filter((parte) => parte !== '$root')
    if (!rutas.has(destino.join('.'))) fallo(`${dondeEsta} apunta a ${valor}, que no existe.`)
    return `var(${variableCss(destino)})`
  }
  if (tipo === 'fontFamily') {
    return valor
      .map((familia) =>
        FAMILIAS_GENERICAS.has(familia) || /^-?[a-zA-Z][\w-]*$/.test(familia) ? familia : `"${familia}"`,
      )
      .join(', ')
  }
  if (tipo === 'shadow') {
    const sombras = Array.isArray(valor) ? valor : [valor]
    return sombras
      .map((s) => {
        const pieza = (p) => valorCss(s[p], 'dimension', rutas, `${dondeEsta} (${p})`)
        const partes = [pieza('offsetX'), pieza('offsetY'), pieza('blur'), pieza('spread'), pieza('color')]
        return (s.inset ? 'inset ' : '') + partes.join(' ')
      })
      .join(', ')
  }
  if (typeof valor === 'number' || typeof valor === 'string') return String(valor)
  return fallo(`${dondeEsta} tiene un valor que no sé escribir en CSS: ${JSON.stringify(valor)}`)
}

// ---------------------------------------------------------------------------
// 3. De cada token, sus variables de Tailwind y sus clases
//
// La clase es la utilidad de Tailwind más el nombre del token, sin «semantic.»
// ni «component.»; en los colores, sin «color.», y en los estilos de texto, sin
// «typography.». Los grosores semánticos no repiten «border»:
// border-width-default en lugar de border-border-width-default.

// Qué utilidades usa cada color, según el elemento que pinta. Los colores de
// borde sirven también para los dos anillos del foco: ring- (el de dentro) y
// outline- (el de fuera). El de detrás de un diálogo (backdrop) es un fondo, y
// se usa con backdrop:bg-.
const UTILIDADES_COLOR = {
  background: ['bg'],
  backdrop: ['bg'],
  text: ['text'],
  icon: ['text'],
  border: ['border', 'outline', 'ring'],
}

function utilidadesDeColor(elemento, token) {
  return UTILIDADES_COLOR[elemento] ?? fallo(`No sé qué clase darle a ${token.nombre}: el color «${elemento}» no es fondo, fondo de detrás, texto, icono ni borde.`)
}

// Devuelve { tema: [[variable, valor]], clases: [...], nota? }.
function clasesSemanticas(token, valor) {
  const [, grupo, ...resto] = token.ruta
  if (grupo === 'color') {
    const clave = resto.join('-')
    return {
      tema: [[`--color-${clave}`, valor]],
      clases: utilidadesDeColor(resto[0], token).map((u) => `${u}-${clave}`),
    }
  }
  if (grupo === 'typography') {
    const [estilo, pieza] = resto
    // La clase de la letra no puede ser font-body: esa es la del peso.
    if (pieza === 'font-family') {
      return { tema: [[`--font-family-${estilo}`, valor]], clases: [`font-family-${estilo}`] }
    }
    if (pieza === 'font-size') {
      return {
        tema: [[`--text-${estilo}`, valor]],
        clases: [`text-${estilo}`],
        nota: 'pone a la vez el tamaño, el interlineado y el peso del estilo',
      }
    }
    if (pieza === 'line-height') {
      return {
        tema: [
          [`--text-${estilo}--line-height`, valor],
          [`--leading-${estilo}`, valor],
        ],
        clases: [`leading-${estilo}`],
      }
    }
    if (pieza === 'font-weight') {
      return {
        tema: [
          [`--text-${estilo}--font-weight`, valor],
          [`--font-weight-${estilo}`, valor],
        ],
        clases: [`font-${estilo}`],
      }
    }
  }
  if (grupo === 'space') {
    const clave = `space-${resto.join('-')}`
    return { tema: [[`--spacing-${clave}`, valor]], clases: [`p-${clave}`, `gap-${clave}`] }
  }
  if (grupo === 'radius') {
    const clave = `radius-${resto.join('-')}`
    return { tema: [[`--radius-${clave}`, valor]], clases: [`rounded-${clave}`] }
  }
  if (grupo === 'border-width') {
    const clave = `width-${resto.join('-')}`
    return {
      tema: [
        [`--border-width-${clave}`, valor],
        [`--outline-width-${clave}`, valor],
        [`--ring-width-${clave}`, valor],
      ],
      clases: [`border-${clave}`, `outline-${clave}`, `ring-${clave}`],
    }
  }
  if (grupo === 'elevation') {
    const clave = `elevation-${resto.join('-')}`
    return { tema: [[`--shadow-${clave}`, valor]], clases: [`shadow-${clave}`] }
  }
  // El tamaño de icono va en la escala de espaciado de Tailwind, que es la que
  // usa size- (ancho y alto a la vez).
  if (grupo === 'icon-size') {
    const clave = `icon-size-${resto.join('-')}`
    return { tema: [[`--spacing-${clave}`, valor]], clases: [`size-${clave}`] }
  }
  return fallo(`No sé qué clase darle a ${token.nombre}: añade una regla para el grupo «${grupo}» en scripts/build-tokens.mjs.`)
}

// Las medidas de los componentes se reconocen por el nombre de su propiedad.
const MEDIDAS_COMPONENTE = [
  [(p) => p === 'font-size', (c) => ({ tema: [[`--text-${c}`]], clases: [`text-${c}`] })],
  [(p) => p === 'line-height', (c) => ({ tema: [[`--leading-${c}`]], clases: [`leading-${c}`] })],
  [(p) => p === 'radius' || p.endsWith('-radius'), (c) => ({ tema: [[`--radius-${c}`]], clases: [`rounded-${c}`] })],
  [
    (p) => p === 'border-width',
    (c) => ({
      tema: [[`--border-width-${c}`], [`--outline-width-${c}`], [`--ring-width-${c}`]],
      clases: [`border-${c}`, `outline-${c}`, `ring-${c}`],
    }),
  ],
  [(p) => p.endsWith('offset'), (c) => ({ tema: [[`--outline-offset-${c}`]], clases: [`outline-offset-${c}`] })],
  [(p) => p === 'padding-x', (c) => ({ tema: [[`--spacing-${c}`]], clases: [`px-${c}`] })],
  [(p) => p === 'padding-y', (c) => ({ tema: [[`--spacing-${c}`]], clases: [`py-${c}`] })],
  [(p) => p.endsWith('padding-top'), (c) => ({ tema: [[`--spacing-${c}`]], clases: [`pt-${c}`] })],
  [(p) => p === 'padding' || p.endsWith('-padding'), (c) => ({ tema: [[`--spacing-${c}`]], clases: [`p-${c}`] })],
  [(p) => p === 'gap' || p.endsWith('-gap'), (c) => ({ tema: [[`--spacing-${c}`]], clases: [`gap-${c}`] })],
  [(p) => p === 'icon-size', (c) => ({ tema: [[`--spacing-${c}`]], clases: [`size-${c}`] })],
]

function clasesDeComponente(token, valor) {
  const [, , propiedad] = token.ruta
  const clave = token.ruta.slice(1).join('-')
  const conValor = ({ tema, clases }) => ({ tema: tema.map(([variable]) => [variable, valor]), clases })
  if (token.tipo === 'color') {
    return {
      tema: [[`--color-${clave}`, valor]],
      clases: utilidadesDeColor(propiedad, token).map((u) => `${u}-${clave}`),
    }
  }
  if (token.tipo === 'shadow') return { tema: [[`--shadow-${clave}`, valor]], clases: [`shadow-${clave}`] }
  if (token.tipo === 'fontWeight') return { tema: [[`--font-weight-${clave}`, valor]], clases: [`font-${clave}`] }
  const regla = MEDIDAS_COMPONENTE.find(([encaja]) => encaja(propiedad))
  if (token.tipo === 'dimension' && regla) return conValor(regla[1](clave))
  return fallo(`No sé qué clase darle a ${token.nombre}: añade una regla para «${propiedad}» en scripts/build-tokens.mjs.`)
}

// ---------------------------------------------------------------------------
// 4. Comprobar que ninguna clase choca con Tailwind

async function abrirTailwind(cssExtra = '') {
  const requerir = createRequire(path.join(raiz, 'package.json'))
  const cargarHoja = async (id, base) => {
    const archivo = id === 'tailwindcss' ? requerir.resolve('tailwindcss/index.css') : path.resolve(base, id)
    return { path: archivo, base: path.dirname(archivo), content: await readFile(archivo, 'utf8') }
  }
  return cargarTailwind(`@import "tailwindcss";\n${cssExtra}`, { base: raiz, loadStylesheet: cargarHoja })
}

async function comprobarTailwind(filas, variablesTema, temaCss) {
  const problemas = []
  const requerir = createRequire(path.join(raiz, 'package.json'))
  const temaDeTailwind = await readFile(requerir.resolve('tailwindcss/theme.css'), 'utf8')
  const variablesDeTailwind = new Set([...temaDeTailwind.matchAll(/^\s*(--[\w-]+)\s*:/gm)].map((m) => m[1]))

  // Las escalas de Tailwind no cambian: ninguna variable suya se reescribe…
  for (const variable of variablesTema) {
    if (variablesDeTailwind.has(variable)) problemas.push(`${variable} reescribiría una variable de Tailwind.`)
  }
  // …ni se añade un tono a una de sus paletas (gray, red, blue…).
  const paletas = new Set(
    [...variablesDeTailwind].map((v) => v.match(/^--color-([a-z]+)-\d+$/)?.[1]).filter(Boolean),
  )
  for (const variable of variablesTema) {
    const color = variable.match(/^--color-([a-z]+)(-|$)/)?.[1]
    if (color && paletas.has(color)) problemas.push(`${variable} añadiría un tono a la paleta «${color}» de Tailwind.`)
  }

  // Una misma clase no puede servir para dos cosas: text-x es tamaño si existe
  // --text-x y color si existe --color-x.
  const claves = (prefijo) =>
    new Set(
      [...variablesTema]
        .filter((v) => v.startsWith(prefijo) && !v.slice(prefijo.length).includes('--'))
        .map((v) => v.slice(prefijo.length)),
    )
  const colores = claves('--color-')
  // Lo mismo con font-x: es letra si existe --font-x y peso si existe --font-weight-x.
  const pesos = claves('--font-weight-')
  for (const clave of claves('--font-')) {
    if (!clave.startsWith('weight-') && pesos.has(clave)) problemas.push(`font-${clave} sería a la vez una letra y un peso.`)
  }
  for (const [utilidad, prefijo] of [
    ['text', '--text-'],
    ['border', '--border-width-'],
    ['outline', '--outline-width-'],
    ['ring', '--ring-width-'],
  ]) {
    for (const clave of claves(prefijo)) {
      if (colores.has(clave)) problemas.push(`${utilidad}-${clave} sería a la vez un color y una medida.`)
    }
  }

  // Ninguna clase existe ya en Tailwind…
  const todas = [...new Set(filas.flatMap((f) => f.clases))]
  const tailwindSolo = await abrirTailwind()
  tailwindSolo.candidatesToCss(todas).forEach((css, i) => {
    if (css !== null) problemas.push(`La clase ${todas[i]} ya existe en Tailwind.`)
  })
  // …y, con el tema nuevo, todas funcionan.
  const tailwindConTema = await abrirTailwind(temaCss)
  tailwindConTema.candidatesToCss(todas).forEach((css, i) => {
    if (css === null) problemas.push(`La clase ${todas[i]} no genera ningún estilo con theme.css.`)
  })

  if (problemas.length) fallo(`Hay clases que chocan con Tailwind:\n  - ${problemas.join('\n  - ')}`)
  return todas.length
}

// ---------------------------------------------------------------------------
// 5. Escribir los archivos

const TITULOS_SEMANTICOS = {
  'color.background': 'Color de fondo',
  'color.text': 'Color de texto',
  'color.icon': 'Color de icono',
  'color.border': 'Color de borde',
  'color.backdrop': 'Color de detrás de un diálogo',
  typography: 'Estilos de texto',
  space: 'Espaciado',
  radius: 'Radio',
  'border-width': 'Grosor de borde',
  elevation: 'Elevación',
  'icon-size': 'Tamaño de icono',
}

const NOMBRE_NIVEL = { primitive: 'Primitivos', semantic: 'Semánticos', component: 'Componentes' }

// Grupo de un token para separar bloques en los archivos.
function bloqueDe(ruta) {
  const nivel = nivelDe(ruta)
  if (nivel === 'primitive') return ruta.slice(0, ruta[0] === 'color' ? 2 : 1).join('.')
  if (nivel === 'semantic') return ruta.slice(1, ruta[1] === 'color' ? 3 : 2).join('.')
  return ruta.slice(1, 2).join('.')
}

const comentarioCss = (lineas) => ['/*', ...lineas.map((l) => (l ? ` * ${l}` : ' *')), ' */']

function escribirTokensCss(tokens, valores) {
  const lineas = [
    ...comentarioCss([
      ...AVISO,
      '',
      'Una variable CSS por token. Los alias apuntan a la variable de su token,',
      'así que la cadena componente → semántico → primitivo se mantiene también',
      'en el navegador: si cambia un primitivo, cambian los tokens que lo usan.',
    ]),
    '',
    ':root {',
  ]
  let nivelAnterior
  let bloqueAnterior
  for (const token of tokens) {
    const nivel = nivelDe(token.ruta)
    const bloque = bloqueDe(token.ruta)
    if (nivel !== nivelAnterior) {
      if (nivelAnterior) lineas.push('')
      lineas.push(`  /* ${NOMBRE_NIVEL[nivel]} */`)
    } else if (bloque !== bloqueAnterior) {
      lineas.push('')
    }
    lineas.push(`  ${variableCss(token.ruta)}: ${valores.get(token)};`)
    nivelAnterior = nivel
    bloqueAnterior = bloque
  }
  lineas.push('}', '')
  return lineas.join('\n')
}

function escribirTemaCss(filas, letraDeLaApp) {
  const lineas = [
    ...comentarioCss([
      ...AVISO,
      '',
      'Convierte los tokens semánticos y de componente en clases de Tailwind.',
      'Cada variable de este bloque crea clases: --color-background-brand crea',
      'bg-background-brand. La lista de clases está en docs/tokens.md.',
      '',
      '«inline» hace que cada clase use directamente la variable del token, la',
      'de tokens.css. Las escalas de Tailwind (bg-blue-600, p-4…) no cambian.',
      '',
      `Al final, la letra de toda la app: la de ${nombreCorto(LETRA_DE_LA_APP)}.`,
    ]),
    '',
    '@theme inline {',
  ]
  let bloqueAnterior
  for (const fila of filas) {
    const nivel = nivelDe(fila.token.ruta)
    const bloque = `${nivel}.${bloqueDe(fila.token.ruta)}`
    if (bloque !== bloqueAnterior) {
      if (bloqueAnterior) lineas.push('')
      const titulo =
        nivel === 'semantic'
          ? `Semánticos · ${TITULOS_SEMANTICOS[bloqueDe(fila.token.ruta)] ?? bloqueDe(fila.token.ruta)}`
          : `Componentes · ${bloqueDe(fila.token.ruta)}`
      lineas.push(`  /* ${titulo} */`)
    }
    for (const [variable, valor] of fila.tema) lineas.push(`  ${variable}: ${valor};`)
    bloqueAnterior = bloque
  }
  lineas.push(
    '}',
    '',
    `/* La letra de toda la app: ${nombreCorto(LETRA_DE_LA_APP)}. */`,
    '@layer base {',
    '  html,',
    '  :host {',
    `    font-family: var(${letraDeLaApp});`,
    '  }',
    '}',
    '',
  )
  return lineas.join('\n')
}

function escribirClasesJson(filas) {
  const mapa = Object.fromEntries(filas.map((f) => [nombreCorto(f.token.ruta), f.clases]))
  return `${JSON.stringify(mapa, null, 2)}\n`
}

const codigo = (texto) => `\`${texto}\``

function escribirTabla(filas, tokens) {
  const primitivos = tokens.filter((t) => nivelDe(t.ruta) === 'primitive').length
  const semanticos = filas.filter((f) => nivelDe(f.token.ruta) === 'semantic')
  const componentes = filas.filter((f) => nivelDe(f.token.ruta) === 'component')

  const tabla = (grupo) => [
    '| Token | Clase de Tailwind | Variable CSS |',
    '| --- | --- | --- |',
    ...grupo.map(({ token, clases, nota }) => {
      const celdaClases = clases.map(codigo).join(' · ') + (nota ? `: ${nota}` : '')
      return `| ${codigo(nombreCorto(token.ruta))} | ${celdaClases} | ${codigo(variableCss(token.ruta))} |`
    }),
  ]

  const porBloque = (grupo) => {
    const bloques = new Map()
    for (const fila of grupo) {
      const bloque = bloqueDe(fila.token.ruta)
      if (!bloques.has(bloque)) bloques.set(bloque, [])
      bloques.get(bloque).push(fila)
    }
    return bloques
  }

  const lineas = [
    '# Tokens y clases de Tailwind',
    '',
    `> ${AVISO[0].replace('ARCHIVO GENERADO', '**Archivo generado**')} Sale de [\`tokens/tokens.json\`](../tokens/tokens.json) con \`npm run tokens\`.`,
    '',
    'Cada token semántico y de componente tiene su clase de Tailwind. Con ella, un componente usa el token sin escribir el valor: `bg-button-background-brand` pinta el fondo con `component.button.background.brand`.',
    '',
    '## Cómo se forma el nombre de una clase',
    '',
    'Es la utilidad de Tailwind más el nombre del token, sin `semantic.` ni `component.`. En los colores se quita también `color.`, y en los estilos de texto, `typography.`:',
    '',
    '| Token | Utilidad | Clase |',
    '| --- | --- | --- |',
    '| `semantic.color.background.brand` | `bg-` (fondo) | `bg-background-brand` |',
    '| `semantic.color.icon.neutral` | `text-` (color de texto e icono) | `text-icon-neutral` |',
    '| `semantic.typography.heading` | `text-` (estilo de texto) | `text-heading` |',
    '| `semantic.typography.heading.font-family` | `font-` (letra) | `font-family-heading` |',
    '| `semantic.space.md` | `p-` (relleno), `gap-` (separación)… | `p-space-md` |',
    '| `semantic.radius.md` | `rounded-` (redondeo) | `rounded-radius-md` |',
    '| `semantic.elevation.md` | `shadow-` (sombra) | `shadow-elevation-md` |',
    '| `semantic.icon-size.md` | `size-` (ancho y alto del icono) | `size-icon-size-md` |',
    '| `component.button.background.brand` | `bg-` | `bg-button-background-brand` |',
    '| `component.button.padding-x.md` | `px-` (relleno a los lados) | `px-button-padding-x-md` |',
    '',
    'Los grosores semánticos no repiten la palabra `border`: `semantic.border-width.default` es `border-width-default`.',
    '',
    `La clase de la letra lleva \`family\` (\`font-family-heading\`), porque \`font-heading\` ya es la del peso. **Toda la app usa la letra de \`${nombreCorto(LETRA_DE_LA_APP)}\`**, así que no hace falta poner esa clase en cada texto: solo en el que tenga que usar otra letra.`,
    '',
    'El valor base de un grupo, que en `tokens.json` se llama `$root`, se nombra como el grupo: `semantic.color.background.brand` es `semantic.color.background.brand.$root`.',
    '',
    'La tabla da la clase de uso más habitual, pero vale cualquier utilidad del mismo tipo:',
    '',
    '- **Un color** sirve con cualquier utilidad de color: `bg-`, `text-`, `border-`, `outline-`, `ring-`…',
    '- **Un espacio** sirve con cualquier utilidad de medida: `p-`, `px-`, `m-`, `gap-`, `left-`…',
    '- **Un grosor** sirve para el borde (`border-`, `border-t-`…) y para los dos anillos del foco: el de dentro (`ring-`) y el de fuera (`outline-`).',
    '',
    '**Ninguna clase se llama igual que una de Tailwind** y **las escalas de Tailwind no cambian**: `bg-blue-600`, `text-sm` o `p-4` siguen existiendo, con sus valores de siempre. `npm run tokens` lo comprueba cada vez y se para si algo choca.',
    '',
    `**Los primitivos** (${primitivos}) no tienen clase: los componentes no los usan directamente. Tienen su variable CSS en \`src/styles/tokens.css\`, como \`--${PREFIJO}-color-brand-400\`.`,
    '',
    '## Qué genera `npm run tokens`',
    '',
    '| Archivo | Qué es |',
    '| --- | --- |',
    '| `src/styles/tokens.css` | Una variable CSS por token, con su valor o con el token al que apunta. |',
    '| `src/styles/theme.css` | El bloque `@theme` de Tailwind, que crea las clases de esta tabla, y la letra de toda la app. |',
    '| `src/styles/token-classes.json` | La misma tabla, en el formato que lee la página **Fundamentos/Semánticos** de Storybook. |',
    '| `docs/tokens.md` | Esta página. |',
    '',
    'Ninguno se edita a mano. Después de cambiar `tokens/tokens.json`, ejecuta `npm run tokens`. Para comprobar que están al día sin escribir nada, ejecuta `npm run tokens -- --check`.',
    '',
    `## Semánticos (${semanticos.length})`,
  ]
  for (const [bloque, grupo] of porBloque(semanticos)) {
    lineas.push('', `### ${TITULOS_SEMANTICOS[bloque] ?? bloque}`, '', ...tabla(grupo))
  }
  lineas.push('', `## Componentes (${componentes.length})`)
  for (const [bloque, grupo] of porBloque(componentes)) {
    const titulo = bloque.charAt(0).toUpperCase() + bloque.slice(1)
    lineas.push('', `### ${titulo} (${grupo.length})`, '', ...tabla(grupo))
  }
  lineas.push('')
  return lineas.join('\n')
}

// ---------------------------------------------------------------------------
// 6. Todo junto

async function generar() {
  const json = JSON.parse(await readFile(path.join(raiz, 'tokens/tokens.json'), 'utf8'))
  const tokens = aplanar(json)

  const rutas = new Set()
  const variables = new Set()
  for (const token of tokens) {
    const clave = nombreCorto(token.ruta)
    if (rutas.has(clave)) fallo(`Hay dos tokens que se llaman ${clave}.`)
    if (!/^[a-z0-9-]+$/.test(token.ruta.join('-'))) fallo(`${token.nombre} tiene caracteres que no valen en una variable CSS.`)
    rutas.add(clave)
    const variable = variableCss(token.ruta)
    if (variables.has(variable)) fallo(`Dos tokens darían la misma variable CSS: ${variable}.`)
    variables.add(variable)
  }

  const valores = new Map(tokens.map((t) => [t, valorCss(t.valor, t.tipo, rutas, t.nombre)]))

  const filas = []
  const variablesTema = new Set()
  for (const token of tokens) {
    const nivel = nivelDe(token.ruta)
    if (nivel === 'primitive') continue
    const valor = `var(${variableCss(token.ruta)})`
    const fila = nivel === 'semantic' ? clasesSemanticas(token, valor) : clasesDeComponente(token, valor)
    for (const [variable] of fila.tema) {
      if (variablesTema.has(variable)) fallo(`Dos tokens darían la misma variable de Tailwind: ${variable}.`)
      variablesTema.add(variable)
    }
    filas.push({ token, ...fila })
  }

  if (!rutas.has(nombreCorto(LETRA_DE_LA_APP))) fallo(`Falta ${nombreCorto(LETRA_DE_LA_APP)}: es la letra de toda la app.`)
  const temaCss = escribirTemaCss(filas, variableCss(LETRA_DE_LA_APP))
  const clasesComprobadas = await comprobarTailwind(filas, variablesTema, temaCss)

  return {
    resumen: { tokens: tokens.length, conClase: filas.length, clases: clasesComprobadas },
    contenidos: {
      [ARCHIVOS.tokens]: escribirTokensCss(tokens, valores),
      [ARCHIVOS.tema]: temaCss,
      [ARCHIVOS.clases]: escribirClasesJson(filas),
      [ARCHIVOS.tabla]: escribirTabla(filas, tokens),
    },
  }
}

async function leerSiExiste(archivo) {
  try {
    return await readFile(path.join(raiz, archivo), 'utf8')
  } catch {
    return null
  }
}

try {
  const { resumen, contenidos } = await generar()
  const desfasados = []
  for (const [archivo, contenido] of Object.entries(contenidos)) {
    if ((await leerSiExiste(archivo)) !== contenido) desfasados.push(archivo)
  }

  console.log(
    `${resumen.tokens} tokens leídos; ${resumen.conClase} tienen clase de Tailwind (${resumen.clases} clases, ninguna choca con Tailwind).`,
  )

  if (soloComprobar) {
    if (desfasados.length) {
      console.error(`\nEstos archivos no están al día con tokens/tokens.json:\n  - ${desfasados.join('\n  - ')}`)
      console.error('\nEjecuta «npm run tokens» para generarlos de nuevo.')
      process.exitCode = 1
    } else {
      console.log('Los archivos generados están al día.')
    }
  } else {
    for (const archivo of desfasados) {
      await mkdir(path.dirname(path.join(raiz, archivo)), { recursive: true })
      await writeFile(path.join(raiz, archivo), contenidos[archivo])
    }
    for (const archivo of Object.keys(contenidos)) {
      console.log(`${desfasados.includes(archivo) ? 'Escrito:    ' : 'Sin cambios:'} ${archivo}`)
    }
  }
} catch (error) {
  if (!(error instanceof ErrorDeTokens)) throw error
  console.error(`\nNo se han generado los archivos.\n\n${error.message}`)
  process.exitCode = 1
}
