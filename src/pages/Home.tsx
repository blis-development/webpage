import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { ArrowRight, GraduationCap, LineChart, Cpu, Cloud, Sparkles } from "lucide-react"
import { Link } from "react-router-dom"
import { InteractiveGrid } from "@/components/ui/interactive-grid"
import { ParticleRain } from "@/components/ui/particle-rain"
import { ScrollCarousel } from "@/components/ui/scroll-carousel"
import { LogoMark } from "@/components/ui/logo-mark"
import { QuoteCarousel } from "@/components/ui/quote-carousel"
import { FloatingCTA } from "@/components/ui/floating-cta"

const fadeUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number] },
}

export function Home() {
    return (
        <div className="flex flex-col min-h-screen">

            {/* Floating CTA → AI Quotient */}
            <FloatingCTA />

            {/* ─── HERO ─── */}
            <section className="relative min-h-screen flex flex-col justify-center px-4">
                <div className="absolute inset-0 z-0">
                    <InteractiveGrid />
                </div>

                <div className="absolute inset-0 overflow-hidden pointer-events-none z-[1]">
                    <div className="absolute top-[10%] left-[5%] w-[500px] h-[500px] bg-bliss-coral/[0.04] rounded-full blur-[150px] animate-pulse-slow" />
                    <div className="absolute bottom-[10%] right-[10%] w-[600px] h-[600px] bg-bliss-softBlue/[0.03] rounded-full blur-[180px] animate-pulse-slow animation-delay-2000" />
                    <div className="absolute top-[50%] right-[30%] w-[300px] h-[300px] bg-bliss-rosa/[0.03] rounded-full blur-[120px] animate-pulse-slow animation-delay-4000" />
                </div>

                <div className="container mx-auto max-w-6xl relative z-[2] pt-28 pb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
                    >
                        <div className="flex items-center gap-3 mb-8">
                            <div className="h-px w-12 bg-bliss-coral" />
                            <span className="text-xs font-semibold text-bliss-coral uppercase tracking-[0.2em]">Bliss Data</span>
                        </div>

                        <h1 className="font-display text-[clamp(3rem,8vw,7rem)] font-bold leading-[0.95] tracking-tight text-primary mb-8">
                            Datos.
                            <br />
                            Transformación.
                            <br />
                            <span className="text-gradient bg-gradient-to-r from-bliss-softBlue via-bliss-coral to-bliss-amarillo">
                                Agentic AI.
                            </span>
                        </h1>

                        <div className="grid md:grid-cols-2 gap-8 items-end">
                            <p className="text-lg md:text-xl text-white/60 mb-0 leading-relaxed max-w-lg">
                                Socio estratégico para organizaciones que buscan transformar su negocio mediante datos, IA y automatización. Rigor técnico, visión estratégica, implementación cuidada.
                            </p>
                            <div className="flex flex-wrap gap-4 md:justify-end">
                                <Link to="/contact">
                                    <Button size="lg" className="h-12 px-8 bg-bliss-coral hover:bg-bliss-coral/80 text-white font-semibold rounded-xl transition-all hover:scale-[1.02] active:scale-[0.98]">
                                        Iniciar conversación
                                        <ArrowRight className="ml-2 h-4 w-4" />
                                    </Button>
                                </Link>
                                <Link to="/projects">
                                    <Button variant="outline" size="lg" className="h-12 px-8 border-white/15 text-white/70 hover:bg-white/5 hover:text-white rounded-xl">
                                        Casos de éxito
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.8 }}
                        className="mt-20 flex flex-wrap gap-3"
                    >
                        {[
                            "+50 proyectos implementados",
                            "Agentic AI en producción",
                            "Nacidos en México",
                            "AWS · GCP · Azure",
                        ].map((item, i) => (
                            <span key={i} className="px-4 py-2 rounded-full text-xs font-medium text-white/50 border border-white/[0.08] bg-white/[0.03]">
                                {item}
                            </span>
                        ))}
                    </motion.div>
                </div>

                <motion.div
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ delay: 1, duration: 1 }}
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-px h-16 bg-gradient-to-b from-transparent to-bliss-coral/50 origin-top z-[2]"
                />
            </section>

            {/* ─── MARQUEE ─── */}
            <section className="py-10 border-y border-white/[0.08] overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-r from-bliss-coral/[0.03] via-bliss-softBlue/[0.02] to-bliss-amarillo/[0.03]" />
                <div className="animate-marquee whitespace-nowrap flex items-center gap-16 relative z-10">
                    {[...Array(2)].map((_, setIdx) => (
                        <div key={setIdx} className="flex items-center gap-16 shrink-0">
                            {["CIENCIA DE DATOS", "INTELIGENCIA ARTIFICIAL", "AUTOMATIZACIÓN", "LLMs", "BIG DATA", "MACHINE LEARNING", "CLOUD", "CAPACITACIÓN"].map((word, i) => (
                                <span key={i} className="text-base font-bold text-white/30 uppercase tracking-[0.25em] flex items-center gap-16">
                                    {word}
                                    <span className="h-2 w-2 rounded-full bg-bliss-coral/50" />
                                </span>
                            ))}
                        </div>
                    ))}
                </div>
            </section>

            {/* Particle rain container for all sections below */}
            <div className="relative">
                <div className="absolute inset-0 z-0 overflow-hidden">
                    <ParticleRain />
                </div>

            {/* ─── BENTO GRID ─── */}
            <section className="py-28 px-4 relative overflow-hidden">
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-[20%] left-[-5%] w-[500px] h-[500px] bg-bliss-coral/[0.03] rounded-full blur-[160px]" />
                    <div className="absolute bottom-[10%] right-[-5%] w-[400px] h-[400px] bg-bliss-softBlue/[0.03] rounded-full blur-[140px]" />
                </div>

                <div className="container mx-auto max-w-6xl relative z-10">
                    <motion.div {...fadeUp} className="mb-16">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="h-px w-12 bg-bliss-softBlue" />
                            <span className="text-xs font-semibold text-bliss-softBlue uppercase tracking-[0.2em]">Servicios</span>
                        </div>
                        <h2 className="font-display text-4xl md:text-5xl font-bold text-primary">
                            Del diagnóstico a la adopción
                        </h2>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
                        <motion.div {...fadeUp} className="md:col-span-4 gradient-border rounded-2xl p-8 md:p-10 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-80 h-80 bg-bliss-coral/[0.06] rounded-full blur-[100px] group-hover:bg-bliss-coral/[0.1] transition-all duration-700" />
                            <div className="relative z-10">
                                <div className="w-11 h-11 rounded-xl bg-bliss-coral/15 flex items-center justify-center mb-6 ring-1 ring-bliss-coral/20">
                                    <Sparkles className="h-5 w-5 text-bliss-coral" />
                                </div>
                                <h3 className="font-display text-2xl font-bold text-primary mb-3">Proyectos de Datos e IA</h3>
                                <p className="text-white/55 leading-relaxed max-w-md mb-6">
                                    Consultoría estratégica, optimización de procesos con IA, modelos predictivos y soluciones en la nube. Construimos activos de datos que convierten información en decisiones y crecimiento.
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {["Consultoría", "Modelos Predictivos", "Automatización", "Dynamic Pricing"].map(tag => (
                                        <span key={tag} className="px-3 py-1.5 rounded-full text-xs font-medium text-bliss-coral bg-bliss-coral/[0.08] border border-bliss-coral/15">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>

                        <motion.div {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.1 }} className="md:col-span-2 gradient-border rounded-2xl p-8 flex flex-col justify-between min-h-[280px] relative overflow-hidden group">
                            <div className="absolute bottom-0 left-0 w-64 h-64 bg-bliss-softBlue/[0.06] rounded-full blur-[90px] group-hover:bg-bliss-softBlue/[0.12] transition-all duration-700" />
                            <div className="relative z-10">
                                <div className="w-11 h-11 rounded-xl bg-bliss-softBlue/15 flex items-center justify-center mb-6 ring-1 ring-bliss-softBlue/20">
                                    <GraduationCap className="h-5 w-5 text-bliss-softBlue" />
                                </div>
                                <h3 className="font-display text-xl font-bold text-primary mb-2">Capacitaciones</h3>
                                <p className="text-sm text-white/60 leading-relaxed">
                                    LLMs, automatización, ética en datos y big data. Prácticas, personalizadas — para equipos técnicos y líderes.
                                </p>
                            </div>
                            <div className="relative z-10 mt-6 text-5xl font-display font-bold text-bliss-softBlue/[0.1]">IA</div>
                        </motion.div>

                        {[
                            { icon: LineChart, title: "Diagnóstico Digital", desc: "Evaluamos madurez analítica, identificamos brechas y trazamos la ruta óptima para avanzar.", color: "bliss-amarillo" },
                            { icon: Cpu, title: "Modelos Predictivos", desc: "Predicción de tendencias, comportamiento del cliente, segmentación y dynamic pricing.", color: "bliss-rosa" },
                            { icon: Cloud, title: "Soluciones en la Nube", desc: "Arquitecturas escalables en AWS, Google Cloud y Azure. Seguridad y eficiencia de extremo a extremo.", color: "bliss-softBlue" },
                        ].map((card, i) => (
                            <motion.div key={i} {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.2 + i * 0.1 }} className="md:col-span-2 gradient-border rounded-2xl p-8 relative overflow-hidden group">
                                <div className={`absolute top-0 right-0 w-40 h-40 bg-${card.color}/[0.04] rounded-full blur-[70px] group-hover:bg-${card.color}/[0.08] transition-all duration-700`} />
                                <div className="relative z-10">
                                    <div className={`w-11 h-11 rounded-xl bg-${card.color}/15 flex items-center justify-center mb-6 ring-1 ring-${card.color}/20`}>
                                        <card.icon className={`h-5 w-5 text-${card.color}`} />
                                    </div>
                                    <h3 className="font-display text-xl font-bold text-primary mb-2">{card.title}</h3>
                                    <p className="text-sm text-white/55 leading-relaxed">{card.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── PROCESO (Combination Lock Carousel) ─── */}
            <div className="relative">
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.15] to-transparent" />
                <ScrollCarousel />
            </div>

            {/* ─── CASOS DE ÉXITO ─── */}
            <section className="py-28 px-4 relative overflow-hidden">
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-[30%] right-[5%] w-[400px] h-[400px] bg-bliss-rosa/[0.03] rounded-full blur-[150px]" />
                    <div className="absolute bottom-[20%] left-[10%] w-[350px] h-[350px] bg-bliss-softBlue/[0.02] rounded-full blur-[130px]" />
                </div>
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.15] to-transparent" />

                <div className="container mx-auto max-w-6xl relative z-10">
                    <motion.div {...fadeUp} className="flex items-end justify-between mb-16">
                        <div>
                            <div className="flex items-center gap-3 mb-4">
                                <div className="h-px w-12 bg-bliss-rosa" />
                                <span className="text-xs font-semibold text-bliss-rosa uppercase tracking-[0.2em]">Casos de Éxito</span>
                            </div>
                            <h2 className="font-display text-4xl md:text-5xl font-bold text-primary">
                                Resultados que hablan
                            </h2>
                        </div>
                        <Link to="/projects" className="hidden md:flex items-center gap-2 text-sm font-medium text-white/55 hover:text-white transition-colors">
                            Ver todos <ArrowRight className="h-4 w-4" />
                        </Link>
                    </motion.div>

                    <div className="grid md:grid-cols-2 gap-4">
                        {[
                            {
                                client: "UBER",
                                brand: "uber" as const,
                                headline: "+25%",
                                metric: "en efectividad de campañas",
                                reto: "Segmentación de clientes y repartidores",
                                solucion: "Modelos no supervisados de IA para personalización",
                                color: "#FF9980",
                                tags: ["Machine Learning", "Segmentación"],
                            },
                            {
                                client: "PAYPAL",
                                brand: "paypal" as const,
                                headline: "100%",
                                metric: "visibilidad global de saldos",
                                reto: "Fugas de saldo para cuentas sin dueño",
                                solucion: "Lago de Datos con tracking de operaciones monetarias",
                                color: "#A3D4FF",
                                tags: ["Data Lake", "Compliance"],
                            },
                            {
                                client: "FONATUR",
                                brand: "fonatur" as const,
                                headline: "5,000+",
                                metric: "encuestas analizadas",
                                reto: "Análisis masivo de encuestas del Tren Maya",
                                solucion: "Dashboard interactivo de tendencias y datos clave",
                                color: "#FFE873",
                                tags: ["Visualización", "Analytics"],
                            },
                            {
                                client: "PING",
                                brand: "ping" as const,
                                headline: "+35%",
                                metric: "productividad en 12 procesos",
                                reto: "Estrategia completa de datos e IA",
                                solucion: "Diagnóstico, capacitaciones y automatizaciones end-to-end",
                                color: "#E1006F",
                                tags: ["Transformación", "Automatización"],
                            },
                        ].map((project, i) => (
                            <motion.div
                                key={i}
                                {...fadeUp}
                                transition={{ ...fadeUp.transition, delay: i * 0.1 }}
                                className="gradient-border rounded-2xl p-8 relative overflow-hidden group hover:scale-[1.01] transition-transform duration-300"
                            >
                                <div
                                    className="absolute top-0 right-0 w-48 h-48 rounded-full blur-[80px] transition-all duration-500"
                                    style={{ backgroundColor: project.color + "0F" }}
                                />

                                <div className="relative z-10">
                                    <div className="flex items-center justify-between mb-6 gap-4">
                                        <LogoMark
                                            brand={project.brand}
                                            color={project.color}
                                            height={44}
                                            opacity={0.9}
                                        />
                                        <div className="text-right shrink-0 relative">
                                            {/* Subtle halo */}
                                            <div
                                                className="absolute -inset-2 blur-[35px] opacity-30 pointer-events-none"
                                                style={{
                                                    background: `radial-gradient(ellipse, ${project.color}90 0%, transparent 70%)`,
                                                }}
                                            />
                                            <div
                                                className="relative font-display font-black leading-[0.85] mb-1.5 whitespace-nowrap"
                                                style={{
                                                    color: project.color,
                                                    fontSize: "clamp(3rem, 5vw, 4.5rem)",
                                                    letterSpacing: "-0.02em",
                                                    textShadow: `0 0 30px ${project.color}50`,
                                                }}
                                            >
                                                {project.headline}
                                            </div>
                                            <div className="text-[11px] text-white/60 uppercase tracking-[0.15em] font-semibold relative">
                                                {project.metric}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-4 border-t border-white/[0.08] pt-5">
                                        <div>
                                            <div className="text-[10px] font-semibold uppercase tracking-widest text-white/40 mb-1">Reto</div>
                                            <p className="text-sm text-white/70 leading-relaxed">{project.reto}</p>
                                        </div>
                                        <div>
                                            <div className="text-[10px] font-semibold uppercase tracking-widest text-white/40 mb-1">Solución</div>
                                            <p className="text-sm text-white/70 leading-relaxed">{project.solucion}</p>
                                        </div>
                                    </div>

                                    <div className="flex flex-wrap gap-2 mt-6">
                                        {project.tags.slice(0, 2).map(tag => (
                                            <span
                                                key={tag}
                                                className="px-2.5 py-1 rounded-md text-[11px] font-medium bg-white/[0.05] border border-white/[0.08]"
                                                style={{ color: project.color }}
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── TESTIMONIOS (Carousel) ─── */}
            <section className="py-28 px-4 relative overflow-hidden">
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-bliss-coral/[0.025] rounded-full blur-[160px]" />
                </div>
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.15] to-transparent" />

                <div className="container mx-auto max-w-5xl relative z-10">
                    <motion.div {...fadeUp}>
                        <QuoteCarousel />
                    </motion.div>
                </div>
            </section>

            {/* ─── CTA ─── */}
            <section className="py-32 px-4 relative overflow-hidden">
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] bg-bliss-coral/[0.04] rounded-full blur-[180px]" />
                    <div className="absolute top-[30%] left-[20%] w-[300px] h-[300px] bg-bliss-softBlue/[0.03] rounded-full blur-[120px]" />
                </div>
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.15] to-transparent" />

                <div className="container mx-auto max-w-4xl relative z-10 text-center">
                    <motion.div {...fadeUp}>
                        <h2 className="font-display text-4xl md:text-6xl font-bold text-primary mb-6">
                            Hagamos que tus datos
                            <br />
                            <span className="text-gradient bg-gradient-to-r from-bliss-coral to-bliss-amarillo">trabajen para ti.</span>
                        </h2>
                        <p className="text-lg text-white/55 mb-10 max-w-xl mx-auto">
                            Diagnóstico, implementación y capacitación — tres caminos para convertir tus datos en decisiones, tu operación en eficiencia, y tu equipo en un referente en IA.
                        </p>
                        <Link to="/contact">
                            <Button size="lg" className="h-14 px-10 text-lg bg-bliss-coral hover:bg-bliss-coral/80 text-white font-semibold rounded-xl transition-all hover:scale-[1.02] active:scale-[0.98]">
                                Iniciar conversación
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </Button>
                        </Link>
                    </motion.div>
                </div>
            </section>
            </div>{/* end particle rain container */}
        </div>
    )
}
