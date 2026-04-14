import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { Link } from "react-router-dom"
import { useState } from "react"
import { projects } from "@/data/projects"
import { LogoMark } from "@/components/ui/logo-mark"

const fadeUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number] },
}

const industries = ["Todos", ...Array.from(new Set(projects.map(p => p.industry)))]

export function Projects() {
    const [filter, setFilter] = useState("Todos")
    const filtered = filter === "Todos" ? projects : projects.filter(p => p.industry === filter)

    return (
        <div className="min-h-screen pt-28 pb-24 relative">
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-[10%] right-[-5%] w-[500px] h-[500px] bg-bliss-rosa/[0.03] rounded-full blur-[150px]" />
                <div className="absolute bottom-[20%] left-[-5%] w-[500px] h-[500px] bg-bliss-softBlue/[0.03] rounded-full blur-[150px]" />
            </div>

            {/* ── Page header ── */}
            <div className="container mx-auto max-w-6xl px-4 relative z-10 mb-20">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="max-w-3xl"
                >
                    <div className="flex items-center gap-3 mb-4">
                        <div className="h-px w-12 bg-bliss-rosa" />
                        <span className="text-xs font-semibold text-bliss-rosa uppercase tracking-[0.2em]">Casos de Éxito</span>
                    </div>
                    <h1 className="font-display text-5xl md:text-7xl font-bold text-primary mb-6">
                        Resultados
                        <br />
                        <span className="text-gradient bg-gradient-to-r from-bliss-coral to-bliss-amarillo">que hablan por sí solos.</span>
                    </h1>
                    <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
                        Cada proyecto es una historia de transformación. Desde segmentación inteligente en Uber hasta el Lago de Datos de PayPal, así convertimos retos complejos en resultados medibles.
                    </p>
                </motion.div>

                <div className="flex flex-wrap gap-2 mt-12">
                    {industries.map(ind => (
                        <button
                            key={ind}
                            onClick={() => setFilter(ind)}
                            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                                filter === ind
                                    ? "bg-bliss-coral text-white"
                                    : "bg-white/[0.04] text-muted-foreground border border-white/[0.08] hover:border-white/[0.15] hover:text-primary"
                            }`}
                        >
                            {ind}
                        </button>
                    ))}
                </div>
            </div>

            {/* ── Editorial case list ── */}
            <div className="relative z-10">
                {filtered.map((project, i) => {
                    const Icon = project.icon
                    const flip = i % 2 === 1

                    return (
                        <motion.article
                            key={project.id}
                            {...fadeUp}
                            className="relative py-24 md:py-32 border-t border-white/[0.08]"
                        >
                            {/* Section-specific glow */}
                            <div
                                className={`absolute top-1/2 ${flip ? "left-[-20%]" : "right-[-20%]"} -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[160px] pointer-events-none`}
                                style={{ backgroundColor: project.color + "0A" }}
                            />

                            <div className="container mx-auto max-w-6xl px-4 relative z-10">
                                <div className={`grid md:grid-cols-12 gap-10 md:gap-16 items-center ${flip ? "md:flex-row-reverse" : ""}`}>
                                    {/* ── Visual / Metric side ── */}
                                    <div className={`md:col-span-5 ${flip ? "md:order-2" : ""}`}>
                                        <div className="gradient-border rounded-3xl p-10 relative overflow-hidden aspect-square flex flex-col">
                                            <div
                                                className="absolute inset-0 opacity-60"
                                                style={{
                                                    background: `radial-gradient(ellipse at ${flip ? "bottom left" : "top right"}, ${project.color}18 0%, transparent 65%)`,
                                                }}
                                            />

                                            {/* Top row: icon + number marker */}
                                            <div className="relative z-10 flex items-start justify-between">
                                                <div
                                                    className="w-12 h-12 rounded-xl flex items-center justify-center"
                                                    style={{
                                                        backgroundColor: project.color + "18",
                                                        boxShadow: `inset 0 0 0 1px ${project.color}35`,
                                                    }}
                                                >
                                                    <Icon className="h-5 w-5" style={{ color: project.color }} />
                                                </div>
                                                <span
                                                    className="font-display font-black text-5xl leading-none"
                                                    style={{
                                                        color: project.color,
                                                        opacity: 0.35,
                                                        textShadow: `0 0 20px ${project.color}40`,
                                                    }}
                                                >
                                                    {String(i + 1).padStart(2, "0")}
                                                </span>
                                            </div>

                                            {/* Centered metric */}
                                            <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-4">
                                                <span className="text-xs uppercase tracking-[0.25em] text-white/65 font-semibold mb-4 block">
                                                    Impacto
                                                </span>
                                                <div
                                                    className="font-display font-black leading-[0.9] mb-4 whitespace-nowrap"
                                                    style={{
                                                        color: project.color,
                                                        fontSize:
                                                            project.headline.length <= 4
                                                                ? "clamp(3rem, 7vw, 5rem)"
                                                                : project.headline.length <= 7
                                                                ? "clamp(2.25rem, 5.5vw, 4rem)"
                                                                : "clamp(1.75rem, 4vw, 3rem)",
                                                        textShadow: `0 0 40px ${project.color}30`,
                                                    }}
                                                >
                                                    {project.headline}
                                                </div>
                                                <p className="text-xs text-white/60 uppercase tracking-[0.15em] font-semibold max-w-[220px]">
                                                    {project.headlineSub}
                                                </p>
                                            </div>

                                            {/* Bottom accent line */}
                                            <div
                                                className="relative z-10 h-px w-16 mx-auto"
                                                style={{ backgroundColor: project.color + "40" }}
                                            />
                                        </div>
                                    </div>

                                    {/* ── Content side ── */}
                                    <div className={`md:col-span-7 ${flip ? "md:order-1" : ""}`}>
                                        {/* Client + meta */}
                                        <div className="flex flex-wrap items-center gap-3 mb-5">
                                            <LogoMark
                                                brand={project.brand}
                                                color={project.color}
                                                height={60}
                                                opacity={0.85}
                                            />
                                            <span className="h-1 w-1 rounded-full bg-white/20" />
                                            <span className="text-xs text-muted-foreground uppercase tracking-wider">{project.category}</span>
                                            <span className="h-1 w-1 rounded-full bg-white/20" />
                                            <span className="text-xs text-muted-foreground">{project.industry}</span>
                                            <span className="h-1 w-1 rounded-full bg-white/20" />
                                            <span className="text-xs text-muted-foreground">{project.year}</span>
                                        </div>

                                        {/* Title */}
                                        <h2 className="font-display text-3xl md:text-5xl font-bold text-primary mb-6 leading-[1.1]">
                                            {project.title}
                                        </h2>

                                        {/* Excerpt */}
                                        <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-8 max-w-xl">
                                            {project.excerpt}
                                        </p>

                                        {/* Mini challenge → solution */}
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10 max-w-2xl">
                                            <div>
                                                <div className="text-xs font-semibold uppercase tracking-[0.2em] text-bliss-coral mb-3">
                                                    El Reto
                                                </div>
                                                <p className="text-base text-white/75 leading-relaxed">
                                                    {project.challenge.split(".")[0]}.
                                                </p>
                                            </div>
                                            <div>
                                                <div className="text-xs font-semibold uppercase tracking-[0.2em] text-bliss-softBlue mb-3">
                                                    La Solución
                                                </div>
                                                <p className="text-base text-white/75 leading-relaxed">
                                                    {project.solution.split(".")[0]}.
                                                </p>
                                            </div>
                                        </div>

                                        {/* Metrics row */}
                                        <div className="flex flex-wrap gap-6 md:gap-10 mb-10 pt-6 border-t border-white/[0.08] max-w-xl">
                                            {project.metrics.map((m, j) => (
                                                <div key={j}>
                                                    <div
                                                        className="font-display text-2xl font-bold mb-0.5"
                                                        style={{ color: project.color }}
                                                    >
                                                        {m.value}
                                                    </div>
                                                    <div className="text-[10px] text-white/45 uppercase tracking-wider">
                                                        {m.label}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>

                                        {/* Tech + tags */}
                                        <div className="flex flex-wrap gap-2 mb-10 max-w-xl">
                                            {project.technologies.slice(0, 3).map(tech => (
                                                <span
                                                    key={tech}
                                                    className="px-2.5 py-1 rounded-md text-[11px] font-medium bg-white/[0.04] border border-white/[0.08] text-white/60"
                                                >
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>

                                        {/* CTA */}
                                        <Link to={`/projects/${project.id}`}>
                                            <button
                                                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold transition-all hover:gap-3"
                                                style={{
                                                    backgroundColor: project.color + "12",
                                                    color: project.color,
                                                    boxShadow: `inset 0 0 0 1px ${project.color}35`,
                                                }}
                                            >
                                                Leer caso completo
                                                <ArrowRight className="h-4 w-4" />
                                            </button>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </motion.article>
                    )
                })}
            </div>

            {/* ── Closing CTA ── */}
            <div className="container mx-auto max-w-6xl px-4 relative z-10 mt-24">
                <motion.div {...fadeUp} className="gradient-border rounded-2xl p-12 md:p-16 text-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-bliss-coral/[0.03] pointer-events-none" />
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-bliss-coral/[0.05] rounded-full blur-[120px] pointer-events-none" />
                    <div className="relative z-10">
                        <h3 className="font-display text-3xl md:text-4xl font-bold text-primary mb-4">
                            ¿Quieres ser el próximo caso de éxito?
                        </h3>
                        <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                            Agenda un diagnóstico inicial sin costo. En 30 minutos entendemos tu reto y proponemos el siguiente paso.
                        </p>
                        <Link to="/contact">
                            <Button size="lg" className="bg-bliss-coral hover:bg-bliss-coral/80 text-white rounded-xl">
                                Hablemos
                            </Button>
                        </Link>
                    </div>
                </motion.div>
            </div>
        </div>
    )
}
