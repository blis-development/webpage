import { BarChart3, Database, Brain, Zap, Building, Landmark, Sparkles, HardHat, LayoutDashboard, type LucideIcon } from "lucide-react"

export interface ProjectDetail {
    id: string
    client: string
    clientFull: string
    brand: "uber" | "paypal" | "fonatur" | "ping" | "anpasa" | "consubanco" | "gayatri" | "gaya" | "constructora"
    title: string
    category: string
    year: string
    industry: string
    icon: LucideIcon
    color: string
    gradient: string

    // Card view
    excerpt: string
    headline: string
    headlineSub: string

    // Detail view
    challenge: string
    approach: string[]
    solution: string
    outcome: string

    // Metadata
    tags: string[]
    metrics: { label: string; value: string }[]
    technologies: string[]
    duration: string
    teamSize: string
}

export const projects: ProjectDetail[] = [
    {
        id: "uber-segmentacion",
        client: "UBER",
        clientFull: "Uber",
        brand: "uber",
        title: "Segmentación inteligente de clientes y repartidores",
        category: "Machine Learning",
        year: "2024",
        industry: "Movilidad",
        icon: Brain,
        color: "#FF9980",
        gradient: "from-bliss-coral/20 to-bliss-coral/5",

        excerpt: "Modelos no supervisados de IA para personalizar campañas y reducir costos de adquisición en una base masiva de usuarios y repartidores.",
        headline: "+25%",
        headlineSub: "en efectividad de campañas",

        challenge: "Uber necesitaba personalizar sus campañas para una base masiva de clientes y repartidores con comportamientos y necesidades muy distintas. Las campañas genéricas generaban altos costos de adquisición y baja conversión. Hacía falta entender patrones latentes en el comportamiento de los usuarios para diseñar mensajes relevantes.",

        approach: [
            "Análisis exploratorio sobre millones de registros de comportamiento",
            "Selección de features relevantes: frecuencia, ticket promedio, categorías, horarios",
            "Entrenamiento de modelos no supervisados (clustering) para descubrir segmentos",
            "Validación de segmentos con el equipo de Marketing y Operaciones",
            "Integración con el stack de CRM para activar campañas segmentadas",
        ],

        solution: "Diseñamos y desplegamos modelos no supervisados de Machine Learning que agruparon a los usuarios en segmentos comportamentales accionables. Cada segmento se convirtió en una audiencia específica con su propio mensaje, canal y oferta. El pipeline se automatizó para que los segmentos se actualizaran con nuevos datos.",

        outcome: "Las campañas personalizadas aumentaron su efectividad en un 25%, reduciendo el costo de adquisición por usuario y mejorando la retención. El equipo de Marketing adoptó los segmentos como base para toda su planeación estratégica.",

        tags: ["Machine Learning", "Clustering", "Segmentación", "Marketing Analytics"],
        metrics: [
            { label: "Efectividad en campañas", value: "+25%" },
            { label: "Costo de adquisición", value: "↓ Reducido" },
            { label: "Segmentos accionables", value: "Múltiples" },
        ],
        technologies: ["Python", "scikit-learn", "BigQuery", "GCP", "Airflow"],
        duration: "3 meses",
        teamSize: "Equipo híbrido",
    },
    {
        id: "paypal-lago-datos",
        client: "PAYPAL",
        clientFull: "PayPal",
        brand: "paypal",
        title: "Lago de Datos para tracking de saldos globales",
        category: "Data Engineering",
        year: "2024",
        industry: "Banca & Fintech",
        icon: Database,
        color: "#A3D4FF",
        gradient: "from-bliss-softBlue/20 to-bliss-softBlue/5",

        excerpt: "Arquitectura de lago de datos para rastrear fugas de saldo en cuentas sin dueño, garantizando visibilidad global y cumplimiento regulatorio.",
        headline: "100%",
        headlineSub: "visibilidad global de saldos",

        challenge: "PayPal enfrentaba un reto crítico: fugas de saldo en cuentas sin dueño o sin movimiento que no tenían salida clara hacia cuentas o comercios. Este riesgo tenía implicaciones de cumplimiento regulatorio global. Hacía falta visibilidad total y trazabilidad de cada operación monetaria a escala.",

        approach: [
            "Mapeo completo del flujo de saldos y operaciones monetarias",
            "Diseño de un Lago de Datos centralizado para consolidar información dispersa",
            "Desarrollo de procesos de tracking en tiempo real para detectar anomalías",
            "Implementación de reglas de negocio para clasificar riesgos de cumplimiento",
            "Dashboards ejecutivos para el equipo de compliance y finanzas",
        ],

        solution: "Construimos un Lago de Datos a escala global que consolida todas las operaciones monetarias, permitiendo trackear el saldo sin salida en cada punto del flujo. Los procesos de tracking identifican patrones de fuga en tiempo real y alertan al equipo de compliance antes de que escalen.",

        outcome: "Visibilidad completa sobre las operaciones monetarias a nivel global. PayPal evitó caer en fallas de regulación que hubieran tenido impacto significativo en el negocio. El sistema se convirtió en un activo crítico para auditorías y reportes regulatorios.",

        tags: ["Data Lake", "Compliance", "Real-time", "Fintech"],
        metrics: [
            { label: "Visibilidad de operaciones", value: "100%" },
            { label: "Riesgo regulatorio", value: "Mitigado" },
            { label: "Trazabilidad", value: "End-to-end" },
        ],
        technologies: ["AWS S3", "Glue", "Athena", "Spark", "Python"],
        duration: "6 meses",
        teamSize: "Equipo de 4",
    },
    {
        id: "fonatur-tren-maya",
        client: "FONATUR",
        clientFull: "Fonatur",
        brand: "fonatur",
        title: "Dashboard analítico para el Tren Maya",
        category: "Analytics & Visualización",
        year: "2023",
        industry: "Gobierno",
        icon: BarChart3,
        color: "#FFE873",
        gradient: "from-bliss-amarillo/20 to-bliss-amarillo/5",

        excerpt: "Análisis masivo de más de 5,000 encuestas relacionadas con el Tren Maya y construcción de un dashboard interactivo para visualizar tendencias clave.",
        headline: "5,000+",
        headlineSub: "encuestas analizadas",

        challenge: "Fonatur necesitaba analizar más de 5,000 encuestas sobre percepción, impacto social, ambiental y económico del proyecto Tren Maya. La información estaba fragmentada, en múltiples formatos, y era difícil extraer tendencias accionables para la toma de decisiones estratégicas.",

        approach: [
            "Limpieza, normalización y consolidación de datos de encuestas",
            "Análisis estadístico y segmentación por región, demografía y temas",
            "Diseño de un dashboard interactivo con filtros dinámicos",
            "Visualizaciones de tendencias temporales y mapas geográficos",
            "Sesiones de entrenamiento para que el equipo opere el dashboard",
        ],

        solution: "Construimos un dashboard interactivo que centraliza los más de 5,000 registros de encuestas, permitiendo filtrar por región, demografía, tema y tiempo. Las visualizaciones hacen inmediatamente evidentes los patrones de opinión pública, preocupaciones clave y oportunidades de comunicación.",

        outcome: "El equipo directivo de Fonatur mejoró drásticamente su capacidad de toma de decisiones estratégicas para la planificación del proyecto Tren Maya. Las visualizaciones se utilizaron en presentaciones ejecutivas y en la definición de políticas de comunicación con comunidades.",

        tags: ["Dashboards", "Analytics", "Gobierno", "Visualización"],
        metrics: [
            { label: "Encuestas analizadas", value: "5,000+" },
            { label: "Tiempo de análisis", value: "↓ Drástico" },
            { label: "Decisiones informadas", value: "Tomadas" },
        ],
        technologies: ["Power BI", "Python", "Pandas", "Azure"],
        duration: "2 meses",
        teamSize: "Equipo de 3",
    },
    {
        id: "ping-transformacion",
        client: "PING",
        clientFull: "Ping Solutions",
        brand: "ping",
        title: "Transformación data-driven end-to-end",
        category: "Transformación Digital",
        year: "2024",
        industry: "Tecnología & SaaS",
        icon: Zap,
        color: "#E1006F",
        gradient: "from-bliss-rosa/20 to-bliss-rosa/5",

        excerpt: "Medición e implementación de la estrategia completa de datos e IA: diagnóstico, capacitaciones y automatizaciones en todas las áreas.",
        headline: "+35%",
        headlineSub: "productividad en 12 procesos",

        challenge: "Ping Solutions quería convertirse en una organización verdaderamente data-driven, pero sus procesos estaban fragmentados, sus equipos tenían distintos niveles de madurez analítica, y la adopción de IA era inconsistente. Hacía falta una transformación integral que tocara estrategia, procesos, tecnología y cultura.",

        approach: [
            "Diagnóstico integral de madurez digital en todas las áreas",
            "Identificación de 12+ procesos con mayor potencial de automatización",
            "Capacitaciones personalizadas a equipos técnicos y líderes",
            "Implementación gradual de automatizaciones con IA",
            "Acompañamiento continuo para asegurar adopción",
        ],

        solution: "Diseñamos y ejecutamos un programa de transformación end-to-end: arrancamos con un diagnóstico profundo, continuamos con capacitaciones especializadas para equipos técnicos y líderes, e implementamos automatizaciones con IA en los 12+ procesos de mayor impacto. El programa incluyó acompañamiento en la adopción y cambio cultural.",

        outcome: "Ping logró un incremento de más del 35% en productividad a lo largo de 12 procesos internos clave. Más importante aún, la organización adoptó una cultura data-driven sostenible, con equipos capaces de identificar y ejecutar nuevas oportunidades de IA por cuenta propia.",

        tags: ["Transformación", "Automatización", "Capacitación", "Cambio Cultural"],
        metrics: [
            { label: "Productividad", value: "+35%" },
            { label: "Procesos automatizados", value: "12+" },
            { label: "Equipos capacitados", value: "Multi-área" },
        ],
        technologies: ["Python", "LLMs", "Azure", "APIs", "Power Automate"],
        duration: "8 meses",
        teamSize: "Equipo completo",
    },
    {
        id: "consubanco-ai-navigator",
        client: "CONSUBANCO",
        clientFull: "Consubanco",
        brand: "consubanco",
        title: "Banca asistida por IA con AI Navigator como Chief Intelligence Officer a la carta",
        category: "Banca & IA",
        year: "2026",
        industry: "Banca & Fintech",
        icon: Landmark,
        color: "#7DB3A0",
        gradient: "from-[#7DB3A0]/20 to-[#7DB3A0]/5",

        excerpt: "Roadmap estratégico de 360 días para convertir a Consubanco en referente de banca client-centric asistida por IA. Diagnóstico, Brain unificado y escalamiento — con human-in-the-loop como principio.",
        headline: "+200",
        headlineSub: "horas ahorradas acumuladas",

        challenge: "Consubanco necesita modernizar su infraestructura de datos y su cultura organizacional sin sacrificar el enfoque humano que caracteriza su modelo. El reto: construir una banca asistida por IA que profundice el entendimiento de cada cliente, automatice tareas repetitivas y libere a los equipos para trabajo de alto juicio — todo manteniendo las decisiones sensibles en manos expertas.",

        approach: [
            "Fase 1 (0–90 días): Diagnóstico integral y cálculo del AIQuotient",
            "Blueprint estratégico con quick wins priorizados y plan de gobierno",
            "Fase 2 (90–180 días): 2 automatizaciones mensuales en producción",
            "Construcción del MVP del Brain — data lakehouse unificado con ETL",
            "Lanzamiento del Comité de IA y capacitación a C-level",
            "Fase 3 (180–360+ días): Brain 1.0 con modelos predictivos de riesgo, churn y segmentación",
            "Motor de personalización client-centric y programa de innovación continua",
            "Transferencia completa al equipo interno — handoff y mentoring",
        ],

        solution: "Desplegamos el servicio AI Navigator — un Chief Intelligence Officer a la carta — con equipo dedicado en retainer mensual. Liderazgo estratégico, arquitectura de datos y capacitación cultural en una sola función, respetando siempre el principio human-in-the-loop. Bliss no reemplaza al equipo interno: lo construye, lo entrena y le transfiere el control al final del roadmap.",

        outcome: "Consubanco avanza hacia una banca asistida por IA client-centric: automatizaciones mensuales que ahorran más de 200 horas acumuladas en procesos manuales, un Brain unificado que centraliza el conocimiento del cliente, y un equipo interno con la capacidad de evolucionar por cuenta propia. La IA como habilitador, no como reemplazo.",

        tags: ["AI Navigator", "Data Lakehouse", "Human-in-the-Loop", "Banca"],
        metrics: [
            { label: "Horas ahorradas acumuladas", value: "+200" },
            { label: "Automatizaciones por mes", value: "2" },
            { label: "Fases del roadmap", value: "3" },
        ],
        technologies: ["Data Lakehouse", "LLMs", "ML Pipelines", "Observabilidad", "Cloud"],
        duration: "12 meses",
        teamSize: "AI Navigator + retainer dedicado",
    },
    {
        id: "anpasa-transformacion",
        client: "ANPASA",
        clientFull: "ANPASA",
        brand: "anpasa",
        title: "Digitalización integral para un líder en andamios con más de 50 años en el mercado",
        category: "Transformación Digital",
        year: "2026",
        industry: "Construcción",
        icon: Building,
        color: "#5BA3C2",
        gradient: "from-[#5BA3C2]/20 to-[#5BA3C2]/5",

        excerpt: "Diagnóstico integral, estrategia digital y adopción de IA para una empresa mexicana consolidada. Del silo operativo a la visibilidad 360° entre ventas, operaciones y dirección.",
        headline: "360°",
        headlineSub: "visibilidad entre áreas",

        challenge: "ANPASA, líder nacional en andamios multidireccionales, pararrayos y colgantes con más de medio siglo en el mercado, enfrenta un reto típico de empresas consolidadas: procesos robustos pero desconectados. Operaciones trabaja en silos con ventas y estrategia, el ERP es anticuado, y el CRM (Zoho) se subutiliza. La consecuencia es poca visibilidad sobre el estado real del negocio y decisiones que no siempre se apoyan en datos.",

        approach: [
            "Diagnóstico integral con entrevistas a dirección, ventas y operaciones",
            "Auditoría del CRM (Zoho) y del ERP para identificar sub-uso y oportunidades",
            "Benchmark digital contra competidores regionales",
            "Consolidación de data histórica para análisis retrospectivo",
            "Rediseño web con cotizador, tracking, formularios y CTAs claros",
            "Integración automática entre web y CRM para seguimiento de leads",
            "Dashboards ejecutivos que rompen los silos entre áreas",
            "Capacitación en datos y LLMs para dirección y equipos operativos",
        ],

        solution: "Diseñamos un programa de transformación en tres frentes paralelos: digitalización de la adquisición (web + CRM integrados), instrumentación del negocio (dashboards, uso pleno de Zoho, plan de modernización del ERP), y cambio cultural hacia decisiones basadas en datos, con capacitación práctica en IA y LLMs para liderazgo. El resultado es una empresa con 50 años de historia operando con herramientas y cultura del siglo XXI.",

        outcome: "ANPASA pasa de operar con visibilidad limitada entre áreas a tener una vista consolidada 360° del negocio. Marketing, ventas y operaciones alineados sobre los mismos datos en tiempo real. Directivos capacitados para integrar IA en sus decisiones diarias. Una base sólida para que los próximos 50 años se construyan sobre datos.",

        tags: ["Transformación Digital", "CRM", "Dashboards", "Capacitación IA"],
        metrics: [
            { label: "Visibilidad entre áreas", value: "360°" },
            { label: "Años de historia", value: "+50" },
            { label: "Frentes de trabajo", value: "3" },
        ],
        technologies: ["Zoho CRM", "Web Stack", "Power BI", "LLMs", "Analytics"],
        duration: "6 meses",
        teamSize: "Equipo integrado",
    },
    {
        id: "gayatri-discovery",
        client: "GAYATRI",
        clientFull: "Gayatri",
        brand: "gayatri",
        title: "Sprint de diagnóstico para una startup AI-native en medios exteriores",
        category: "Discovery & Diagnóstico",
        year: "2026",
        industry: "Tecnología & SaaS",
        icon: Sparkles,
        color: "#C584D9",
        gradient: "from-[#C584D9]/20 to-[#C584D9]/5",

        excerpt: "Cinco semanas de rigor metodológico: protocolo de entrevistas, pitch deck iterativo con evidencia rastreable y un Discovery Brief que aterriza la visión técnica en un roadmap validado.",
        headline: "5",
        headlineSub: "semanas del concepto al roadmap",

        challenge: "Gayatri quiere construir un producto AI-native en el mercado de medios exteriores y vallas publicitarias, pero antes necesita validación rigurosa: qué dolor real resuelven, quiénes son los buyers, cómo operan los terceros que hoy atienden ese mercado, y qué debería ser el MVP. Sin ese diagnóstico, cualquier inversión técnica es apuesta ciega — y las pivotaciones post-lanzamiento cuestan meses y capital que una startup no puede permitirse.",

        approach: [
            "Protocolo estructurado de 4 tipos de entrevista: fundadores, operadores terceros, buyers/CMOs y clientes piloto",
            "Field Kit operacional para el entrevistador con reglas duras, probes de emergencia y checklists pre/post",
            "Pitch deck que itera cada viernes con flags de evidencia explícitos: SABEMOS, HIPÓTESIS, PENDIENTE",
            "Google Forms como plan B para entrevistas asíncronas cuando la agenda en vivo no es posible",
            "Red team interno a mitad del sprint para desafiar conclusiones antes de cristalizarlas",
            "Discovery Brief final de 12 secciones con checklist de calidad y preview ejecutivo",
            "Aterrizaje técnico (semanas 3–5): arquitectura, roadmap y definición del B0",
        ],

        solution: "Construimos un paquete completo de diagnóstico profesional: desde protocolos de entrevista en Word listos para imprimir, hasta Apps Scripts que generan Google Forms automáticamente. Un pitch deck que itera cada viernes con evidencia real, una guía de marca, y un Discovery Brief que sintetiza todo en un entregable presentable al board. Rigor que se siente desde la primera sesión.",

        outcome: "Gayatri pasa de una idea con promesa a un roadmap técnico validado y un pitch deck con evidencia rastreable — todo sin quemar capital en código antes de tiempo. Cinco semanas de rigor que ahorran meses de pivotes dolorosos y presentaciones a inversionistas con respuestas preparadas, no improvisadas.",

        tags: ["Discovery", "User Research", "Pitch Deck", "AdTech"],
        metrics: [
            { label: "Duración del sprint", value: "5 sem" },
            { label: "Protocolos de entrevista", value: "4" },
            { label: "Secciones del brief final", value: "12" },
        ],
        technologies: ["Protocolo de Research", "Apps Script", "Excalidraw", "Frameworks de Pitch"],
        duration: "5 semanas",
        teamSize: "4 personas Bliss",
    },
    {
        id: "gaya-ia-operativa",
        client: "GAYA",
        clientFull: "GAYA Construcción",
        brand: "gaya",
        title: "Asistentes de IA que eliminan la 'talacha' administrativa en obra",
        category: "Agentes IA & Construcción",
        year: "2026",
        industry: "Construcción",
        icon: HardHat,
        color: "#E8A66F",
        gradient: "from-[#E8A66F]/20 to-[#E8A66F]/5",

        excerpt: "Despliegue Human-Led, Agent-Operated: asistentes conversacionales MVP que entrevistan al residente, estructuran la información y entregan reportes listos. 30/60/90 días, iteración real en campo.",
        headline: "30/60/90",
        headlineSub: "despliegue iterativo en obra",

        challenge: "El diagnóstico operativo de GAYA reveló una sobrecarga administrativa en la célula de obra: los residentes dedican horas al copiado, pegado y estructuración de datos para reportar cierres, avances y cumplimiento. Cada hora en Excel es una hora menos resolviendo problemas físicos en sitio. La solución no es un ERP más complicado — es una capa intermedia de asistentes inteligentes que hablen el idioma de la gente en campo.",

        approach: [
            "Principio Human-Led, Agent-Operated: el residente mantiene autoría y control",
            "Fase 1 (Día 0–30 · sin costo para GAYA): cimientos técnicos + 1er Quick Win",
            "Mapeo de ciberseguridad y reglas de privacidad para evitar fugas de datos",
            "Reestructuración del File Tree como Knowledge Base para los modelos",
            "Prompt Library y sistema de captura de errores con feedback loop",
            "Fase 2 (Día 60–90): 3 asistentes MVP en producción",
            "Bot de Registro de Cierres, Reporte de Obra y Asistente de Cumplimiento",
            "Release por bloques: piloto en célula de control → roll-out completo",
        ],

        solution: "Desplegamos asistentes conversacionales MVP sobre un Knowledge Base estructurado del File Tree de GAYA, con una Prompt Library profesional que mitiga alucinaciones. Cada asistente se libera primero a una célula piloto para validar precisión antes del release al equipo completo. Sin atar a GAYA a licencias costosas: arrancamos con tecnología agnóstica hasta probar valor en campo. Nuestro estándar Nearshore LATAM asegura perfiles técnicos precisos — AI Engineers, Data Engineers, QA y Project Manager dedicados al ciclo de adopción humana.",

        outcome: "Los residentes de GAYA recuperan horas cada semana que antes gastaban estructurando datos en Excel. Los reportes de cierre, obra y cumplimiento se generan en una fracción del tiempo. Adopción orgánica por alivio del 'dolor' operativo, no por imposición corporativa. Y una base técnica pagada por Bliss en el primer mes — como demostración de impacto antes de escalar.",

        tags: ["Agentes IA", "MVP", "Construcción", "Human-in-the-Loop"],
        metrics: [
            { label: "Ciclo de despliegue", value: "30/60/90" },
            { label: "Asistentes MVP", value: "3+" },
            { label: "Fase 1 para GAYA", value: "Sin costo" },
        ],
        technologies: ["GPTs", "Prompt Library", "Knowledge Base", "Typeform/QR", "LLMs"],
        duration: "90 días",
        teamSize: "AI Eng. · Data · QA · PM",
    },
    {
        id: "pequena-constructora-saas",
        client: "CONSTRUCTORA",
        clientFull: "Pequeña Constructora",
        brand: "constructora",
        title: "SaaS web para cotizar, presupuestar y controlar obras sin fricción",
        category: "Producto SaaS",
        year: "2026",
        industry: "Construcción",
        icon: LayoutDashboard,
        color: "#8ECAA1",
        gradient: "from-[#8ECAA1]/20 to-[#8ECAA1]/5",

        excerpt: "De un POC inutilizable en Google Sheets a una plataforma web SaaS completa. Cotizar un presupuesto de 50 ítems en menos de 15 minutos, con control financiero, PMO y versionado de cambios.",
        headline: "<20 min",
        headlineSub: "por cotización completa",

        challenge: "Las pequeñas constructoras pierden horas cada semana cotizando obras sobre hojas de cálculo pesadas, con catálogos desactualizados, búsquedas lentas y errores en transferencia de unidades. El POC inicial en Google Sheets cubría el mínimo teórico pero era inutilizable en la práctica. Hacía falta un salto arquitectónico: de herramienta interna a producto SaaS real, con Tiers, permisos, PMO y versionado inmutable de presupuestos.",

        approach: [
            "Estrategia doble-track: rehabilitar el POC para validar data + construir webapp v1 en paralelo",
            "Fase 1 (Sem 1–4): PRDs aprobados, catálogo maestro limpio, buscador en Sheets",
            "Fase 2 (Sem 5–9): Webapp Core — Auth, Proyectos y Cotizador con fuzzy search <200ms",
            "Fase 3 (Sem 10–13): Control de cambios, versionado inmutable y registro de gastos",
            "Fase 4 (Sem 14–16): Dashboard PMO, exportación PDF y migración de pilotos reales",
            "Modelo de datos con 7 entidades críticas y gobernanza explícita del catálogo maestro",
            "Estrategia de Tiers (Free/Pro/Enterprise) con límites por plan y data portability",
            "Backlog priorizado de 30 historias con Valor, Riesgo y Dependencia evaluados",
        ],

        solution: "Diseñamos una arquitectura SaaS completa en seis módulos — Administración, Core, Cotizador, Financiero, PMO, Templates — respaldada por un backlog priorizado de 30 historias con criterios de aceptación claros. El doble-track permite validar data en el POC mientras front y back se construyen en paralelo, sin bloquearse mutuamente. Buscador fuzzy tolerante a errores, grid tipo Excel para captura ágil, y un motor de snapshot que versiona presupuestos cerrados como registros inmutables.",

        outcome: "El usuario completa una cotización de 50 ítems en menos de 15 minutos con cálculos 100% correctos. Dos proyectos piloto reales migrados a la webapp v1 con usuarios operando. Base para escalar a un SaaS comercial con Tiers Free/Pro/Enterprise, PMO visual con delta Plan vs Real, y control estricto de cambios — todo sobre un modelo de datos validado contra casos de uso reales.",

        tags: ["SaaS", "Construcción", "PMO", "Doble-track"],
        metrics: [
            { label: "Tiempo por cotización", value: "<20 min" },
            { label: "Roadmap", value: "16 sem" },
            { label: "Backlog priorizado", value: "30 ítems" },
        ],
        technologies: ["React", "Backend API", "Fuzzy Search", "PostgreSQL", "PDF Export"],
        duration: "16 semanas",
        teamSize: "Front + Back + Producto",
    },
]
