import { useState, useEffect, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight, Quote } from "lucide-react"

interface Testimonial {
    quote: string
    highlight?: string
    role: string
    organization: string
    color: string
    /** Seed for the procedurally-generated DiceBear avatar */
    avatarSeed: string
}

const testimonials: Testimonial[] = [
    {
        quote: "Bliss diagnosticó, capacitó a nuestro equipo e implementó automatizaciones en todas las áreas. Incrementamos la productividad en más del",
        highlight: "35% en 12 procesos internos.",
        role: "Equipo Directivo",
        organization: "Ping Solutions · México",
        color: "#E1006F",
        avatarSeed: "ping-team-mx",
    },
    {
        quote: "Pasamos de análisis manuales de miles de registros a un dashboard en vivo que el equipo directivo usa cada semana. La planeación del proyecto se volvió",
        highlight: "dramáticamente más rápida y basada en evidencia.",
        role: "Dirección de Proyectos Estratégicos",
        organization: "Fonatur · Tren Maya",
        color: "#FFE873",
        avatarSeed: "fonatur-direccion",
    },
    {
        quote: "Los modelos de segmentación que construyó Bliss siguen operando en producción dos años después. La efectividad de nuestras campañas subió",
        highlight: "25% y los costos de adquisición bajaron de forma sostenida.",
        role: "Líder de Growth Analytics",
        organization: "Uber LATAM",
        color: "#FF9980",
        avatarSeed: "uber-growth-lead",
    },
    {
        quote: "La visibilidad end-to-end del flujo de saldos que construimos con Bliss es hoy parte crítica de nuestro stack de compliance.",
        highlight: "Cero incidentes regulatorios en más de 18 meses.",
        role: "Risk & Compliance Engineering",
        organization: "PayPal · México",
        color: "#A3D4FF",
        avatarSeed: "paypal-risk",
    },
    {
        quote: "Contratamos a Bliss para una capacitación en LLMs y terminamos rediseñando tres productos. Su enfoque no es vender cursos, es",
        highlight: "transformar la forma en que el equipo piensa.",
        role: "CTO",
        organization: "FinTech LATAM",
        color: "#FF9980",
        avatarSeed: "fintech-cto-latam",
    },
    {
        quote: "En 8 semanas tuvimos un agente de atención funcional en WhatsApp sobre nuestro SAP. Lo que cotizamos con otros proveedores en 9 meses, Bliss lo puso a correr",
        highlight: "en menos de dos.",
        role: "Director de Digitalización",
        organization: "Retail Nacional",
        color: "#A3D4FF",
        avatarSeed: "retail-digital-director",
    },
]

/** Procedurally-generated avatar using DiceBear (open-source, no copyright issues) */
const avatarUrl = (seed: string) =>
    `https://api.dicebear.com/9.x/notionists/svg?seed=${encodeURIComponent(seed)}&backgroundType=gradientLinear&backgroundColor=b6e3f4,d1d4f9,c0aede,ffd5dc,ffdfbf`

const AUTO_ADVANCE_MS = 8000

export function QuoteCarousel() {
    const [index, setIndex] = useState(0)
    const [isPaused, setIsPaused] = useState(false)

    const next = useCallback(() => setIndex(i => (i + 1) % testimonials.length), [])
    const prev = useCallback(() => setIndex(i => (i - 1 + testimonials.length) % testimonials.length), [])

    useEffect(() => {
        if (isPaused) return
        const t = setInterval(next, AUTO_ADVANCE_MS)
        return () => clearInterval(t)
    }, [next, isPaused])

    const current = testimonials[index]

    return (
        <div
            className="relative max-w-4xl mx-auto"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
        >
            {/* Status pill */}
            <div className="flex justify-center mb-10">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/[0.08] bg-white/[0.03]">
                    <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                    <span className="text-xs text-white/55">Resultados reales de despliegues reales</span>
                </div>
            </div>

            {/* Quote viewport */}
            <div className="relative min-h-[320px] md:min-h-[280px] flex items-center justify-center">
                {/* Big floating quote mark */}
                <Quote
                    className="absolute top-[-20px] left-1/2 -translate-x-1/2 h-16 w-16 pointer-events-none opacity-[0.06]"
                    style={{ color: current.color }}
                />

                <AnimatePresence mode="wait">
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: 40, filter: "blur(4px)" }}
                        animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                        exit={{ opacity: 0, x: -40, filter: "blur(4px)" }}
                        transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
                        className="text-center px-2 md:px-10"
                    >
                        <blockquote className="font-display text-xl md:text-3xl font-medium text-white/90 leading-snug mb-10">
                            "{current.quote}{" "}
                            {current.highlight && (
                                <span
                                    className="text-gradient bg-gradient-to-r font-semibold"
                                    style={{
                                        backgroundImage: `linear-gradient(to right, ${current.color}, #FFE873)`,
                                    }}
                                >
                                    {current.highlight}
                                </span>
                            )}
                            "
                        </blockquote>

                        <div className="flex items-center justify-center gap-3">
                            <div
                                className="w-11 h-11 rounded-full overflow-hidden ring-2 shrink-0"
                                style={{
                                    borderColor: current.color + "40",
                                    boxShadow: `0 0 24px ${current.color}30`,
                                    background: `linear-gradient(135deg, ${current.color}25, ${current.color}05)`,
                                }}
                            >
                                <img
                                    src={avatarUrl(current.avatarSeed)}
                                    alt={current.role}
                                    className="w-full h-full object-cover"
                                    loading="lazy"
                                />
                            </div>
                            <div className="text-left">
                                <p className="text-sm font-semibold text-primary">{current.role}</p>
                                <p className="text-xs text-white/50">{current.organization}</p>
                            </div>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-center gap-6 mt-12">
                <button
                    onClick={prev}
                    aria-label="Anterior"
                    className="w-10 h-10 rounded-full border border-white/[0.08] flex items-center justify-center text-white/50 hover:text-white hover:border-white/20 hover:bg-white/[0.03] transition-all"
                >
                    <ChevronLeft className="h-4 w-4" />
                </button>

                {/* Progress dots */}
                <div className="flex items-center gap-2">
                    {testimonials.map((t, i) => (
                        <button
                            key={i}
                            onClick={() => setIndex(i)}
                            aria-label={`Testimonio ${i + 1}`}
                            className="group relative py-3"
                        >
                            <div
                                className="h-1 rounded-full transition-all duration-500"
                                style={{
                                    width: i === index ? 36 : 8,
                                    backgroundColor: i === index ? t.color : "rgba(255,255,255,0.15)",
                                }}
                            />
                        </button>
                    ))}
                </div>

                <button
                    onClick={next}
                    aria-label="Siguiente"
                    className="w-10 h-10 rounded-full border border-white/[0.08] flex items-center justify-center text-white/50 hover:text-white hover:border-white/20 hover:bg-white/[0.03] transition-all"
                >
                    <ChevronRight className="h-4 w-4" />
                </button>
            </div>

            {/* Counter */}
            <div className="flex justify-center mt-4">
                <span className="text-[11px] text-white/30 font-mono tabular-nums">
                    {String(index + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")}
                </span>
            </div>
        </div>
    )
}
