# Accesibilidad

La accesibilidad engloba muchos criterios (las pautas WCAG 2.2, la referencia internacional, tienen más de 80), y este design system cubre cuatro: **contraste**, **navegación por teclado**, **nombre accesible** y **lectura con lector de pantalla**.

Cada componente de `src/components/` tiene que cumplir las cuatro, en modo claro y en modo oscuro. Así lo pide el principio 3 del [ADR-001](adr/001-alcance.md). Al final hay una tabla con lo que no se cubre.

Para revisar un componente o una pantalla con las cuatro reglas está la skill [`ds-a11y-checker`](../.claude/skills/ds-a11y-checker/SKILL.md): da un informe por regla y arregla lo que falle.

## 1. Contraste

*Criterios 1.4.3 y 1.4.11 de WCAG 2.2.*

El contraste mide cuánto se distingue un color del que tiene detrás. Se escribe con dos números, como 4,5:1. El primero va de 1 (los dos colores son iguales) a 21 (negro sobre blanco), y cuanto más alto es, mejor se ve. Hace falta para quien ve poco, pero también para quien mira el móvil con el sol de frente o con poco brillo.

- **Texto:** al menos **4,5:1** con su fondo, sea del tamaño que sea.
- **Iconos que informan, bordes de los campos y anillo de foco:** al menos **3:1** con lo que tienen al lado.

No cuenta lo que está desactivado ni lo que es solo decoración, como la línea que separa el pie de una tarjeta.

**✅ Así sí:** en el botón primary, el texto es casi negro (`gray.950`) sobre el verde de la marca (`brand.400`). Da **12,2:1**.

**❌ Así no:** texto blanco sobre el mismo verde. Da **1,65:1**: con el sol de frente, el botón parece vacío.

**Checklist**

- [ ] Cada texto tiene al menos 4,5:1 con su fondo.
- [ ] Cada icono que informa tiene al menos 3:1 con su fondo.
- [ ] El borde de cada campo tiene al menos 3:1 con el fondo.
- [ ] El anillo de foco tiene al menos 3:1 con lo que tiene al lado.
- [ ] Se cumple en modo claro y en modo oscuro.

Para medirlo, copia los dos colores con el selector de color del navegador y compáralos en un comprobador de contraste. El del texto también lo mide el panel **Accessibility** de Storybook (mira la regla 3).

## 2. Navegación por teclado

*Criterios 2.1.1, 2.4.3 y 2.4.7 de WCAG 2.2.*

Hay personas que no usan el ratón: porque no ven el puntero, porque les tiembla la mano o porque con el teclado van más rápido. Por eso, todo lo que se hace con el ratón se tiene que poder hacer con estas teclas:

| Tecla | Qué hace |
| --- | --- |
| Tab | Lleva al siguiente elemento que se puede usar. Con Mayúsculas + Tab, vuelve al anterior. |
| Enter | Pulsa un botón o abre un enlace. |
| Espacio | Pulsa un botón o marca una casilla. |
| Esc | Cierra lo que se ha abierto encima, como un menú o una ventana. |

- **En un orden lógico:** Tab recorre la pantalla en el mismo orden en que se lee: de arriba abajo y de izquierda a derecha.
- **Con el foco visible:** el foco es la marca que dice dónde estás cuando te mueves con el teclado. En este design system es un **anillo doble** alrededor del elemento: uno de color por dentro y otro blanco por fuera. Sobre un fondo claro destaca el de color, y sobre uno oscuro, el blanco. Así pasa 3:1 sobre cualquier fondo. Para conseguirlo, los dos anillos tienen que tener al menos **9:1** entre ellos: entonces cualquier fondo tiene 3:1 o más con uno de los dos.

**✅ Así sí:**

```tsx
<Button onClick={guardarCita}>Guardar cita</Button>
```

Button es un botón de verdad: Tab llega a él, Enter y Espacio lo pulsan y, al llegar, se ve el anillo doble.

**❌ Así no:**

```tsx
<div onClick={guardarCita}>Guardar cita</div>
```

Con el ratón funciona, pero Tab se lo salta, y Enter y Espacio no hacen nada. Quien usa el teclado no puede guardar la cita.

**Checklist**

- [ ] Con Tab se llega a todo lo que se puede pulsar o rellenar, y con Mayúsculas + Tab se vuelve atrás.
- [ ] Tab sigue el orden de lectura: de arriba abajo y de izquierda a derecha.
- [ ] Enter y Espacio hacen lo mismo que un clic.
- [ ] Esc cierra lo que se abre encima, como un menú o una ventana.
- [ ] Al llegar con el teclado, se ve el anillo doble: el de color por dentro y el blanco por fuera.
- [ ] El anillo se ve entero desde el primer momento: no aparece poco a poco ni lo corta la caja que lo rodea.
- [ ] Los dos anillos tienen al menos 9:1 entre ellos.

Para comprobarlo, cada componente tiene en Storybook una historia **Teclado**. Recorre con Tab sus partes, en orden y luego al revés, y en cada una mira que el anillo doble se vea. El resultado sale abajo, en la pestaña **Interactions**: «PASS» si todo cumple y, si algo falla, el paso en rojo dice qué. Enter, Espacio y Esc se comprueban en la historia del componente que los usa.

## 3. Nombre accesible

*Criterio 4.1.2 de WCAG 2.2.*

Un lector de pantalla es un programa que lee en voz alta lo que hay en la pantalla, para quien no la ve. Por ejemplo, VoiceOver en el iPhone y el Mac, o TalkBack en Android. Al llegar a un botón o a un campo, dice su nombre y qué es: «Guardar cita, botón». Si no tiene nombre, solo dice «botón», y nadie sabe para qué sirve.

Por eso, cada componente interactivo (todo lo que se puede pulsar o rellenar) tiene un nombre. Sale de uno de estos tres sitios:

- **Su texto:** `<Button>Guardar cita</Button>` se llama «Guardar cita».
- **Su etiqueta (`label`):** `<Input label="Correo electrónico" />` se llama «Correo electrónico». La etiqueta nunca va vacía. Si no tiene que verse, como en el campo para escribir en un chat, se oculta con `hideLabel`: no se ve, pero el lector la sigue diciendo.
- **Un `aria-label`:** un texto que no se ve, pero que el lector sí lee. Es para lo que no tiene texto, como un botón que solo lleva un icono.

El nombre dice qué hace, no cómo es: «Cerrar», no «X» ni «Botón gris».

**✅ Así sí:**

```tsx
<Button iconStart={IconX} aria-label="Cerrar" />
```

Se ve una X, y el lector dice «Cerrar, botón».

**❌ Así no:**

```tsx
<Button iconStart={IconX} />
```

Se ve la misma X, pero el lector solo dice «botón». Por eso TypeScript no deja escribirlo: avisa de que falta el `aria-label`.

**Checklist**

- [ ] Cada botón, enlace y campo tiene nombre: su texto, su `label` o un `aria-label`.
- [ ] Cada botón que solo lleva un icono tiene `aria-label`.
- [ ] El nombre dice qué hace, no cómo es.
- [ ] Ningún campo tiene la etiqueta vacía. Si no tiene que verse, lleva `hideLabel`.
- [ ] En Storybook, el panel **Accessibility** no muestra fallos.
- [ ] Al recorrerlo con un lector de pantalla, cada elemento dice su nombre. En el Mac, VoiceOver se enciende y se apaga con Cmd + F5.

El panel **Accessibility** está abajo en cada historia de Storybook. Revisa la historia y muestra los fallos que encuentra, como un botón sin nombre o un texto con poco contraste. No lo ve todo:

- Un campo con la etiqueta vacía y un `placeholder` le parece bien, porque toma el `placeholder` como nombre, aunque desaparece al escribir.
- No sabe si el nombre dice qué hace: «X» le vale igual que «Cerrar».

Por eso, además del panel, hay que repasar el checklist.

## 4. Lectura con lector de pantalla

*Criterios 1.3.1 y 1.1.1 de WCAG 2.2.*

Quien usa un lector de pantalla no ve cómo está ordenada la pantalla: la escucha. Para hacerse una idea, salta de encabezado en encabezado, como quien mira el índice de un libro. Y de las imágenes y los iconos solo sabe lo que diga su texto alternativo.

- **Los encabezados van en orden:** `h1` es el título de la pantalla, que se pone con PageTitle, `h2` el de cada sección, que se escribe sin clases porque ya trae su estilo, y `h3` el de lo que va dentro de una sección. No se salta ningún nivel: después de un `h1` va un `h2`, no un `h3`. El nivel lo marca el lugar que ocupa el título, no el tamaño de la letra.
- **Lo que tiene significado lleva texto alternativo:** un texto que cuenta lo mismo que la imagen o el icono. En una imagen va en `alt`. Un icono con significado que va solo, como el de un botón sin texto, lo recibe con un `aria-label` (mira la regla 3).
- **Lo decorativo se oculta:** una imagen de adorno lleva `alt=""`, y un icono que acompaña a un texto que ya dice lo mismo lleva `aria-hidden="true"`. Así el lector no lo nombra ni lo repite. Los iconos de los componentes ya lo hacen. Por eso Badge siempre lleva texto: su icono está oculto, y TypeScript no deja escribir un Badge sin texto.

**✅ Así sí:**

```tsx
<PageTitle>Mis análisis</PageTitle>
<h2>Este año</h2>
<Card
  title="Análisis de sangre"
  image={{ src: grafica, alt: 'El colesterol bajó de 220 a 180 entre enero y junio' }}
/>
```

Los encabezados van en orden: el título de Card sale como `h3`, su nivel si no se dice otra cosa, debajo del `h2`. Y el `alt` cuenta lo que enseña la gráfica.

**❌ Así no:**

```tsx
<PageTitle>Mis análisis</PageTitle>
<Card
  title="Análisis de sangre"
  image={{ src: grafica, alt: 'gráfica' }}
/>
```

Del `h1` se salta al `h3` del título de Card, así que parece que falta una sección. Se arregla con `titleLevel={2}`: el título pasa a ser un `h2` y se ve igual. Y «gráfica» no dice qué enseña: quien no la ve se queda sin el dato.

**Checklist**

- [ ] Hay un `h1` con el título de la pantalla: un PageTitle.
- [ ] Los encabezados no se saltan niveles: después de `h1` va `h2`, y después de `h2`, `h3`.
- [ ] Cada Card con título tiene el `titleLevel` que le toca por su lugar en la pantalla.
- [ ] Cada imagen que informa tiene un `alt` que cuenta lo que enseña, no lo que es («El colesterol bajó…», no «gráfica»).
- [ ] Cada imagen decorativa tiene `alt=""`.
- [ ] Cada icono que acompaña a un texto tiene `aria-hidden="true"`.
- [ ] Cada icono con significado que va solo tiene texto alternativo.
- [ ] Con un lector de pantalla, la lista de encabezados se entiende como un índice.

## Lo que no se cubre

Estos criterios también son parte de la accesibilidad, pero este design system no los cubre: no tiene reglas ni comprobaciones para ellos. Entre paréntesis va el número de cada criterio en WCAG 2.2.

| Qué no se cubre | Qué es |
| --- | --- |
| Zona táctil mínima (2.5.8) | Lo que se pulsa mide al menos 24 × 24 px, o tiene espacio libre alrededor, para acertar con el dedo o con un ratón aunque tiemble la mano. |
| No depender solo del color (1.4.1) | El color nunca es la única pista. Un campo con error no solo se pone rojo: también lleva un mensaje. Así lo entiende quien no distingue los colores. |
| Texto ampliable al 200 % (1.4.4) | Al ampliar el texto al doble con el navegador, nada se corta, se tapa ni se pierde. |
| Pantallas estrechas sin scroll horizontal (1.4.10) | En una pantalla de 320 px de ancho, que es como ampliar al 400 % en un ordenador, todo se lee bajando, sin mover la pantalla de lado. |
| Movimiento reducido (2.3.3, nivel AAA) | Si la persona ha pedido en su móvil u ordenador que haya menos movimiento, las animaciones se quitan o se suavizan. A algunas personas el movimiento les marea. |
| Tiempo suficiente (2.2.1) | Si algo tiene un tiempo límite, como una sesión que se cierra sola, se avisa antes y se puede alargar o quitar. |
| Subtítulos y transcripciones (1.2.1, 1.2.2, 1.2.3 y 1.2.5) | Lo que se oye también se puede leer: los vídeos llevan subtítulos y las grabaciones de audio, como las consultas, una transcripción. Lo que solo se ve en un vídeo también se cuenta con palabras. |
| Idioma de la página (3.1.1) | La página dice en qué idioma está, para que el lector de pantalla lo pronuncie bien. |
| Lenguaje sencillo (3.1.5, nivel AAA) | Los textos se entienden con una lectura básica. Si uno necesita más, como un informe médico, se acompaña de una explicación sencilla. |
| Sin destellos (2.3.1) | Nada parpadea más de tres veces por segundo. Los destellos pueden provocar crisis a personas con epilepsia. |
| Ayuda con los errores (3.3.1 y 3.3.3) | Cuando algo está mal, se dice con palabras qué falla y, si se sabe, cómo arreglarlo: «Escribe la fecha como 12/03/2027», no solo «Fecha no válida». |

Dos de ellos, el movimiento reducido y el lenguaje sencillo, son de nivel AAA: van más allá del AA que el ADR-001 toma como referencia.

Que no haya scroll horizontal a 390 px sí se revisa, porque lo pide el principio 4 del ADR-001 para el móvil. Pero ese criterio de accesibilidad pide más: 320 px.
