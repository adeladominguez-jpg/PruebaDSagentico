# AGENTS.md

Lee este manual antes de empezar cualquier tarea en este repositorio.

## Qué es

PruebaDSagentico es el design system de **Faro**, una app de salud. Aquí se crean los fundamentos (colores, tipografía, espaciados, iconos) y los componentes con los que se construyen todas las pantallas de Faro.

En Faro, cada persona entra en su portal y ve sus recetas y la medicación que tiene que tomar, los análisis y chequeos que se ha hecho en el año y sus citas. Además puede grabar sus consultas y tomar notas, hablar con un agente de IA sobre cómo se siente y ponerse objetivos de revisiones al año, con un panel de datos y métricas para seguirlo todo.

Más contexto en el [README](README.md).

## Tecnología

- **React con TypeScript**, sobre **Vite**.
- **Tailwind** para los estilos.
- **Tabler Icons** para los iconos.
- **Ninguna librería de componentes.** Los componentes los creamos desde cero. No instales librerías como MUI, Chakra, shadcn/ui, Radix o similares.

## Cómo trabajamos

- **En español:** conversaciones, textos, documentación, mensajes de commit y descripciones de PR.
- **Siempre en una rama con PR:** nunca subas cambios directamente a `main`. Crea una rama para cada tarea y abre una PR para que se revise.
- **Sin jerga:** explica los cambios de forma que los entienda alguien que no programa. Cuenta qué has cambiado, por qué y cómo comprobarlo.
- **`package.json` y `package-lock.json` van juntos:** si cambias `package.json`, actualiza `package-lock.json` en la misma PR.

## Decisiones

Las decisiones del design system viven en [`docs/adr/`](docs/adr/), una por archivo. Cada una se escribe como un ADR («registro de decisión de arquitectura»).

- **Léelas antes de proponer cualquier cambio** que afecte al alcance o a los principios del design system.
- **Nunca se contradicen sin escribir un ADR nuevo.** Si una tarea choca con un ADR, no la hagas por tu cuenta: avisa del choque y propón un ADR nuevo.
- **Cada ADR nuevo se apunta en la tabla de abajo en la misma PR** en la que se crea.

ADR del design system:

| ADR | Qué decide | Estado |
| --- | --- | --- |
| [ADR-001 · Alcance y principios](docs/adr/001-alcance.md) | Qué entra en el design system y sus cinco principios comprobables. | Aceptado |
| [ADR-002 · Nombres de props y variantes](docs/adr/002-api.md) | Cómo se nombran los props y las variantes según `docs/prop-map.md`, qué atributos de HTML no se renombran y quién decide un nombre nuevo. Además, suma el grupo de tokens `icon-size`, para que el tamaño de los iconos salga de un token. | Aceptado |
| [ADR-003 · Los principios valen para todos los componentes](docs/adr/003-componentes.md) | Que el alcance y los principios del ADR-001 sirven para todos los componentes, los de hoy y los que vengan. La lista de componentes vive en `docs/componentes.md`, y un componente nuevo no necesita un ADR si cumple los principios. | Aceptado |
