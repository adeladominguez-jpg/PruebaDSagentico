import { expect, userEvent } from 'storybook/test'

// Prueba de teclado de los componentes, para las historias «Teclado» de
// Storybook. Comprueba la regla 2 de docs/accesibilidad.md:
//
// - Tab llega a cada parte que se puede usar, en el orden de lectura, y se
//   salta lo desactivado.
// - Al llegar, se ve el anillo doble, completo: el de color por dentro y el
//   blanco por fuera, con al menos 9:1 entre ellos, y sin que nada lo corte.
// - Después de la última parte, Tab sale del componente: el foco no se queda
//   atrapado.
// - Mayúsculas + Tab recorre las mismas partes al revés.
//
// El resultado se ve en Storybook, en la pestaña Interactions de la historia.

type Contexto = {
  canvasElement: HTMLElement
  step: (nombre: string, paso: () => Promise<void>) => unknown
}

// Contraste mínimo entre los dos anillos (regla 2).
const CONTRASTE_MINIMO_ENTRE_ANILLOS = 9

/**
 * Recorre con Tab las partes de un componente que se pueden usar y comprueba
 * que en cada una se ve el anillo de foco.
 *
 * @param paradas Las partes, en el orden en que se leen. Si no hay ninguna,
 * comprueba que Tab no se para en el componente.
 */
export async function recorrerConTab({ canvasElement, step }: Contexto, paradas: HTMLElement[]) {
  // Empieza desde fuera del componente.
  if (document.activeElement instanceof HTMLElement) document.activeElement.blur()

  if (paradas.length === 0) {
    await step('Tab no se para: no hay nada que se pueda usar', async () => {
      await userEvent.tab()
      await expect(canvasElement.contains(document.activeElement), 'Tab se ha parado dentro').toBe(false)
    })
    return
  }

  for (const [i, parada] of paradas.entries()) {
    await step(`Tab ${i + 1}: llega a «${nombreDe(parada)}» y se ve el foco`, async () => {
      await userEvent.tab()
      await expect(document.activeElement, `Tab no ha llegado a «${nombreDe(parada)}»`).toBe(parada)
      if (i > 0) await comprobarOrdenDeLectura(paradas[i - 1], parada)
      await comprobarAnillo(parada)
    })
  }

  await step('Tab sale del componente: el foco no se queda atrapado', async () => {
    await userEvent.tab()
    await expect(canvasElement.contains(document.activeElement), 'El foco se ha quedado dentro').toBe(false)
  })

  for (const [i, parada] of [...paradas].reverse().entries()) {
    await step(`Mayúsculas + Tab ${i + 1}: vuelve a «${nombreDe(parada)}»`, async () => {
      await userEvent.tab({ shift: true })
      await expect(document.activeElement, `Mayúsculas + Tab no ha vuelto a «${nombreDe(parada)}»`).toBe(parada)
      await comprobarAnillo(parada)
    })
  }
}

// El nombre que diría un lector de pantalla, para los textos de la prueba.
function nombreDe(elemento: HTMLElement) {
  const conEtiqueta = elemento instanceof HTMLInputElement || elemento instanceof HTMLTextAreaElement
  const etiqueta = conEtiqueta ? elemento.labels?.[0]?.textContent : null
  return (elemento.getAttribute('aria-label') ?? etiqueta ?? elemento.textContent ?? '').trim()
}

// Tab sigue el orden de lectura: la siguiente parte está a la derecha, en la
// misma fila, o más abajo.
async function comprobarOrdenDeLectura(anterior: HTMLElement, siguiente: HTMLElement) {
  const a = anterior.getBoundingClientRect()
  const b = siguiente.getBoundingClientRect()
  const mismaFila = b.top < a.bottom && a.top < b.bottom
  const enOrden = mismaFila ? b.left >= a.right : b.top >= a.bottom
  await expect(enOrden, `«${nombreDe(siguiente)}» no va después de «${nombreDe(anterior)}» al leer`).toBe(true)
}

/**
 * Comprueba que en una parte con el foco se ve el anillo doble, completo. La
 * usa recorrerConTab en cada parada, y sirve sola cuando el recorrido con Tab
 * no se puede hacer entero, como dentro de un diálogo.
 */
export async function comprobarAnillo(elemento: HTMLElement) {
  // La prueba mueve el foco con código, no con una tecla de verdad. Si antes se
  // ha hecho clic con el ratón en Storybook, el navegador no lo trataría como
  // foco de teclado y no pintaría el anillo. Con focusVisible se lo pedimos.
  elemento.blur()
  elemento.focus({ focusVisible: true })
  await expect(elemento.matches(':focus-visible'), 'El navegador no lo trata como foco de teclado').toBe(true)

  // Se mide en cuanto llega el foco, sin esperar: el anillo tiene que verse
  // entero desde el primer momento, sin aparecer poco a poco.
  const estilo = getComputedStyle(elemento)
  const ancho = medidaDe('--ds-semantic-border-width-focus')
  const colorDentro = colorDe('--ds-semantic-color-border-focus')
  const colorFuera = colorDe('--ds-semantic-color-border-focus-inverted')

  // Anillo de dentro: una sombra sin desenfoque, pegada al borde.
  await expect(estilo.boxShadow, 'Falta el anillo de color de dentro').toContain(`${colorDentro} 0px 0px 0px ${ancho}`)

  // Anillo de fuera: el contorno blanco, separado lo que mide el de dentro.
  await expect(estilo.outlineStyle, 'Falta el anillo blanco de fuera').toBe('solid')
  await expect(estilo.outlineWidth, 'El anillo blanco no mide lo que el de color').toBe(ancho)
  await expect(estilo.outlineOffset, 'El anillo blanco no va justo por fuera del de color').toBe(ancho)
  await expect(estilo.outlineColor, 'El anillo de fuera no es blanco desde el primer momento').toBe(colorFuera)

  // Entre los dos anillos, al menos 9:1: así uno de los dos pasa 3:1 sobre
  // cualquier fondo.
  await expect(
    contraste(colorDentro, colorFuera),
    'Los dos anillos no tienen 9:1 entre ellos',
  ).toBeGreaterThanOrEqual(CONTRASTE_MINIMO_ENTRE_ANILLOS)

  // Nada lo corta: ninguna caja de alrededor que esconda lo que se sale de ella
  // (overflow) deja fuera el anillo.
  const fuera = parseFloat(estilo.outlineOffset) + parseFloat(estilo.outlineWidth)
  const r = elemento.getBoundingClientRect()
  for (let caja = elemento.parentElement; caja && caja !== document.body; caja = caja.parentElement) {
    const estiloCaja = getComputedStyle(caja)
    if (estiloCaja.overflowX === 'visible' && estiloCaja.overflowY === 'visible') continue
    const c = caja.getBoundingClientRect()
    const izquierda = c.left + caja.clientLeft
    const arriba = c.top + caja.clientTop
    const cabe =
      r.left - fuera >= izquierda &&
      r.top - fuera >= arriba &&
      r.right + fuera <= izquierda + caja.clientWidth &&
      r.bottom + fuera <= arriba + caja.clientHeight
    await expect(cabe, 'Una caja de alrededor corta el anillo de foco').toBe(true)
  }
}

// Lee un color de los tokens tal como lo pinta el navegador, en rgb().
function colorDe(variable: string) {
  const muestra = document.createElement('span')
  muestra.style.color = `var(${variable})`
  document.body.append(muestra)
  const color = getComputedStyle(muestra).color
  muestra.remove()
  return color
}

// Lee una medida de los tokens en píxeles, como «2px».
function medidaDe(variable: string) {
  const muestra = document.createElement('div')
  muestra.style.borderTop = `var(${variable}) solid`
  document.body.append(muestra)
  const medida = getComputedStyle(muestra).borderTopWidth
  muestra.remove()
  return medida
}

// Contraste entre dos colores rgb(), con la fórmula de WCAG 2.2.
function contraste(color1: string, color2: string) {
  const [l1, l2] = [luminancia(color1), luminancia(color2)].sort((a, b) => b - a)
  return (l1 + 0.05) / (l2 + 0.05)
}

function luminancia(color: string) {
  const [r, g, b] = (color.match(/\d+/g) ?? []).slice(0, 3).map((valor) => {
    const c = Number(valor) / 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
