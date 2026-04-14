import { useRef, useState, useEffect, useCallback } from "react"
import { Search, Compass, Rocket, RefreshCw } from "lucide-react"

const phases = [
    {
        num: "01",
        title: "Diagnosticar",
        sub: "Análisis Inicial",
        desc: "Mapeamos herramientas, procesos y estado de datos. Evaluamos madurez analítica y detectamos brechas. Entregable: informe con hallazgos y ruta óptima.",
        icon: Search,
        color: "#A3D4FF",
    },
    {
        num: "02",
        title: "Diseñar",
        sub: "Estrategia & Arquitectura",
        desc: "Diseñamos la solución ajustada a tu infraestructura, equipo y objetivos. Definimos impacto, timeline y capacitaciones necesarias. Tú apruebas cada decisión.",
        icon: Compass,
        color: "#FF9980",
    },
    {
        num: "03",
        title: "Implementar",
        sub: "Construcción & Despliegue",
        desc: "Construimos modelos predictivos, automatizaciones y arquitecturas en la nube (AWS, GCP, Azure). Probamos, desplegamos y transferimos propiedad completa.",
        icon: Rocket,
        color: "#FFE873",
    },
    {
        num: "04",
        title: "Capacitar",
        sub: "Adopción & Cultura Data-Driven",
        desc: "Formamos a tu equipo en LLMs, automatización y big data. Transformamos la cultura organizacional hacia un modelo data-driven sostenible.",
        icon: RefreshCw,
        color: "#E1006F",
    },
]

const N = phases.length

export function ScrollCarousel() {
    const sectionRef = useRef<HTMLDivElement>(null)
    const [progress, setProgress] = useState(0)

    const handleScroll = useCallback(() => {
        const el = sectionRef.current
        if (!el) return
        const rect = el.getBoundingClientRect()
        const scrollable = el.offsetHeight - window.innerHeight
        if (scrollable <= 0) return
        const scrolled = -rect.top
        const p = Math.max(0, Math.min(1, scrolled / scrollable))
        setProgress(p)
    }, [])

    useEffect(() => {
        window.addEventListener("scroll", handleScroll, { passive: true })
        handleScroll()
        return () => window.removeEventListener("scroll", handleScroll)
    }, [handleScroll])

    // Continuous position along the carousel (0 → N-1)
    const pos = progress * (N - 1)
    const active = Math.min(Math.round(pos), N - 1)

    return (
        <div
            ref={sectionRef}
            style={{ height: `${(N - 1) * 100 + 100}vh` }}
            className="relative"
        >
            <div className="sticky top-0 h-screen flex flex-col justify-center">
                <div className="container mx-auto max-w-6xl px-4 mb-8">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="h-px w-12 bg-bliss-amarillo" />
                        <span className="text-xs font-semibold text-bliss-amarillo uppercase tracking-[0.2em]">Proceso</span>
                    </div>
                    <h2 className="font-display text-3xl md:text-5xl font-bold text-primary">
                        Cuatro fases. Claridad total.
                    </h2>
                </div>

                {/* The carousel stage */}
                <div
                    className="relative w-full"
                    style={{ perspective: "1800px" }}
                >
                    <div
                        className="relative mx-auto"
                        style={{
                            transformStyle: "preserve-3d",
                            height: 440,
                            maxWidth: 1400,
                        }}
                    >
                        {phases.map((phase, i) => {
                            const offset = i - pos  // negative = left of center, positive = right
                            const abs = Math.abs(offset)

                            // Cover-flow transforms
                            const translateX = offset * 320   // horizontal shift per slot
                            const translateZ = -abs * 200     // pushed back
                            const rotateY = offset * -35      // angle toward center
                            const opacity = abs > 2.2 ? 0 : abs > 1.5 ? 0.3 : abs > 0.7 ? 0.7 : 1
                            const zIndex = 10 - Math.round(abs * 10)
                            const isActive = abs < 0.5

                            return (
                                <div
                                    key={i}
                                    className="absolute top-1/2 left-1/2 transition-all duration-700 ease-out"
                                    style={{
                                        width: 380,
                                        height: 420,
                                        marginLeft: -190,
                                        marginTop: -210,
                                        transform: `translate3d(${translateX}px, 0, ${translateZ}px) rotateY(${rotateY}deg)`,
                                        opacity,
                                        zIndex,
                                    }}
                                >
                                    <div
                                        className="w-full h-full rounded-3xl p-7 flex flex-col justify-between transition-all duration-700"
                                        style={{
                                            backgroundColor: isActive ? phase.color + "14" : "rgba(255,255,255,0.04)",
                                            border: `1.5px solid ${isActive ? phase.color + "60" : "rgba(255,255,255,0.18)"}`,
                                            boxShadow: isActive
                                                ? `0 30px 80px rgba(0,0,0,0.5), 0 0 100px ${phase.color}25, 0 0 0 1px ${phase.color}30, inset 0 1px 0 rgba(255,255,255,0.08)`
                                                : `0 20px 50px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.06), inset 0 1px 0 rgba(255,255,255,0.06)`,
                                            backdropFilter: "blur(10px)",
                                        }}
                                    >
                                        <div className="flex items-start justify-between">
                                            <div
                                                className="w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500"
                                                style={{
                                                    backgroundColor: phase.color + "18",
                                                    boxShadow: `inset 0 0 0 1px ${phase.color}35`,
                                                }}
                                            >
                                                <phase.icon className="h-5 w-5" style={{ color: phase.color }} />
                                            </div>
                                            <span
                                                className="font-display text-6xl font-black leading-none"
                                                style={{ color: phase.color, opacity: 0.22 }}
                                            >
                                                {phase.num}
                                            </span>
                                        </div>

                                        <div>
                                            <span className="text-[13px] font-bold tracking-[0.18em] uppercase block mb-3" style={{ color: phase.color }}>
                                                {phase.sub}
                                            </span>
                                            <h3 className="font-display text-2xl font-bold text-white mb-3 leading-tight">
                                                {phase.title}
                                            </h3>
                                            <p className="text-white/65 text-[15px] leading-relaxed">
                                                {phase.desc}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>

                {/* Progress track & dots */}
                <div className="container mx-auto max-w-md px-4 mt-8">
                    <div className="relative h-[2px] w-full bg-white/[0.08] rounded-full overflow-hidden">
                        <div
                            className="absolute top-0 left-0 h-full rounded-full bg-gradient-to-r from-bliss-softBlue via-bliss-coral to-bliss-rosa"
                            style={{ width: `${progress * 100}%` }}
                        />
                    </div>
                    <div className="flex justify-between mt-4">
                        {phases.map((phase, i) => (
                            <div
                                key={i}
                                className="flex items-center gap-2 transition-all duration-300"
                                style={{
                                    opacity: active === i ? 1 : 0.3,
                                }}
                            >
                                <div
                                    className="w-2 h-2 rounded-full transition-all duration-300"
                                    style={{
                                        backgroundColor: phase.color,
                                        boxShadow: active === i ? `0 0 12px ${phase.color}` : "none",
                                        transform: `scale(${active === i ? 1.4 : 1})`,
                                    }}
                                />
                                <span className="text-[10px] text-white/50 font-semibold uppercase tracking-wider hidden sm:inline">
                                    {phase.title}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
