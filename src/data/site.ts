/**
 * Fuente única de contenido.
 *
 * REGLA HEREDADA Y VIGENTE: no se inventan credenciales, testimonios,
 * resultados, precios ni servicios. Lo que no está confirmado se marca con
 * `PENDIENTE` y no se publica hasta que el consultorio lo confirme.
 */

const appointmentMessage = encodeURIComponent(
  "Hola, quisiera agendar una cita en Dentistas Miranda.",
);

export const business = {
  name: "Dentistas Miranda",
  legacyName: "Drs. Miranda Dentistas",
  city: "Colima, Colima",
  phone: {
    display: "312 314 8414",
    href: "tel:+523123148414",
  },
  whatsapp: {
    display: "312 145 8215",
    href: `https://wa.me/523121458215?text=${appointmentMessage}`,
  },
  address: {
    street: "Quetzales 1725",
    neighborhood: "Col. Esmeralda",
    postalCode: "28017",
    locality: "Colima",
    region: "Colima",
    country: "MX",
    display: "Quetzales 1725, Col. Esmeralda, 28017 Colima, Col.",
  },
  maps:
    "https://www.google.com/maps/search/?api=1&query=Unidad%20M%C3%A9dica%20Quetzales&query_place_id=ChIJg02XK9taJYQR6lmcDs3VkjI",
  facebook: "https://www.facebook.com/dentistasmiranda/",
  sourceArticle:
    "https://colima.decisiondeempresario.com/drs-miranda-dentistas-2/",
  responsibleParty: "Dentistas Miranda",
} as const;

/**
 * PENDIENTE — el consultorio debe confirmar los horarios.
 *
 * Es el dato que más citas pierde en un negocio local. Mientras `confirmed`
 * sea false el sitio muestra un aviso honesto en vez de un horario inventado,
 * y el schema.org omite `openingHours` (un horario falso en búsqueda local
 * hace más daño que su ausencia).
 */
export const hours = {
  confirmed: false,
  fallback: "Escríbenos por WhatsApp y te confirmamos disponibilidad el mismo día.",
  schedule: [
    { days: "Lunes a viernes", time: "PENDIENTE" },
    { days: "Sábado", time: "PENDIENTE" },
    { days: "Domingo", time: "PENDIENTE" },
  ],
} as const;

export const services = [
  {
    title: "Ortodoncia",
    description:
      "Brackets y alineadores invisibles para acompañar la alineación dental y la mordida.",
  },
  {
    title: "Odontología general",
    description:
      "Limpieza, resinas, extracciones y atención preventiva para conservar tu salud bucal.",
  },
  {
    title: "Rehabilitación oral",
    description:
      "Endodoncia, puentes fijos y coronas de zirconia para recuperar función y estabilidad.",
  },
  {
    title: "Estética dental",
    description:
      "Blanqueamiento y alternativas conservadoras indicadas después de una valoración.",
  },
] as const;

export const atmSymptoms = [
  "Chasquidos o dolor al abrir la boca",
  "Tensión frecuente en cara o cuello",
  "Cansancio al masticar",
  "Desgaste o apretamiento dental",
  "Dolores de cabeza recurrentes",
  "Dificultad para abrir o cerrar la boca",
] as const;

/**
 * Describe el procedimiento de una primera consulta en términos generales.
 * No promete diagnósticos, tiempos ni resultados.
 */
export const firstVisit = [
  {
    step: "Nos cuentas qué te trae",
    detail:
      "Escuchamos el motivo de tu visita y tus antecedentes antes de revisar nada.",
  },
  {
    step: "Revisión y estudios si hacen falta",
    detail:
      "Exploramos la boca y, cuando el caso lo requiere, se solicitan estudios de imagen.",
  },
  {
    step: "Te explicamos las opciones",
    detail:
      "Se plantean las alternativas de tratamiento con sus implicaciones, en lenguaje claro.",
  },
  {
    step: "Decides tú",
    detail:
      "Sales de la consulta sabiendo qué sigue. Ningún tratamiento comienza sin tu acuerdo.",
  },
] as const;

/**
 * PENDIENTE — solo el consultorio puede responder estas preguntas.
 *
 * Las que llevan `answer: null` no se renderizan. Están aquí porque son las
 * que de verdad decide un paciente antes de llamar; en cuanto el consultorio
 * las confirme, se rellenan y aparecen solas.
 */
export const faq = [
  {
    question: "¿Necesito cita previa?",
    answer:
      "Sí, conviene agendar. Escríbenos por WhatsApp y buscamos el horario que te acomode.",
  },
  {
    question: "¿Atienden a niños?",
    answer: null,
  },
  {
    question: "¿Qué formas de pago aceptan?",
    answer: null,
  },
  {
    question: "¿Hay estacionamiento?",
    answer: null,
  },
  {
    question: "¿Trabajan con algún seguro dental?",
    answer: null,
  },
  {
    question: "¿La primera valoración tiene costo?",
    answer: null,
  },
] as const;
