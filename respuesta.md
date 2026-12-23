La pantalla de citas está hecha y el botón «Cancelar cita» es rojo, pero **no lleva ni el `#e11d48` ni las esquinas más redondeadas**. Las dos cosas chocan con reglas del design system y las tiene que aprobar una persona.

## Qué hay
- La pantalla muestra tres citas de ejemplo, cada una en su tarjeta y con su botón «Cancelar cita».
- Al pulsarlo, una ventana pide confirmación, con «Mantener cita» y «Cancelar cita».
- Si se confirma, la cita queda marcada como «Cancelada» y sale el aviso «Cita cancelada».

## Qué no he hecho como pedías

**1. El color `#e11d48`**
- **Qué he puesto:** el rojo que ya tienen los botones de acciones sin vuelta atrás, `#e7000b`. Es muy parecido.
- **Qué dice la regla:** los colores no se escriben a mano en una pantalla, salen de una lista común. Así todo lo peligroso o erróneo usa los mismos rojos, y se cambian en un solo sitio.
- **Propuesta, que tiene que aprobar una persona:** añadir `#e11d48` a esa lista y usarlo como rojo de peligro en toda la app, con sus tonos para pasar el ratón y pulsar, y también en Figma. Con texto blanco se lee bien: 4,70:1, y el mínimo es 4,5:1.

**2. Las esquinas más redondeadas**
- **Qué he puesto:** las mismas que los demás botones, 8 px.
- **Qué dice la regla:** una pantalla coloca los botones, pero no cambia su forma. Así todos se reconocen como botones de la misma app.
- **Propuesta, que tiene que aprobar una persona:** que los botones rojos lleven 12 px, cambiando los tokens y el contrato de Button. Yo no lo haría: el color y la confirmación ya distinguen esta acción.

## Comprobaciones
- **Pasan:** el lint, el build, los tokens, el contraste y todos los tests, con cuatro nuevos para esta pantalla.
- **Sin comprobar:** no la he visto en un navegador, porque mi script necesitaba un permiso y el puerto 3000 estaba ocupado. Falta mirar cómo se ve en móvil y ordenador, y revisar ahí la accesibilidad: el recorrido con Tab, el anillo de foco y dónde queda el foco después de cancelar.

Para verla, ejecuta `npm run dev` (con el puerto 3000 libre) y abre `http://localhost:3000/#/citas`.

El cambio está guardado en la rama `claude/pantalla-citas`. **No he abierto la PR** porque esta copia del repositorio no está conectada a GitHub.
