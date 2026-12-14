// Calcula el contraste de los colores semánticos a partir de las reglas de
// tokens/contrast-pairs.json y lo escribe en docs/contraste.md.
//
// Uso:
//   npm run contrast
//
// Las reglas van por grupos, no pareja a pareja. Cada regla dice qué colores
// (por el principio de su nombre y por si terminan o no en «inverted») van
// sobre qué grupo de fondos. Con «sameRole», cada color va solo sobre los
// fondos de su mismo rol: «color.text.brand.inverted» sobre
// «color.background.brand» y sus estados. El script forma todas las parejas,
// calcula su contraste con la fórmula de WCAG 2.2 y apunta cuáles no llegan al
// mínimo.
//
// Antes de calcular, comprueba que las reglas están bien: que cada fondo
// semántico está en un grupo (o exento), que ningún fondo está en dos grupos,
// que cada nombre apunta a un token que existe y que, con «sameRole», ningún
// color ni ningún fondo se queda sin pareja. Si algo falla, se para y lo dice.

import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

const ARCHIVOS = {
  tokens: 'tokens/tokens.json',
  reglas: 'tokens/contrast-pairs.json',
  informe: 'docs/contraste.md',
}

// Qué es cada «kind» de las reglas.
const TIPOS = {
  text: 'texto',
  ui: 'interfaz (iconos y bordes)',
}

const NOMBRES_DE_GRUPO = {
  light: 'Fondos claros',
  strong: 'Fondos fuertes',
}

class ErrorDeContraste extends Error {}

const fallo = (mensaje) => {
  throw new ErrorDeContraste(mensaje)
}

const esDato = ([clave]) => !clave.startsWith('$')

// El rol de un color es la parte del nombre que va detrás de su elemento:
// «color.text.brand.inverted» y «color.background.brand.hover» son de «brand».
const rolDe = (nombre) => nombre.split('.')[2]

// Los colores de una comprobación: los que empiezan por su «foreground»,
// terminan (o no) en «inverted» y no están exentos.
function coloresDeDelante(comprobacion, colores, esExento) {
  return [...colores.keys()].filter(
    (nombre) =>
      nombre.startsWith(`${comprobacion.foreground}.`) &&
      nombre.endsWith('.inverted') === comprobacion.inverted &&
      !esExento(nombre),
  )
}

// Los fondos sobre los que se mide un color: todos los de su grupo o, con
// «sameRole», solo los de su mismo rol.
function fondosPara(color, comprobacion, grupos) {
  const fondos = grupos.get(comprobacion.on).tokens
  return comprobacion.sameRole ? fondos.filter((fondo) => rolDe(fondo) === rolDe(color)) : fondos
}

// ---------------------------------------------------------------------------
// 1. Leer los colores semánticos
//
// Cada color con su nombre corto («color.text.neutral»: sin «semantic.» ni
// «$root»), el alias al que apunta y su valor final en hexadecimal.

function buscar(tokens, ruta) {
  let nodo = tokens
  for (const clave of ruta) nodo = nodo?.[clave]
  if (nodo && typeof nodo === 'object' && !('$value' in nodo) && nodo.$root) return nodo.$root
  return nodo
}

// Sigue los alias («{color.gray.900}») hasta el valor de verdad.
function resolver(tokens, valor, nombre, vistos = new Set()) {
  if (typeof valor !== 'string' || !valor.startsWith('{')) return valor
  const ruta = valor
    .slice(1, -1)
    .split('.')
    .filter((parte) => parte !== '$root')
  if (vistos.has(ruta.join('.'))) fallo(`${nombre} apunta en círculo a ${valor}.`)
  vistos.add(ruta.join('.'))
  const destino = buscar(tokens, ruta)
  if (!destino || typeof destino !== 'object' || !('$value' in destino)) {
    fallo(`${nombre} apunta a ${valor}, que no existe.`)
  }
  return resolver(tokens, destino.$value, nombre, vistos)
}

// Devuelve el color como «#rrggbb», o como «#rrggbbaa» si tiene transparencia.
// Un color con transparencia no se puede medir, porque su contraste depende de
// lo que tenga debajo: solo vale si está en «exempt» (lo comprueba leerReglas).
function hexadecimal(valor, nombre) {
  const texto = String(valor).trim().toLowerCase()
  if (/^#[0-9a-f]{3}$/.test(texto)) return `#${[...texto.slice(1)].map((c) => c + c).join('')}`
  if (/^#[0-9a-f]{6}$/.test(texto)) return texto
  if (/^#[0-9a-f]{8}$/.test(texto)) return texto
  return fallo(`${nombre} vale ${valor}, y solo sé calcular el contraste de colores en hexadecimal.`)
}

const tieneTransparencia = (valor) => valor.length === 9

function coloresSemanticos(tokens) {
  const colores = new Map()
  const recorrer = (nodo, nombre) => {
    for (const [clave, hijo] of Object.entries(nodo)) {
      if (clave.startsWith('$') && clave !== '$root') continue
      if (!hijo || typeof hijo !== 'object') continue
      const nombreHijo = clave === '$root' ? nombre : `${nombre}.${clave}`
      if ('$value' in hijo) {
        const valor = hexadecimal(resolver(tokens, hijo.$value, nombreHijo), nombreHijo)
        colores.set(nombreHijo, { alias: String(hijo.$value), valor })
      } else {
        recorrer(hijo, nombreHijo)
      }
    }
  }
  if (!tokens.semantic?.color) fallo('tokens/tokens.json no tiene el grupo semantic.color.')
  recorrer(tokens.semantic.color, 'color')
  return colores
}

// ---------------------------------------------------------------------------
// 2. El contraste, con la fórmula de WCAG 2.2

function luminancia(hex) {
  const canal = (i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  }
  return 0.2126 * canal(1) + 0.7152 * canal(3) + 0.0722 * canal(5)
}

function contraste(a, b) {
  const [clara, oscura] = [luminancia(a), luminancia(b)].sort((x, y) => y - x)
  return (clara + 0.05) / (oscura + 0.05)
}

// ---------------------------------------------------------------------------
// 3. Leer y comprobar las reglas

// «*.disabled» → vale por cualquier nombre que termine en «.disabled».
function patron(texto) {
  const escapado = texto.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*')
  return new RegExp(`^${escapado}$`)
}

function leerReglas(reglas, colores) {
  const problemas = []
  const fondos = [...colores.keys()].filter((nombre) => nombre.startsWith('color.background.'))

  // Tokens exentos: no necesitan contraste.
  const exentos = Object.entries(reglas.exempt ?? {})
    .filter(esDato)
    .map(([texto, motivo]) => ({ texto, motivo, patron: patron(texto) }))
  for (const exento of exentos) {
    exento.tokens = [...colores.keys()].filter((nombre) => exento.patron.test(nombre))
    if (!exento.tokens.length) problemas.push(`En «exempt», «${exento.texto}» no vale por ningún color semántico.`)
  }
  const esExento = (nombre) => exentos.some((exento) => exento.patron.test(nombre))

  // Un color con transparencia no se puede medir: tiene que estar exento.
  for (const [nombre, { valor }] of colores) {
    if (tieneTransparencia(valor) && !esExento(nombre)) {
      problemas.push(
        `${nombre} vale ${valor}, que tiene transparencia: su contraste depende de lo que tenga debajo. Solo vale para algo que no lleva nada encima ni necesita contraste. Si es así, añádelo a «exempt» con el motivo.`,
      )
    }
  }

  // Grupos de fondos.
  const grupos = new Map()
  const grupoDe = new Map()
  for (const [clave, grupo] of Object.entries(reglas.backgrounds ?? {}).filter(esDato)) {
    if (!Array.isArray(grupo?.tokens)) {
      problemas.push(`El grupo de fondos «${clave}» no tiene la lista «tokens».`)
      continue
    }
    grupos.set(clave, { descripcion: grupo.$description ?? '', tokens: grupo.tokens })
    for (const nombre of grupo.tokens) {
      if (!colores.has(nombre)) problemas.push(`El grupo «${clave}» tiene ${nombre}, que no existe en tokens/tokens.json.`)
      else if (!nombre.startsWith('color.background.')) problemas.push(`El grupo «${clave}» tiene ${nombre}, que no es un fondo.`)
      else if (esExento(nombre)) problemas.push(`${nombre} está en el grupo «${clave}» y también en «exempt».`)
      if (grupoDe.has(nombre)) problemas.push(`${nombre} está en dos grupos: «${grupoDe.get(nombre)}» y «${clave}».`)
      grupoDe.set(nombre, clave)
    }
  }
  if (!grupos.size) problemas.push('No hay ningún grupo de fondos en «backgrounds».')

  // Cada fondo tiene que estar en un grupo o exento.
  for (const nombre of fondos) {
    if (!grupoDe.has(nombre) && !esExento(nombre)) {
      problemas.push(
        `${nombre} no está en ningún grupo de fondos. Añádelo a su grupo en tokens/contrast-pairs.json, o a «exempt» si no lleva nada que necesite contraste.`,
      )
    }
  }

  // Reglas.
  const lista = Array.isArray(reglas.rules) ? reglas.rules : []
  if (!lista.length) problemas.push('No hay ninguna regla en «rules».')
  lista.forEach((regla, i) => {
    const cual = `La regla ${i + 1}${regla.name ? ` («${regla.name}»)` : ''}`
    if (!regla.name) problemas.push(`${cual} no tiene «name».`)
    if (!(regla.kind in TIPOS)) problemas.push(`${cual} tiene «kind» ${JSON.stringify(regla.kind)}; tiene que ser ${Object.keys(TIPOS).join(' o ')}.`)
    if (typeof regla.minContrast !== 'number' || regla.minContrast < 1 || regla.minContrast > 21) {
      problemas.push(`${cual} tiene «minContrast» ${JSON.stringify(regla.minContrast)}; tiene que ser un número entre 1 y 21.`)
    }
    if (!Array.isArray(regla.checks) || !regla.checks.length) problemas.push(`${cual} no tiene «checks».`)
    for (const comprobacion of regla.checks ?? []) {
      const { foreground, inverted, on } = comprobacion
      const hayColores = [...colores.keys()].some((nombre) => nombre.startsWith(`${foreground}.`))
      if (typeof foreground !== 'string' || !hayColores) problemas.push(`${cual}: no hay ningún color que empiece por «${foreground}».`)
      if (typeof inverted !== 'boolean') problemas.push(`${cual}: «inverted» tiene que ser true o false.`)
      if (!grupos.has(on)) problemas.push(`${cual}: el grupo de fondos «${on}» no existe.`)
      const { sameRole } = comprobacion
      if (sameRole !== undefined && typeof sameRole !== 'boolean') problemas.push(`${cual}: «sameRole» tiene que ser true o false.`)
      // Con «sameRole», cada color tiene que tener algún fondo de su rol en el
      // grupo, y cada fondo, algún color de su rol. Si no, se quedaría sin medir.
      if (sameRole === true && grupos.has(on) && hayColores) {
        const delanteros = coloresDeDelante(comprobacion, colores, esExento)
        const fondos = grupos.get(on).tokens
        for (const color of delanteros) {
          if (!fondos.some((fondo) => rolDe(fondo) === rolDe(color))) {
            problemas.push(`${cual}: ${color} no tiene ningún fondo de su rol («${rolDe(color)}») en el grupo «${on}», así que no se mediría con nada.`)
          }
        }
        for (const fondo of fondos) {
          if (!delanteros.some((color) => rolDe(color) === rolDe(fondo))) {
            problemas.push(
              `${cual}: ${fondo} está en el grupo «${on}», pero no hay ningún ${foreground}${inverted ? ' inverted' : ''} de su rol («${rolDe(fondo)}») para medir encima.`,
            )
          }
        }
      }
    }
  })

  if (problemas.length) fallo(`Las reglas de ${ARCHIVOS.reglas} tienen problemas:\n  - ${problemas.join('\n  - ')}`)
  return { grupos, exentos, esExento, reglas: lista }
}

// ---------------------------------------------------------------------------
// 4. Formar las parejas y calcular su contraste

function formarParejas({ grupos, esExento, reglas }, colores) {
  return reglas.map((regla, i) => ({
    numero: i + 1,
    regla,
    bloques: regla.checks.map((comprobacion) => {
      const delanteros = coloresDeDelante(comprobacion, colores, esExento)
      const fondos = grupos.get(comprobacion.on).tokens
      const parejas = delanteros.flatMap((color) =>
        fondosPara(color, comprobacion, grupos).map((fondo) => {
          const valor = contraste(colores.get(color).valor, colores.get(fondo).valor)
          return { color, fondo, valor, cumple: valor >= regla.minContrast }
        }),
      )
      return { comprobacion, delanteros, fondos, parejas }
    }),
  }))
}

// ---------------------------------------------------------------------------
// 5. Escribir docs/contraste.md

// Dos decimales, sin redondear hacia arriba: 4,499 es 4,49 y no llega a 4,5.
const cifra = (valor) => (Math.floor(valor * 100) / 100).toFixed(2).replace('.', ',')
const minimo = (valor) => `${String(valor).replace('.', ',')}:1`
const codigo = (texto) => `\`${texto}\``
const sinPrefijo = (nombre) => nombre.replace(/^color\.background\./, '')
const conValor = (nombre, colores) => `${codigo(nombre)} (${colores.get(nombre).valor})`

function queColores(comprobacion) {
  return comprobacion.inverted
    ? `${codigo(comprobacion.foreground)} que terminan en ${codigo('inverted')}`
    : `${codigo(comprobacion.foreground)} que no terminan en ${codigo('inverted')}`
}

const nombreDeGrupo = (clave) => `${NOMBRES_DE_GRUPO[clave] ?? 'Fondos'} (${codigo(clave)})`
const deSuRol = (comprobacion) => (comprobacion.sameRole ? ', solo los de su mismo rol' : '')

function informe(colores, lectura, resultado) {
  const todas = resultado.flatMap((r) => r.bloques.flatMap((b) => b.parejas.map((p) => ({ ...p, regla: r }))))
  const fallan = todas.filter((p) => !p.cumple)
  const lineas = [
    '# Contraste',
    '',
    `> **Archivo generado**: no lo edites a mano. Sale de [${codigo(ARCHIVOS.reglas)}](../${ARCHIVOS.reglas}) y [${codigo(ARCHIVOS.tokens)}](../${ARCHIVOS.tokens}) con ${codigo('npm run contrast')}.`,
    '',
    'El contraste de cada color semántico sobre los fondos en los que puede ir. Las parejas no se escriben una a una: salen de unas pocas reglas por grupos. Así, un color nuevo de texto, icono o borde entra solo en su regla por su nombre, y un fondo nuevo solo hay que añadirlo a su grupo.',
    '',
    `**Resumen:** ${todas.length} parejas. ${todas.length - fallan.length} cumplen ✅ y ${fallan.length} no cumplen ❌.`,
    '',
    'El contraste se calcula con la fórmula de WCAG 2.2 y se escribe con dos decimales, sin redondear hacia arriba: 4,499 sale como 4,49 y no llega a 4,5.',
    '',
    '## Cómo se forman las parejas',
    '',
    '### Reglas',
    '',
    `Cada regla junta unos colores, por el principio de su nombre, con un grupo de fondos. Con ${codigo('sameRole')}, cada color va solo sobre los fondos de su mismo rol. El rol es la parte del nombre que va detrás de ${codigo('text')}, ${codigo('icon')}, ${codigo('border')} o ${codigo('background')}: ${codigo('brand')} en ${codigo('color.text.brand.inverted')}.`,
    '',
    '| Regla | Colores | Sobre | Tipo | Mínimo | Parejas |',
    '| --- | --- | --- | --- | --- | ---: |',
  ]
  for (const { numero, regla, bloques } of resultado) {
    for (const { comprobacion, parejas } of bloques) {
      lineas.push(
        `| ${numero}. ${regla.name} | ${queColores(comprobacion)} | ${nombreDeGrupo(comprobacion.on)}${deSuRol(comprobacion)} | ${codigo(regla.kind)}: ${TIPOS[regla.kind]} | ${minimo(regla.minContrast)} | ${parejas.length} |`,
      )
    }
  }

  lineas.push('', '### Grupos de fondos', '')
  for (const [clave, grupo] of lectura.grupos) {
    lineas.push(`**${nombreDeGrupo(clave)}.** ${grupo.descripcion}`, '')
    for (const nombre of grupo.tokens) lineas.push(`- ${conValor(nombre, colores)}`)
    lineas.push('')
  }

  lineas.push('### Sin contraste', '', 'Estos tokens no entran en ninguna regla, porque no necesitan contraste.', '', '| Tokens | Por qué |', '| --- | --- |')
  for (const exento of lectura.exentos) {
    const tokens = exento.tokens.map(codigo).join(', ')
    const cuales = exento.texto.includes('*') ? `${codigo(exento.texto)}: ${tokens}` : tokens
    lineas.push(`| ${cuales} | ${exento.motivo} |`)
  }

  lineas.push('', `## Parejas que no cumplen (${fallan.length})`, '')
  if (fallan.length) {
    lineas.push('| Regla | Color | Fondo | Contraste | Mínimo |', '| --- | --- | --- | ---: | ---: |')
    for (const p of fallan) {
      lineas.push(
        `| ${p.regla.numero} | ${conValor(p.color, colores)} | ${conValor(p.fondo, colores)} | ${cifra(p.valor)}:1 | ${minimo(p.regla.regla.minContrast)} |`,
      )
    }
  } else {
    lineas.push('Ninguna: todas las parejas cumplen.')
  }

  lineas.push(
    '',
    '## Todas las parejas',
    '',
    `Cada fila es un color, y cada columna, un fondo (sin ${codigo('color.background.')} delante). ✅ cumple y ❌ no llega al mínimo.`,
  )
  for (const { numero, regla, bloques } of resultado) {
    for (const { comprobacion, delanteros, fondos, parejas } of bloques) {
      lineas.push(
        '',
        // Si la regla tiene más de una parte, el título dice cuál es.
        `### ${numero}. ${regla.name}${bloques.length > 1 ? `: ${comprobacion.inverted ? 'inverted' : 'normales'}, sobre ${(NOMBRES_DE_GRUPO[comprobacion.on] ?? comprobacion.on).toLowerCase()}${comprobacion.sameRole ? ' de su rol' : ''}` : ''}`,
        '',
        `${queColores(comprobacion)}, sobre los fondos del grupo ${codigo(comprobacion.on)}${deSuRol(comprobacion)}. Tipo ${codigo(regla.kind)}, mínimo ${minimo(regla.minContrast)}.${comprobacion.sameRole ? ' «—» es una pareja que no se mide, porque el fondo es de otro rol.' : ''}`,
        '',
        `| Color | ${fondos.map((f) => codigo(sinPrefijo(f))).join(' | ')} |`,
        `| --- | ${fondos.map(() => '---:').join(' | ')} |`,
      )
      for (const color of delanteros) {
        const celdas = fondos.map((fondo) => {
          const p = parejas.find((x) => x.color === color && x.fondo === fondo)
          if (!p) return '—'
          return `${cifra(p.valor)} ${p.cumple ? '✅' : '❌'}`
        })
        lineas.push(`| ${codigo(color)} | ${celdas.join(' | ')} |`)
      }
    }
  }
  lineas.push('')
  return { texto: lineas.join('\n'), todas, fallan }
}

// ---------------------------------------------------------------------------

async function leerJson(archivo) {
  const texto = await readFile(path.join(raiz, archivo), 'utf8')
  try {
    return JSON.parse(texto)
  } catch (error) {
    return fallo(`${archivo} no es un JSON válido: ${error.message}`)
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
  const colores = coloresSemanticos(await leerJson(ARCHIVOS.tokens))
  const lectura = leerReglas(await leerJson(ARCHIVOS.reglas), colores)
  const resultado = formarParejas(lectura, colores)
  const { texto, todas, fallan } = informe(colores, lectura, resultado)

  const cambia = (await leerSiExiste(ARCHIVOS.informe)) !== texto
  if (cambia) await writeFile(path.join(raiz, ARCHIVOS.informe), texto)

  console.log(`${todas.length} parejas: ${todas.length - fallan.length} cumplen y ${fallan.length} no cumplen.`)
  if (fallan.length) {
    console.log('\nNo cumplen:')
    for (const p of fallan) {
      console.log(`  - ${p.color} sobre ${p.fondo}: ${cifra(p.valor)}:1 (mínimo ${minimo(p.regla.regla.minContrast)})`)
    }
  }
  console.log(`\n${cambia ? 'Escrito:    ' : 'Sin cambios:'} ${ARCHIVOS.informe}`)
} catch (error) {
  if (!(error instanceof ErrorDeContraste)) throw error
  console.error(`\nNo se ha calculado el contraste.\n\n${error.message}`)
  process.exitCode = 1
}
