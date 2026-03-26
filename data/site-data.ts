export type Nivel = "Bajo" | "Medio" | "Alto";

export type Sector = {
  id: string;
  nombre: string;
  descripcion: string;
  problema: string;
  ideaApp: string;
  monetizacion: string;
};

export type Niche = {
  id: string;
  categoria: string;
  nombre: string;
  problema: string;
  usuarioObjetivo: string;
  monetizacion: string;
  complejidad: Nivel;
  potencial: Nivel;
};

export const navSections = [
  { id: "hero", label: "Inicio" },
  { id: "guia", label: "Guia" },
  { id: "mercado", label: "Mercado" },
  { id: "nichos", label: "Nichos" },
  { id: "final", label: "Final" },
];

export const heroKeywords = ["Innovacion", "Equipo", "App", "Emprendimiento", "Impacto"];

export const ideaVsProduct = [
  {
    titulo: "Solo idea",
    descripcion: "Tienes una ocurrencia interesante, pero aun no validaste si alguien realmente la necesita.",
  },
  {
    titulo: "Prototipo",
    descripcion: "Muestras pantallas o flujo para probar interes y recoger feedback rapido.",
  },
  {
    titulo: "App con potencial real",
    descripcion: "Resuelve un problema claro, tiene usuarios definidos y una forma de monetizarse.",
  },
];

export const hackathonTimeline = [
  "Observar el entorno",
  "Detectar un problema real",
  "Investigar datos y usuarios",
  "Idear una solucion clara",
  "Disenar experiencia y MVP",
  "Validar con usuarios reales",
  "Preparar pitch y demo",
];

export const doList = [
  "Hablar con personas reales antes de programar",
  "Definir un usuario objetivo concreto",
  "Construir un MVP pequeno pero util",
  "Repartir roles del equipo con claridad",
  "Medir impacto y aprender rapido",
];

export const avoidList = [
  "Crear una app sin problema real",
  "Hacer funciones solo porque son cool",
  "Copiar una idea sin diferenciarse",
  "Olvidar validar si alguien pagaria",
  "Presentar sin historia ni datos",
];

export const entrepreneurConcepts = [
  {
    titulo: "Propuesta de valor",
    explicacion: "La promesa concreta de tu app: que mejora en la vida del usuario y por que te elegira.",
    ejemplo: "App que reduce en 40% el tiempo para organizar tareas escolares.",
  },
  {
    titulo: "Escalabilidad",
    explicacion: "Capacidad de crecer a mas usuarios sin que los costos suban al mismo ritmo.",
    ejemplo: "Una misma plataforma usada por 5 colegios hoy y 200 colegios manana.",
  },
  {
    titulo: "Monetizacion",
    explicacion: "Como transformas valor en ingresos sostenibles.",
    ejemplo: "Freemium para estudiantes y plan premium para academias.",
  },
  {
    titulo: "Necesidad real",
    explicacion: "Dolor o friccion frecuente que la gente quiere resolver ya.",
    ejemplo: "Estudiantes que se atrasan por no tener un plan de estudio claro.",
  },
];

export const sectors: Sector[] = [
  {
    id: "educacion",
    nombre: "Educacion",
    descripcion: "Apps para aprender mejor, ensenar mas rapido y reducir abandono escolar.",
    problema: "Estudiantes pierden motivacion por clases poco personalizadas.",
    ideaApp: "Tutor IA que adapta ejercicios segun ritmo de cada alumno.",
    monetizacion: "Suscripcion B2C + licencias para colegios.",
  },
  {
    id: "salud",
    nombre: "Salud",
    descripcion: "Soluciones para seguimiento de habitos, teleorientacion y prevencion.",
    problema: "Pacientes olvidan controles y medicamentos.",
    ideaApp: "Recordatorios inteligentes con reportes para familiares y medicos.",
    monetizacion: "Planes premium y alianzas con clinicas.",
  },
  {
    id: "finanzas",
    nombre: "Finanzas",
    descripcion: "Apps para ahorrar, invertir, gestionar gastos y educacion financiera.",
    problema: "Jovenes no controlan gastos hormiga.",
    ideaApp: "Coach financiero gamificado para estudiantes.",
    monetizacion: "Freemium + afiliados de productos financieros.",
  },
  {
    id: "comercio",
    nombre: "Comercio",
    descripcion: "Herramientas para vender mejor, fidelizar clientes y automatizar stock.",
    problema: "Emprendedores pierden ventas por mala gestion de inventario.",
    ideaApp: "Panel simple de stock y ventas con alertas por WhatsApp.",
    monetizacion: "Suscripcion mensual por negocio.",
  },
  {
    id: "logistica",
    nombre: "Logistica",
    descripcion: "Optimiza rutas, entregas y coordinacion de flotas.",
    problema: "Retrasos por rutas ineficientes.",
    ideaApp: "Ruteo dinamico para repartidores de barrios.",
    monetizacion: "Pago por conductor activo.",
  },
  {
    id: "turismo",
    nombre: "Turismo",
    descripcion: "Experiencias locales, reservas y guias inteligentes.",
    problema: "Turistas no encuentran actividades autenticas seguras.",
    ideaApp: "Marketplace de experiencias guiadas por locales verificados.",
    monetizacion: "Comision por reserva.",
  },
  {
    id: "agricultura",
    nombre: "Agricultura",
    descripcion: "Apps para mejorar rendimiento, clima y venta directa.",
    problema: "Productores no anticipan riesgos climaticos.",
    ideaApp: "Alertas agroclimaticas y recomendaciones de riego.",
    monetizacion: "Suscripcion cooperativa.",
  },
  {
    id: "belleza",
    nombre: "Belleza",
    descripcion: "Reserva de turnos, comparacion de servicios y fidelizacion.",
    problema: "Salones tienen cancelaciones de ultimo minuto.",
    ideaApp: "Agenda con penalizacion inteligente y lista de espera automatica.",
    monetizacion: "Plan para salones + comision por reserva.",
  },
  {
    id: "fitness",
    nombre: "Fitness",
    descripcion: "Entrenamientos personalizados y retos comunitarios.",
    problema: "Personas abandonan rutinas por falta de constancia.",
    ideaApp: "Retos por equipos con recompensas y seguimiento de progreso.",
    monetizacion: "Suscripcion + venta de programas premium.",
  },
  {
    id: "bienestar",
    nombre: "Bienestar emocional",
    descripcion: "Salud mental, habitos, comunidad y prevencion de burnout.",
    problema: "Estudiantes no detectan a tiempo estres cronico.",
    ideaApp: "Diario emocional con alertas de riesgo y recursos de ayuda.",
    monetizacion: "Freemium + planes institucionales.",
  },
  {
    id: "medio-ambiente",
    nombre: "Medio ambiente",
    descripcion: "Medicion de huella, reciclaje y consumo responsable.",
    problema: "Comunidades no separan residuos por falta de guia simple.",
    ideaApp: "Escaner de residuos para saber como reciclarlos.",
    monetizacion: "Patrocinios + B2G para municipios.",
  },
  {
    id: "seguridad",
    nombre: "Seguridad",
    descripcion: "Prevencion, alertas y protocolos de emergencia.",
    problema: "Barrios no coordinan respuestas ante incidentes.",
    ideaApp: "Boton de alerta comunitaria con evidencia geolocalizada.",
    monetizacion: "Suscripcion vecinal.",
  },
  {
    id: "productividad",
    nombre: "Productividad",
    descripcion: "Gestor de tiempo, foco y colaboracion entre equipos.",
    problema: "Equipos escolares no coordinan tareas ni fechas.",
    ideaApp: "Planner colaborativo por cursos con tableros visuales.",
    monetizacion: "Freemium + premium para academias.",
  },
  {
    id: "legal",
    nombre: "Legal",
    descripcion: "Asistencia legal inicial y documentos guiados.",
    problema: "Emprendedores no saben que contrato usar.",
    ideaApp: "Generador de contratos basicos para freelancers.",
    monetizacion: "Pago por documento + plan anual.",
  },
  {
    id: "rrhh",
    nombre: "Recursos humanos",
    descripcion: "Reclutamiento, evaluacion y cultura laboral.",
    problema: "Pymes tardan mucho en filtrar candidatos.",
    ideaApp: "Pre-filtro automatizado por habilidades clave.",
    monetizacion: "SaaS por vacante activa.",
  },
  {
    id: "restaurantes",
    nombre: "Restaurantes",
    descripcion: "Pedidos, reservas y analitica de menu.",
    problema: "Restaurantes no conocen platos mas rentables.",
    ideaApp: "Dashboard de margen por plato y horario.",
    monetizacion: "Suscripcion + integraciones POS.",
  },
  {
    id: "eventos",
    nombre: "Eventos",
    descripcion: "Gestion de entradas, comunidad y engagement.",
    problema: "Eventos estudiantiles tienen baja asistencia.",
    ideaApp: "App de eventos con matchmaking por intereses.",
    monetizacion: "Comision por ticket.",
  },
  {
    id: "construccion",
    nombre: "Construccion",
    descripcion: "Seguimiento de obra, costos y seguridad.",
    problema: "Obras exceden presupuesto por falta de control diario.",
    ideaApp: "Bitacora movil con alertas de desvio de costos.",
    monetizacion: "Suscripcion por proyecto.",
  },
  {
    id: "bienes-raices",
    nombre: "Bienes raices",
    descripcion: "Visitas virtuales, scoring de propiedades y gestion.",
    problema: "Compradores tardan en comparar propiedades.",
    ideaApp: "Comparador inteligente de inmuebles por perfil.",
    monetizacion: "Leads para inmobiliarias.",
  },
  {
    id: "transporte",
    nombre: "Transporte",
    descripcion: "Movilidad urbana mas eficiente y segura.",
    problema: "Usuarios no saben cual ruta urbana conviene por tiempo real.",
    ideaApp: "Combinador de rutas multimodal con costo-tiempo.",
    monetizacion: "Publicidad geolocalizada + premium sin anuncios.",
  },
  {
    id: "mascotas",
    nombre: "Mascotas",
    descripcion: "Cuidados, salud preventiva y comunidad pet friendly.",
    problema: "Dueños olvidan vacunas y controles de mascotas.",
    ideaApp: "Historial veterinario digital con recordatorios.",
    monetizacion: "Suscripcion + marketplace pet.",
  },
  {
    id: "gaming",
    nombre: "Gaming",
    descripcion: "Comunidad, entrenamiento y competicion saludable.",
    problema: "Gamers amateurs no tienen ruta clara de mejora.",
    ideaApp: "Coach de rendimiento gamer con analitica de partidas.",
    monetizacion: "Membresia + coaching premium.",
  },
  {
    id: "contenido-digital",
    nombre: "Contenido digital",
    descripcion: "Herramientas para creadores de video, podcast y streams.",
    problema: "Creadores pierden tiempo en planificar contenido.",
    ideaApp: "Calendario de contenido con ideas sugeridas por IA.",
    monetizacion: "Suscripcion creador + plantillas premium.",
  },
  {
    id: "creator-economy",
    nombre: "Economia creator",
    descripcion: "Gestion de audiencias, ingresos y colaboraciones.",
    problema: "Creadores pequenos no negocian bien patrocinios.",
    ideaApp: "Calculadora de tarifas y contratos para creators.",
    monetizacion: "Plan pro + comision en acuerdos.",
  },
  {
    id: "impacto-social",
    nombre: "Comunidad / impacto social",
    descripcion: "Apps que conectan voluntariado y necesidades urgentes.",
    problema: "ONGs no coordinan voluntarios por disponibilidad real.",
    ideaApp: "Match inteligente entre causas y voluntarios.",
    monetizacion: "Donaciones + planes para organizaciones.",
  },
  {
    id: "sectores-emergentes",
    nombre: "Otros sectores emergentes",
    descripcion: "Espacios nuevos donde tecnologia aun tiene mucho por resolver.",
    problema: "Nuevas industrias no tienen herramientas verticales especializadas.",
    ideaApp: "Micro SaaS para gestionar operaciones de nichos emergentes.",
    monetizacion: "SaaS de alta especializacion.",
  },
];

const complexityCycle: Nivel[] = ["Bajo", "Medio", "Alto"];
const potentialCycle: Nivel[] = ["Medio", "Alto", "Alto"];

const nichePatterns = [
  {
    sufijo: "asistente de tareas criticas",
    problema: "personas olvidan momentos clave del proceso",
    usuario: "equipos pequenos con poco tiempo",
    monetizacion: "Suscripcion mensual + funciones premium",
  },
  {
    sufijo: "panel de alertas inteligentes",
    problema: "no hay visibilidad temprana de riesgos",
    usuario: "emprendedores y coordinadores operativos",
    monetizacion: "SaaS por usuario activo",
  },
  {
    sufijo: "marketplace hiperlocal",
    problema: "la oferta y demanda local no se conectan bien",
    usuario: "comunidades urbanas y negocios de barrio",
    monetizacion: "Comision por transaccion",
  },
  {
    sufijo: "coach gamificado",
    problema: "falta constancia para cumplir objetivos",
    usuario: "adolescentes y jovenes adultos",
    monetizacion: "Freemium + membresia",
  },
  {
    sufijo: "sistema de trazabilidad simple",
    problema: "no se registran datos utiles para mejorar decisiones",
    usuario: "microempresas y cooperativas",
    monetizacion: "Licencia B2B anual",
  },
];

export const niches: Niche[] = sectors.flatMap((sector, sectorIndex) =>
  nichePatterns.map((pattern, patternIndex) => {
    const idx = sectorIndex * nichePatterns.length + patternIndex;
    return {
      id: `${sector.id}-${patternIndex + 1}`,
      categoria: sector.nombre,
      nombre: `${sector.nombre} - ${pattern.sufijo}`,
      problema: `En ${sector.nombre.toLowerCase()} ${pattern.problema}.`,
      usuarioObjetivo: `${pattern.usuario} que participan en ${sector.nombre.toLowerCase()}.`,
      monetizacion: pattern.monetizacion,
      complejidad: complexityCycle[idx % complexityCycle.length],
      potencial: potentialCycle[idx % potentialCycle.length],
    };
  }),
);

export const marketResearchSteps = [
  "Detectar problema real",
  "Identificar quien sufre ese problema",
  "Investigar soluciones existentes",
  "Analizar competencia",
  "Definir que hace distinta tu app",
  "Validar si pagarian o la usarian",
  "Elegir modelo de monetizacion",
  "Estimar escalabilidad",
];

export const monetizationModels = [
  { nombre: "Suscripcion", ejemplo: "App de productividad con plan mensual para funciones avanzadas." },
  { nombre: "Pago unico", ejemplo: "Herramienta de estudio premium que se compra una sola vez." },
  { nombre: "Freemium", ejemplo: "Version gratuita con limites + plan Pro sin limites." },
  { nombre: "Comision por transaccion", ejemplo: "Marketplace cobra porcentaje por cada venta." },
  { nombre: "Membresia", ejemplo: "Comunidad de creadores con acceso a mentorias exclusivas." },
  { nombre: "Marketplace", ejemplo: "Conectar oferta y demanda y monetizar por intermediar." },
  { nombre: "Publicidad", ejemplo: "App gratuita con anuncios segmentados no invasivos." },
  { nombre: "Afiliados", ejemplo: "Recomendar herramientas y ganar comision por referidos." },
  { nombre: "SaaS", ejemplo: "Software para negocios con facturacion mensual por usuario." },
  { nombre: "Licenciamiento B2B", ejemplo: "Empresa paga para usar tu plataforma internamente." },
  { nombre: "Venta de plantillas", ejemplo: "Recursos descargables para ahorrar tiempo a usuarios." },
  { nombre: "Servicios premium", ejemplo: "Soporte VIP, configuracion y consultoria." },
  { nombre: "Upsells", ejemplo: "Paquetes avanzados luego de una compra inicial." },
  { nombre: "Patrocinios", ejemplo: "Marcas financian secciones o eventos dentro de la app." },
  { nombre: "White-label", ejemplo: "Otra empresa usa tu app con su marca." },
];

export const appCreationSteps = [
  "Detectar problema",
  "Definir usuario",
  "Validar idea",
  "Definir funciones minimas",
  "Hacer wireframe",
  "Elegir tecnologia",
  "Disenar interfaz",
  "Desarrollar MVP",
  "Probar con usuarios",
  "Mejorar",
  "Lanzar",
  "Medir",
  "Iterar",
];

export const technologies = [
  {
    nombre: "Next.js",
    paraQue: "Crear apps web rapidas con SEO, rutas y renderizado moderno.",
    cuando: "Cuando quieras una web app profesional y escalable.",
    dificultad: "Media",
    proyecto: "Plataformas educativas, dashboards, productos SaaS.",
  },
  {
    nombre: "React",
    paraQue: "Construir interfaces interactivas por componentes.",
    cuando: "Base para web app dinamica y reutilizable.",
    dificultad: "Media",
    proyecto: "Frontends modulares y mantenibles.",
  },
  {
    nombre: "Expo / React Native",
    paraQue: "Crear apps moviles iOS/Android con JavaScript/TypeScript.",
    cuando: "Si tu idea requiere movilidad y notificaciones.",
    dificultad: "Media",
    proyecto: "Apps moviles para estudiantes y servicios de campo.",
  },
  {
    nombre: "Flutter",
    paraQue: "Construir apps moviles multiplataforma con excelente rendimiento.",
    cuando: "Si buscas UI muy personalizada en movil.",
    dificultad: "Media-Alta",
    proyecto: "Apps de consumo con experiencia visual avanzada.",
  },
  {
    nombre: "Supabase",
    paraQue: "Backend con base de datos, auth y storage rapido de integrar.",
    cuando: "Cuando necesites escalar sin montar backend complejo al inicio.",
    dificultad: "Baja-Media",
    proyecto: "MVP con usuarios reales y datos persistentes.",
  },
  {
    nombre: "Firebase",
    paraQue: "Servicios backend rapidos para auth, base y hosting.",
    cuando: "Cuando quieras prototipar y validar muy rapido.",
    dificultad: "Baja-Media",
    proyecto: "Apps con tiempo de salida corto.",
  },
  {
    nombre: "PostgreSQL",
    paraQue: "Base de datos relacional robusta y confiable.",
    cuando: "Cuando tengas datos estructurados y relaciones complejas.",
    dificultad: "Media",
    proyecto: "Productos que necesitan consistencia y reportes.",
  },
  {
    nombre: "APIs",
    paraQue: "Conectar tu app con servicios externos o propios.",
    cuando: "Para integrar pagos, mapas, IA, mensajeria, etc.",
    dificultad: "Media",
    proyecto: "Apps con integraciones ricas.",
  },
  {
    nombre: "IA como apoyo",
    paraQue: "Automatizar tareas, recomendaciones y asistentes.",
    cuando: "Cuando la personalizacion mejore el valor al usuario.",
    dificultad: "Media",
    proyecto: "Edtech, productividad y soporte inteligente.",
  },
  {
    nombre: "Figma",
    paraQue: "Disenar wireframes y UI antes de programar.",
    cuando: "Siempre en fase de diseno y validacion visual.",
    dificultad: "Baja",
    proyecto: "Prototipos y handoff de interfaces.",
  },
  {
    nombre: "GitHub",
    paraQue: "Control de versiones, colaboracion y CI/CD.",
    cuando: "Desde el dia 1 para trabajo en equipo.",
    dificultad: "Baja-Media",
    proyecto: "Cualquier app seria con historial de cambios.",
  },
  {
    nombre: "Vercel",
    paraQue: "Deploy ultra rapido para apps web Next.js.",
    cuando: "Cuando quieras publicar demo y recoger feedback pronto.",
    dificultad: "Baja",
    proyecto: "Landing, MVP y SaaS web.",
  },
  {
    nombre: "Tailwind CSS",
    paraQue: "Crear UI moderna de forma veloz y consistente.",
    cuando: "Si quieres iterar diseno sin pelear con CSS largo.",
    dificultad: "Baja-Media",
    proyecto: "Interfaces modernas responsive.",
  },
  {
    nombre: "TypeScript",
    paraQue: "Reducir errores con tipado y mejorar mantenibilidad.",
    cuando: "Cuando proyecto crecera con mas personas.",
    dificultad: "Media",
    proyecto: "Productos escalables de largo plazo.",
  },
];

export const beginnerStack = [
  "Next.js + TypeScript + Tailwind",
  "Supabase para auth y base de datos",
  "Vercel para deploy",
  "Figma para prototipos",
];

export const scalableStack = [
  "Next.js + TypeScript + React Query",
  "PostgreSQL + Supabase",
  "API modular y analitica",
  "CI/CD con GitHub + Vercel",
];

export const routes = [
  {
    perfil: "Quiero prototipo rapido",
    recomendacion: "Figma + Next.js + datos mock + deploy en Vercel en menos de una semana.",
  },
  {
    perfil: "Quiero app movil",
    recomendacion: "Expo + Supabase + notificaciones push + pruebas en Android/iOS.",
  },
  {
    perfil: "Quiero web app",
    recomendacion: "Next.js App Router + Tailwind + auth + dashboard de metricas.",
  },
  {
    perfil: "Quiero startup escalable",
    recomendacion: "Next.js + TypeScript + PostgreSQL + arquitectura modular + analitica.",
  },
  {
    perfil: "Quiero dificultad baja",
    recomendacion: "No-code para validacion inicial + Figma + MVP pequeno con Firebase.",
  },
];

export const caseStudies = [
  {
    nombre: "AulaFlow",
    problema: "Equipos escolares no coordinan entregas de proyectos.",
    publico: "Estudiantes y docentes de secundaria.",
    propuesta: "Planner colaborativo con alertas por rol.",
    monetiza: "Freemium + plan institucional.",
    stack: "Next.js + Supabase + Tailwind",
    escala: "Expansion a colegios y academias de LATAM.",
  },
  {
    nombre: "MedTrack Teens",
    problema: "Jovenes con tratamientos olvidan dosis y controles.",
    publico: "Adolescentes y tutores.",
    propuesta: "Recordatorio inteligente y panel familiar.",
    monetiza: "Suscripcion premium + convenios de salud.",
    stack: "Expo + Firebase",
    escala: "Integracion con clinicas y wearables.",
  },
  {
    nombre: "EcoRuta Barrio",
    problema: "Mala separacion de residuos en barrios.",
    publico: "Hogares y municipios.",
    propuesta: "Guia visual para reciclar + puntos verdes.",
    monetiza: "Patrocinios + licencias municipales.",
    stack: "Next.js + mapas API",
    escala: "Modelo replicable por ciudad.",
  },
  {
    nombre: "FitCrew",
    problema: "Abandono de rutinas por falta de motivacion.",
    publico: "Jovenes 15-24.",
    propuesta: "Retos fitness por equipos con ranking.",
    monetiza: "Membresia + upsells de planes premium.",
    stack: "React Native + Supabase",
    escala: "Comunidad internacional con eventos.",
  },
  {
    nombre: "TourLink Local",
    problema: "Turistas no encuentran actividades seguras y autenticas.",
    publico: "Viajeros y guias locales.",
    propuesta: "Marketplace de experiencias verificadas.",
    monetiza: "Comision por reserva.",
    stack: "Next.js + Stripe + PostgreSQL",
    escala: "Expansion por ciudades turisticas.",
  },
  {
    nombre: "AgroPulse",
    problema: "Pequenos productores reaccionan tarde al clima.",
    publico: "Cooperativas agricolas.",
    propuesta: "Alertas agronomicas con recomendaciones.",
    monetiza: "Suscripcion por cooperativa.",
    stack: "React + APIs clima + Supabase",
    escala: "B2B rural regional.",
  },
  {
    nombre: "CreatorBudget",
    problema: "Creadores no controlan ingresos y gastos.",
    publico: "Microcreadores de contenido.",
    propuesta: "Dashboard financiero simple para creadores.",
    monetiza: "Freemium + afiliados.",
    stack: "Next.js + Recharts",
    escala: "Integracion con plataformas sociales.",
  },
  {
    nombre: "SafeCampus",
    problema: "Respuesta lenta ante incidentes en campus.",
    publico: "Estudiantes y directivos.",
    propuesta: "Boton de emergencia y protocolos guiados.",
    monetiza: "Licencia educativa anual.",
    stack: "React Native + Supabase",
    escala: "Implementacion por instituciones.",
  },
  {
    nombre: "MenuMind",
    problema: "Locales no saben que productos son rentables.",
    publico: "Restaurantes pequenos.",
    propuesta: "Analitica de margen por plato y horario.",
    monetiza: "SaaS mensual.",
    stack: "Next.js + PostgreSQL + Recharts",
    escala: "Integracion con POS y franquicias.",
  },
  {
    nombre: "SkillSprint",
    problema: "Jovenes no siguen rutas de aprendizaje tecnico.",
    publico: "Freshmen de IT.",
    propuesta: "Rutas gamificadas con mentor virtual.",
    monetiza: "Suscripcion + patrocinio academico.",
    stack: "Next.js + IA API",
    escala: "Plataforma edtech multi-pais.",
  },
  {
    nombre: "PetGuardian",
    problema: "Dueños olvidan vacunas y controles veterinarios.",
    publico: "Familias con mascotas.",
    propuesta: "Calendario de salud pet + historial digital.",
    monetiza: "Suscripcion + marketplace pet.",
    stack: "Expo + Firebase",
    escala: "Red veterinaria integrada.",
  },
  {
    nombre: "BuildSync",
    problema: "Equipos de obra pierden trazabilidad diaria.",
    publico: "Contratistas y arquitectos.",
    propuesta: "Bitacora movil con reportes automáticos.",
    monetiza: "Pago por proyecto activo.",
    stack: "Flutter + Supabase",
    escala: "Escalado B2B en construccion.",
  },
];

export const chartData = [
  { nombre: "Educacion", valor: 94 },
  { nombre: "Salud", valor: 92 },
  { nombre: "Finanzas", valor: 89 },
  { nombre: "Productividad", valor: 90 },
  { nombre: "Creator", valor: 86 },
  { nombre: "Impacto", valor: 88 },
];
