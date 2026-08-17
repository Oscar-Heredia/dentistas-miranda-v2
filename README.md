# Dentistas Miranda — versión 2

Reescritura completa del sitio del consultorio. Dirección visual nueva
(clínica luminosa) y estructura orientada a conseguir citas, conservando los
datos verificados y las imágenes de la versión anterior.

El proyecto original queda intacto en `../drs-miranda-dentistas`.

## Stack

Astro 7 con TypeScript y CSS nativo. Sin framework de UI, sin dependencias de
diseño. Tipografía Onest Variable autohospedada.

La home pesa **12.6 kB de HTML** y envía **2.5 kB de JavaScript** (solo el
prefetch de Astro). Es lo que necesita una clínica local: la mayoría de sus
visitas llegan desde un móvil con datos móviles.

## Arrancar

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # astro check + build -> dist/
npm run preview
```

Astro 7 demoniza el servidor de desarrollo. Se para con `npx astro dev stop`,
no con `Ctrl+C` ni matando el puerto.

## Contenido

Todo vive en `src/data/site.ts`. La regla heredada de `PRODUCT.md` sigue
vigente y es la que gobierna este sitio:

> No se inventan credenciales, testimonios, resultados, precios ni servicios.

## PENDIENTE — lo que falta y por qué importa

### 1. Horarios

`hours.confirmed` está en `false`. Mientras siga así:

- la tabla de horarios muestra guiones y un aviso honesto,
- el `schema.org` **omite `openingHours` a propósito**.

Un horario incorrecto en búsqueda local manda gente a una puerta cerrada, que
es peor que no publicarlo. Cuando el consultorio los confirme, rellena
`hours.schedule` y pon `confirmed: true`; el sitio y el schema se actualizan
solos.

### 2. Preguntas frecuentes

Cinco de las seis preguntas tienen `answer: null` y **no se renderizan**.
Tampoco entran en el `FAQPage` de schema.org. Son justo las que decide un
paciente antes de llamar:

- ¿Atienden a niños?
- ¿Qué formas de pago aceptan?
- ¿Hay estacionamiento?
- ¿Trabajan con algún seguro dental?
- ¿La primera valoración tiene costo?

En cuanto el consultorio las responda, se rellenan y aparecen solas.

### 3. Vigencia de los datos de 2020

Servicios y trayectoria proceden de una nota de 2020. El pie lo advierte.
Debe confirmarse antes de una publicación comercial.

### 4. Aviso de privacidad

`src/pages/privacidad.astro` es una base, no un documento legal terminado.
Debe revisarlo alguien con asesoría legal.

### 5. Licencia de las fotografías

`PRODUCT.md` de la versión anterior dice que **no está confirmada**. Se
reutilizan las mismas imágenes, siempre etiquetadas como ilustrativas.

`dentista-atencion.jpg` ya no se usa: muestra a una dentista de aspecto
europeo en un consultorio dirigido por la Dra. Beatriz Miranda en Colima, y se
lee como foto de stock justo donde hace falta credibilidad. El archivo sigue en
`public/images/` por si quieres recuperarlo.

## Verificado

- `astro check`: 0 errores, 0 avisos.
- Sin errores de consola.
- Sin desbordamiento horizontal a 360, 390, 768 y 1440 px.
- Contraste AA en todo el texto secundario (5.60 – 6.86).
- Ningún objetivo táctil por debajo de 44 px, salvo los enlaces de teléfono
  del pie, que van dentro de una frase y caen en la exención de enlace en
  línea de WCAG.
- La barra fija de contacto aparece solo por debajo de 760 px.

## Qué cambió respecto a la versión anterior

| | Antes | Ahora |
|---|---|---|
| Tema | Azul tinta oscuro | Blanco cálido con acento turquesa |
| Acento | Verde clínico `#08766f` | Turquesa `#0e7f8c`, tomado del sillón de la foto real |
| Estructura | Informativa | De conversión: contacto y ubicación en la primera pantalla |
| Contacto en móvil | Solo en el hero y el cierre | Barra fija siempre visible |
| Horarios | "Confirma al agendar" | Tabla explícita con hueco marcado y schema que lo respeta |
| Primera visita | No existía | Cuatro pasos, para quitar fricción |
| FAQ | No existía | Estructura lista; solo publica lo confirmado |
