// Preparación de los tests de lógica (npm test). Se ejecuta antes de cada
// archivo de test.
import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach, vi } from 'vitest'

// Al acabar cada test, quita lo que ha dibujado y deshace los espías, para que
// el siguiente empiece de cero.
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

// jsdom, el navegador simulado de los tests, no sabe abrir ni cerrar un
// <dialog>: no tiene showModal(), show() ni close(). Este sustituto hace lo
// mínimo que necesita la lógica de Dialog: abrir, cerrar y avisar con el evento
// close un momento después, como el navegador. Lo que solo hace un navegador de verdad
// (llevar el foco dentro, cerrar con Esc y bloquear la pantalla de detrás) lo
// prueba Storybook.
if (typeof HTMLDialogElement.prototype.showModal !== 'function') {
  // showModal() abre el diálogo encima de todo; show(), sin bloquear la
  // pantalla de detrás. Aquí los dos solo lo abren.
  HTMLDialogElement.prototype.showModal = function () {
    this.setAttribute('open', '')
  }
  HTMLDialogElement.prototype.show = function () {
    this.setAttribute('open', '')
  }
  HTMLDialogElement.prototype.close = function () {
    if (!this.hasAttribute('open')) return
    this.removeAttribute('open')
    setTimeout(() => this.dispatchEvent(new Event('close')))
  }
}
