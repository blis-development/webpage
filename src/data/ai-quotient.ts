export interface AnswerOption {
    label: string
    weight: number  // 0, 3, 7, or 10
}

export interface Question {
    id: string
    dimension: "strategy" | "data" | "team" | "product"
    prompt: string
    options: AnswerOption[]
}

export interface Dimension {
    key: "strategy" | "data" | "team" | "product"
    name: string
    short: string
    color: string
    locked: boolean  // for the partial reveal
    summary: string  // shown in result (for unlocked ones)
}

export const dimensions: Dimension[] = [
    {
        key: "strategy",
        name: "Estrategia & Visión",
        short: "Estrategia",
        color: "#FF9980",
        locked: false,
        summary: "Qué tan articulada está tu visión de IA a nivel ejecutivo y cuánta inversión dedicada respalda esa visión.",
    },
    {
        key: "data",
        name: "Datos & Infraestructura",
        short: "Datos",
        color: "#A3D4FF",
        locked: false,
        summary: "La madurez de tu stack de datos — desde silos aislados hasta un lakehouse unificado con gobierno.",
    },
    {
        key: "team",
        name: "Equipo & Capacidades",
        short: "Equipo",
        color: "#FFE873",
        locked: true,
        summary: "",
    },
    {
        key: "product",
        name: "Producto & Operación",
        short: "Producto",
        color: "#E1006F",
        locked: true,
        summary: "",
    },
]

export const questions: Question[] = [
    // ── Estrategia & Visión (Q1-5) ──
    {
        id: "s1",
        dimension: "strategy",
        prompt: "¿Tu organización tiene una estrategia formal de adopción de IA documentada?",
        options: [
            { label: "No, no lo hemos pensado todavía", weight: 0 },
            { label: "Lo discutimos informalmente", weight: 3 },
            { label: "Tenemos lineamientos pero sin plan formal", weight: 7 },
            { label: "Sí, con roadmap y presupuesto asignados", weight: 10 },
        ],
    },
    {
        id: "s2",
        dimension: "strategy",
        prompt: "¿Qué tan involucrado está el C-level en las iniciativas de IA?",
        options: [
            { label: "No está involucrado", weight: 0 },
            { label: "Interés pasivo, sin participación activa", weight: 3 },
            { label: "Participa en decisiones clave", weight: 7 },
            { label: "Lidera activamente la transformación", weight: 10 },
        ],
    },
    {
        id: "s3",
        dimension: "strategy",
        prompt: "¿Han identificado casos de uso priorizados donde la IA aporta ventaja real?",
        options: [
            { label: "Ninguno", weight: 0 },
            { label: "Tenemos ideas pero sin priorizar", weight: 3 },
            { label: "1–2 casos priorizados", weight: 7 },
            { label: "Portafolio completo con ROI estimado por caso", weight: 10 },
        ],
    },
    {
        id: "s4",
        dimension: "strategy",
        prompt: "¿Cuentan con presupuesto específico para IA en este ciclo fiscal?",
        options: [
            { label: "No", weight: 0 },
            { label: "Partidas ad-hoc de otras áreas", weight: 3 },
            { label: "Presupuesto definido pero acotado", weight: 7 },
            { label: "Inversión dedicada con equity de crecimiento", weight: 10 },
        ],
    },
    {
        id: "s5",
        dimension: "strategy",
        prompt: "¿Miden el impacto de sus iniciativas de IA con KPIs claros?",
        options: [
            { label: "No medimos", weight: 0 },
            { label: "Solo tracking informal", weight: 3 },
            { label: "KPIs por proyecto sin integrar", weight: 7 },
            { label: "Dashboard consolidado con revisiones periódicas", weight: 10 },
        ],
    },

    // ── Datos & Infraestructura (Q6-10) ──
    {
        id: "d1",
        dimension: "data",
        prompt: "¿Tus datos operativos están centralizados en algún repositorio unificado?",
        options: [
            { label: "Están en silos distribuidos", weight: 0 },
            { label: "Algunos consolidados en Excel / SharePoint", weight: 3 },
            { label: "Warehouse parcial con fuentes principales", weight: 7 },
            { label: "Data lakehouse unificado", weight: 10 },
        ],
    },
    {
        id: "d2",
        dimension: "data",
        prompt: "¿Cuentas con pipelines automatizados para ingesta de datos?",
        options: [
            { label: "Todo es manual", weight: 0 },
            { label: "Algunos procesos batch simples", weight: 3 },
            { label: "ETL automatizado en fuentes principales", weight: 7 },
            { label: "Pipelines en tiempo real con monitoreo", weight: 10 },
        ],
    },
    {
        id: "d3",
        dimension: "data",
        prompt: "¿Existen políticas claras de gobierno y calidad de datos?",
        options: [
            { label: "No existen", weight: 0 },
            { label: "Políticas informales", weight: 3 },
            { label: "Documentadas pero no siempre se aplican", weight: 7 },
            { label: "Gobierno riguroso con data catalog y owners", weight: 10 },
        ],
    },
    {
        id: "d4",
        dimension: "data",
        prompt: "¿Los equipos de negocio acceden a datos sin fricción técnica?",
        options: [
            { label: "Dependen 100% de TI para cualquier reporte", weight: 0 },
            { label: "Self-service limitado a reportes estáticos", weight: 3 },
            { label: "BI accesible pero con latencia", weight: 7 },
            { label: "Self-service completo con herramientas modernas", weight: 10 },
        ],
    },
    {
        id: "d5",
        dimension: "data",
        prompt: "¿Qué tan preparada está tu infraestructura cloud para IA?",
        options: [
            { label: "On-premise tradicional sin cloud", weight: 0 },
            { label: "Cloud básico sin optimización para IA", weight: 3 },
            { label: "Cloud con capacidades ML pero subutilizado", weight: 7 },
            { label: "Cloud-native para IA con GPU/accelerators", weight: 10 },
        ],
    },

    // ── Equipo & Capacidades (Q11-15) ──
    {
        id: "t1",
        dimension: "team",
        prompt: "¿Tienes talento interno en ciencia de datos / ML?",
        options: [
            { label: "Ninguno", weight: 0 },
            { label: "1 persona o consultoría externa esporádica", weight: 3 },
            { label: "Equipo de 2–5 especialistas", weight: 7 },
            { label: "Equipo robusto multidisciplinario", weight: 10 },
        ],
    },
    {
        id: "t2",
        dimension: "team",
        prompt: "¿Tus equipos de negocio usan herramientas de IA en su día a día (ChatGPT, Claude, Copilot)?",
        options: [
            { label: "No las usan o están prohibidas", weight: 0 },
            { label: "Uso individual informal", weight: 3 },
            { label: "Uso normalizado con guidelines", weight: 7 },
            { label: "Integradas oficialmente en workflows", weight: 10 },
        ],
    },
    {
        id: "t3",
        dimension: "team",
        prompt: "¿Hay planes estructurados de capacitación continua en IA?",
        options: [
            { label: "No existen", weight: 0 },
            { label: "Webinars esporádicos", weight: 3 },
            { label: "Programa anual de capacitación", weight: 7 },
            { label: "Academia interna con certificaciones", weight: 10 },
        ],
    },
    {
        id: "t4",
        dimension: "team",
        prompt: "¿Tus ingenieros usan copilotos de código (Cursor, Claude Code, GitHub Copilot)?",
        options: [
            { label: "No los usan", weight: 0 },
            { label: "Algunos los usan por su cuenta", weight: 3 },
            { label: "Licencias corporativas para la mayoría", weight: 7 },
            { label: "Adopción plena con métricas de productividad", weight: 10 },
        ],
    },
    {
        id: "t5",
        dimension: "team",
        prompt: "¿Existe un rol o líder de IA definido en tu organización?",
        options: [
            { label: "No existe", weight: 0 },
            { label: "Responsabilidad compartida informal", weight: 3 },
            { label: "Champion identificado sin autoridad formal", weight: 7 },
            { label: "Rol formal con mandato y equipo", weight: 10 },
        ],
    },

    // ── Producto & Operación (Q16-20) ──
    {
        id: "p1",
        dimension: "product",
        prompt: "¿Han desplegado modelos de IA/ML en producción?",
        options: [
            { label: "Ninguno", weight: 0 },
            { label: "Prototipos internos sin uso real", weight: 3 },
            { label: "1–2 modelos en producción con usuarios", weight: 7 },
            { label: "Portafolio de modelos con MLOps y monitoreo", weight: 10 },
        ],
    },
    {
        id: "p2",
        dimension: "product",
        prompt: "¿Qué tan automatizados están sus procesos repetitivos?",
        options: [
            { label: "Todo manual", weight: 0 },
            { label: "Automatizaciones esporádicas", weight: 3 },
            { label: "Procesos clave automatizados", weight: 7 },
            { label: "Automatización end-to-end con RPA + IA", weight: 10 },
        ],
    },
    {
        id: "p3",
        dimension: "product",
        prompt: "¿Sus productos o servicios hacia clientes incorporan IA?",
        options: [
            { label: "No", weight: 0 },
            { label: "Experimentos en labs sin llegar a producto", weight: 3 },
            { label: "1–2 features con IA en producción", weight: 7 },
            { label: "IA como diferencial central del producto", weight: 10 },
        ],
    },
    {
        id: "p4",
        dimension: "product",
        prompt: "¿Experimentan con agentes autónomos para tareas operativas?",
        options: [
            { label: "No", weight: 0 },
            { label: "Interés teórico, sin pilotos", weight: 3 },
            { label: "Pilotos con supervisión humana", weight: 7 },
            { label: "Agentes en producción con human-in-the-loop formal", weight: 10 },
        ],
    },
    {
        id: "p5",
        dimension: "product",
        prompt: "¿Cuentan con roadmap de IA para los próximos 12 meses?",
        options: [
            { label: "No existe", weight: 0 },
            { label: "Ideas sueltas sin cronograma", weight: 3 },
            { label: "Lista priorizada con fechas tentativas", weight: 7 },
            { label: "Roadmap con hitos, owners y KPIs", weight: 10 },
        ],
    },
]

/** Returns 0-10 score per dimension */
export function calculateDimensionScore(
    answers: number[],
    dimension: Dimension["key"]
): number {
    const dimQuestions = questions
        .map((q, i) => ({ q, i }))
        .filter(({ q }) => q.dimension === dimension)

    if (dimQuestions.length === 0) return 0

    const sum = dimQuestions.reduce((acc, { i }) => acc + (answers[i] || 0), 0)
    return sum / dimQuestions.length
}

/** Overall 0-10 score */
export function calculateTotalScore(answers: number[]): number {
    const valid = answers.filter(a => a !== undefined && a !== null)
    if (valid.length === 0) return 0
    const sum = valid.reduce((a, b) => a + b, 0)
    return sum / valid.length
}

/** Qualitative interpretation of score */
export function scoreLevel(score: number): { label: string; color: string } {
    if (score >= 8) return { label: "IA Nativo", color: "#E1006F" }
    if (score >= 6) return { label: "En transición", color: "#FF9980" }
    if (score >= 4) return { label: "Emergente", color: "#FFE873" }
    if (score >= 2) return { label: "Explorando", color: "#A3D4FF" }
    return { label: "Punto de partida", color: "#A3D4FF" }
}

/** Where the thinking animations trigger — every 5 questions */
export const CHECKPOINTS = [5, 10, 15, 20]

export const checkpointAnimations = [
    {
        title: "Mapeando tu estrategia...",
        phases: [
            "Analizando madurez estratégica...",
            "Detectando brechas de visión ejecutiva...",
            "Calibrando alineación con negocio...",
        ],
        color: "#FF9980",
    },
    {
        title: "Evaluando tu infraestructura de datos...",
        phases: [
            "Mapeando activos de datos...",
            "Midiendo automatización de pipelines...",
            "Detectando fricciones de acceso...",
        ],
        color: "#A3D4FF",
    },
    {
        title: "Analizando capacidades del equipo...",
        phases: [
            "Midiendo madurez técnica...",
            "Evaluando cultura data-driven...",
            "Detectando brechas de habilidades...",
        ],
        color: "#FFE873",
    },
    {
        title: "Sintetizando tu AI Quotient...",
        phases: [
            "Cruzando las 4 dimensiones...",
            "Calculando tu percentil regional...",
            "Comparando contra benchmark LATAM...",
            "Generando tu score personalizado...",
        ],
        color: "#E1006F",
    },
]
