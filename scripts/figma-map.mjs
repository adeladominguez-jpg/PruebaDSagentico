// Escribe docs/figma-map.md: qué propiedad de Figma le toca a cada prop de
// cada componente, a partir de sus contratos (contracts/) y de las reglas de
// figma/reglas.json.
//
// Uso:
//   npm run figma-map
//
// Cada prop se compara con las reglas en orden y se queda con la primera que
// encaja. Una regla encaja si la prop cumple todo lo de uno de sus casos
// («when»): su tipo, su nombre, si viene de HTML, si es obligatoria y, en los
// ReactNode, si la parte que la pinta es un texto o un hueco. Si la prop tiene
// una excepción con «figma» en su contrato, manda la excepción.
//
// Antes de escribir, comprueba que todo cuadra: que cada prop encaja en una
// regla o tiene su excepción, que los tipos son los de Figma, que una
// excepción no cambia el nombre de su prop y que un componente no repite el
// nombre de una propiedad. Si algo falla, se para, lo dice y no escribe nada.

import { readdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

const ARCHIVOS = {
  contratos: 'contracts',
  esquema: 'contract.schema.json',
  reglas: 'figma/reglas.json',
  mapa: 'docs/figma-map.md',
}

class ErrorDeMapa extends Error {}

const fallo = (mensaje) => {
  throw new ErrorDeMapa(mensaje)
}

const codigo = (texto) => `\`${texto}\``

// «iconStart» → «icon-start», como se llaman las partes de anatomy.
const conGuiones = (nombre) => nombre.replace(/[A-Z]/g, (letra) => `-${letra.toLowerCase()}`)

// Los valores de un tipo con valores fijos: «'sm' | 'md'» → ['sm', 'md'] y
// «2 | 3» → ['2', '3'].
const valoresDelTipo = (tipo) => tipo.split('|').map((valor) => valor.trim().replace(/^'(.*)'$/, '$1'))

// ---------------------------------------------------------------------------
// 1. Leer y comprobar las reglas

function leerReglas(reglas) {
  const tipos = reglas.propertyTypes
  if (!Array.isArray(tipos) || !tipos.length) fallo(`${ARCHIVOS.reglas} no dice los tipos de Figma (propertyTypes).`)
  if (!Array.isArray(reglas.parts?.text) || !Array.isArray(reglas.parts?.slot)) {
    fallo(`${ARCHIVOS.reglas} no dice qué partes son texto y cuáles hueco (parts.text y parts.slot).`)
  }

  const comprobarPropiedad = (propiedad, donde) => {
    if (!tipos.includes(propiedad.type)) fallo(`${donde}: ${propiedad.type} no es un tipo de Figma (${tipos.join(', ')}).`)
    if (!propiedad.name) fallo(`${donde}: falta el nombre de la propiedad.`)
    if ((propiedad.type === 'VARIANT') !== ('values' in propiedad)) {
      fallo(`${donde}: solo las VARIANT llevan valores, y siempre los llevan.`)
    }
  }

  const ids = new Set()
  for (const regla of [...reglas.rules, ...reglas.figmaOnly]) {
    if (!regla.id) fallo(`${ARCHIVOS.reglas} tiene una regla sin id.`)
    if (ids.has(regla.id)) fallo(`${ARCHIVOS.reglas} repite la regla ${regla.id}.`)
    ids.add(regla.id)
  }

  for (const regla of reglas.rules) {
    const donde = `${ARCHIVOS.reglas}, regla ${regla.id}`
    if (!Array.isArray(regla.when) || !regla.when.length) fallo(`${donde}: no dice cuándo encaja (when).`)
    for (const caso of regla.when) {
      for (const clave of ['type', 'propPattern']) {
        if (!caso[clave]) continue
        try {
          new RegExp(caso[clave])
        } catch {
          fallo(`${donde}: ${clave} no es una expresión regular válida: ${caso[clave]}`)
        }
      }
      if (caso.part && !(caso.part in reglas.parts)) fallo(`${donde}: part vale ${caso.part}, y solo puede ser text o slot.`)
      if (!caso.why && !regla.why) fallo(`${donde}: falta el porqué (why).`)
    }
    regla.figma.forEach((propiedad) => comprobarPropiedad(propiedad, donde))
  }
  for (const regla of reglas.figmaOnly) comprobarPropiedad(regla.figma, `${ARCHIVOS.reglas}, regla ${regla.id}`)

  return reglas
}

// ---------------------------------------------------------------------------
// 2. Aplicar las reglas a cada prop

// La parte de anatomy que pinta una prop: la que la nombra entre paréntesis,
// como «(children)», o la que se llama como ella.
function parteDe(prop, contrato) {
  const mencion = `(${prop.name})`
  return (
    contrato.anatomy.find((parte) => parte.element.includes(mencion) || parte.description.includes(mencion)) ??
    contrato.anatomy.find((parte) => parte.part === conGuiones(prop.name))
  )
}

// «text» o «slot», según la primera palabra del elemento de la parte.
function claseDeParte(parte, reglas) {
  const etiqueta = parte.element.trim().split(/[\s(]/)[0].toLowerCase()
  if (reglas.parts.text.includes(etiqueta)) return 'text'
  if (reglas.parts.slot.includes(etiqueta)) return 'slot'
  return null
}

function cumple(caso, prop, contrato, reglas) {
  if (caso.props && !caso.props.includes(prop.name)) return null
  if (caso.propPattern && !new RegExp(caso.propPattern).test(prop.name)) return null
  if (caso.type && !new RegExp(caso.type).test(prop.type)) return null
  if ('inherited' in caso && prop.inherited !== caso.inherited) return null
  if ('required' in caso && prop.required !== caso.required) return null
  if (!caso.part) return { parte: null }
  const parte = parteDe(prop, contrato)
  if (!parte || claseDeParte(parte, reglas) !== caso.part) return null
  return { parte }
}

// Las propiedades de Figma de una regla, con el nombre y los valores de la prop.
function propiedadesDe(regla, prop) {
  return regla.figma
    .filter((propiedad) => !propiedad.onlyIfOptional || !prop.required)
    .map((propiedad) => ({
      name: propiedad.name.replace('{prop}', prop.name),
      type: propiedad.type,
      ...(propiedad.values && {
        values: propiedad.values === '{values}' ? valoresDelTipo(prop.type) : propiedad.values,
      }),
    }))
}

function filaDe(prop, contrato, reglas) {
  const excepcion = contrato.exceptions?.find((e) => e.prop === prop.name && e.figma)
  if (excepcion) {
    return { prop: prop.name, regla: null, propiedades: excepcion.figma, porque: excepcion.reason, excepcion: true }
  }
  for (const regla of reglas.rules) {
    for (const caso of regla.when) {
      const encaje = cumple(caso, prop, contrato, reglas)
      if (!encaje) continue
      let porque = caso.why ?? regla.why
      if (encaje.parte) {
        porque += ` Lo pinta la capa ${codigo(encaje.parte.part)}, que es ${claseDeParte(encaje.parte, reglas) === 'text' ? 'un texto' : 'un hueco'}.`
      }
      return { prop: prop.name, regla: regla.id, propiedades: propiedadesDe(regla, prop), porque, excepcion: false }
    }
  }
  return null
}

// Las propiedades que existen solo en Figma, como state: sus valores son los
// de la regla que el componente tiene en su contrato.
function filasSoloDeFigma(contrato, reglas) {
  const filas = []
  for (const regla of reglas.figmaOnly) {
    if (regla.id !== 'state') fallo(`${ARCHIVOS.reglas}: no sé aplicar la regla ${regla.id}, que existe solo en Figma.`)
    const estados = new Set(contrato.states.intrinsic.map((estado) => estado.name))
    const [reposo, ...resto] = regla.figma.values
    const valores = resto.filter((valor) => estados.has(valor))
    if (!valores.length) continue
    filas.push({
      prop: null,
      regla: regla.id,
      propiedades: [{ ...regla.figma, values: [reposo, ...valores] }],
      porque: regla.why,
      excepcion: false,
    })
  }
  return filas
}

function mapaDe(contrato, reglas, errores) {
  const donde = `contracts/${contrato.archivo}`
  for (const excepcion of contrato.exceptions ?? []) {
    if (!excepcion.figma) continue
    if (!contrato.props.some((prop) => prop.name === excepcion.prop)) {
      errores.push(`${donde}: la excepción de ${excepcion.prop} no es de ninguna prop del contrato.`)
    }
    for (const propiedad of excepcion.figma) {
      if (!reglas.propertyTypes.includes(propiedad.type)) {
        errores.push(`${donde}: la excepción de ${excepcion.prop} usa ${propiedad.type}, que no es un tipo de Figma.`)
      }
      // Una excepción cambia el tipo de una prop, nunca su nombre (ADR-002):
      // en Figma se llama como la prop, con un punto al final o sin él.
      if (propiedad.name !== excepcion.prop && propiedad.name !== `${excepcion.prop}.`) {
        errores.push(
          `${donde}: la excepción de ${excepcion.prop} crea la propiedad ${propiedad.name}, que no existe en el código. Una excepción puede cambiar el tipo, pero no el nombre: en Figma se llama «${excepcion.prop}» o «${excepcion.prop}.» (ADR-002).`,
        )
      }
    }
  }

  const filas = []
  for (const prop of contrato.props) {
    const fila = filaDe(prop, contrato, reglas)
    if (fila) filas.push(fila)
    else {
      errores.push(
        `${donde}: ${prop.name} (${prop.type}) no encaja en ninguna regla de ${ARCHIVOS.reglas}. Ponla como excepción en el contrato, con «prop» y «figma» y el nombre de la prop, para que la apruebe una persona.`,
      )
    }
  }
  filas.push(...filasSoloDeFigma(contrato, reglas))

  const nombres = new Set()
  for (const propiedad of filas.flatMap((fila) => fila.propiedades)) {
    if (nombres.has(propiedad.name)) errores.push(`${donde}: dos propiedades de Figma se llaman ${propiedad.name}.`)
    nombres.add(propiedad.name)
  }
  return filas
}

// ---------------------------------------------------------------------------
// 3. Escribir docs/figma-map.md

const celda = (texto) => String(texto).replaceAll('|', '\\|').replaceAll('\n', ' ')

function informe(mapas, reglas) {
  const props = mapas.flatMap((mapa) => mapa.filas.filter((fila) => fila.prop))
  const fuera = props.filter((fila) => fila.regla === 'not-in-figma').length
  const excepciones = props.filter((fila) => fila.excepcion).length

  const lineas = [
    '# Mapa de Figma',
    '',
    `> **Archivo generado**: no lo edites a mano. Sale de [\`contracts/\`](../contracts/) y [\`figma/reglas.json\`](../figma/reglas.json) con \`npm run figma-map\`.`,
    '',
    'Qué propiedad de Figma le toca a cada prop de cada componente, y por qué. Cada propiedad de Figma se llama igual que su prop del código, con un punto al final o sin él (ADR-002). La única que no sale de una prop es `state`. Todo lo que acaba en Figma va en inglés: los nombres de las propiedades, sus tipos, sus valores y los nombres de las capas. Solo la explicación del porqué va en español.',
    '',
    `**Resumen:** ${mapas.length} componentes y ${props.length} props. ${props.length - fuera} pasan a Figma (${excepciones} de ellas por una excepción de su contrato) y ${fuera} no pasan.`,
    '',
    '## Reglas',
    '',
    'Cada prop se compara con las reglas en este orden y se queda con la primera que encaja. Lo que no encaja en ninguna va como excepción en el contrato del componente, y lo aprueba una persona. Una excepción puede cambiar el tipo de una propiedad, pero no su nombre. Las propiedades de Figma van en el mismo orden que las props del contrato, y al final las que existen solo en Figma.',
    '',
    '| Regla | Qué dice |',
    '| --- | --- |',
    ...[...reglas.rules, ...reglas.figmaOnly].map((regla) => `| ${codigo(regla.id)} | ${celda(regla.$description)} |`),
    '',
  ]

  for (const { contrato, filas } of mapas) {
    lineas.push(
      `## ${contrato.name}`,
      '',
      `Contrato: [\`contracts/${contrato.archivo}\`](../contracts/${contrato.archivo}).`,
      '',
      '| Prop | Propiedad en Figma | Tipo | Valores | Regla | Por qué |',
      '| --- | --- | --- | --- | --- | --- |',
    )
    for (const fila of filas) {
      const propiedades = fila.propiedades.length ? fila.propiedades : [null]
      const columna = (dar) => propiedades.map((p) => (p ? dar(p) : '—')).join('<br>')
      lineas.push(
        `| ${fila.prop ? codigo(fila.prop) : 'solo en Figma'} | ${columna((p) => codigo(p.name))} | ${columna((p) => p.type)} | ${columna((p) => (p.values ? p.values.map(codigo).join(', ') : '—'))} | ${fila.excepcion ? 'excepción del contrato' : codigo(fila.regla)} | ${celda(fila.porque)} |`,
      )
    }
    lineas.push('', `**Capas**, de fuera adentro: ${contrato.anatomy.map((parte) => codigo(parte.part)).join(' · ')}.`, '')
  }
  return lineas.join('\n')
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
  const reglas = leerReglas(await leerJson(ARCHIVOS.reglas))
  const archivos = (await readdir(path.join(raiz, ARCHIVOS.contratos)))
    .filter((archivo) => archivo.endsWith('.json') && archivo !== ARCHIVOS.esquema)
    .sort()
  const contratos = []
  for (const archivo of archivos) {
    contratos.push({ ...(await leerJson(`${ARCHIVOS.contratos}/${archivo}`)), archivo })
  }
  contratos.sort((a, b) => a.name.localeCompare(b.name))

  const errores = []
  const mapas = contratos.map((contrato) => ({ contrato, filas: mapaDe(contrato, reglas, errores) }))
  if (errores.length) fallo(errores.map((error) => `- ${error}`).join('\n'))

  const texto = informe(mapas, reglas)
  const cambia = (await leerSiExiste(ARCHIVOS.mapa)) !== texto
  if (cambia) await writeFile(path.join(raiz, ARCHIVOS.mapa), texto)

  for (const { contrato, filas } of mapas) {
    const propiedades = filas.flatMap((fila) => fila.propiedades).length
    console.log(`${contrato.name}: ${propiedades} propiedades de Figma.`)
  }
  console.log(`\n${cambia ? 'Escrito:    ' : 'Sin cambios:'} ${ARCHIVOS.mapa}`)
} catch (error) {
  if (!(error instanceof ErrorDeMapa)) throw error
  console.error(`\nNo se ha escrito ${ARCHIVOS.mapa}.\n\n${error.message}`)
  process.exitCode = 1
}
