import { useParams, Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react"
import { motion } from "framer-motion"
import { projects } from "@/data/projects"

const fadeUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number] },
}

export function ProjectDetails() {
    const { id } = useParams()
    const project = projects.find(p => p.id === id)
    const currentIdx = projects.findIndex(p => p.id === id)
    const nextProject = currentIdx >= 0 ? projects[(currentIdx + 1) % projects.length] : null

    if (!project) {
        return (
            <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-4">
                <h2 className="font-display text-3xl font-bold text-primary mb-4">Proyecto No Encontrado</h2>
                <p className="text-muted-foreground mb-8">El proyecto que buscas no existe.</p>
                <Link to="/projects">
                    <Button className="bg-bliss-coral hover:bg-bliss-coral/80 text-white rounded-xl">
                        Volver a Proyectos
                    </Button>
                </Link>
            </div>
        )
    }

    const Icon = project.icon

    return (
        <div className="min-h-screen pt-28 pb-24 px-4 relative">
            {/* Ambient backgrounds */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div
                    className="absolute top-[10%] right-[-10%] w-[700px] h-[700px] rounded-full blur-[180px]"
                    style={{ backgroundColor: project.color + "08" }}
                />
                <div
                    className="absolute bottom-[20%] left-[-10%] w-[500px] h-[500px] rounded-full blur-[150px]"
                    style={{ backgroundColor: project.color + "06" }}
                />
            </div>

            <div className="container mx-auto max-w-6xl relative z-10">
                {/* Breadcrumb */}
                <Link to="/projects" className="inline-block mb-10">
                    <span className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                        <ArrowLeft className="h-4 w-4" /> Volver a Proyectos
                    </span>
                </Link>

                {/* ── Hero ── */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mb-16"
                >
                    <div className="flex flex-wrap items-center gap-3 mb-6">
                        <span
                            className="px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-[0.2em]"
                            style={{ backgroundColor: project.color + "15", color: project.color }}
                        >
                            {project.client}
                        </span>
                        <span className="text-xs text-muted-foreground uppercase tracking-wider">{project.category}</span>
                        <span className="h-1 w-1 rounded-full bg-white/20" />
                        <span className="text-xs text-muted-foreground">{project.year}</span>
                    </div>

                    <h1 className="font-display text-4xl md:text-6xl font-bold text-primary mb-6 leading-[1.05] max-w-4xl">
                        {project.title}
                    </h1>

                    <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
                        {project.excerpt}
                    </p>
                </motion.div>

                {/* Headline metric banner */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="gradient-border rounded-3xl p-10 md:p-16 mb-16 relative overflow-hidden"
                >
                    <div
                        className="absolute inset-0 opacity-50"
                        style={{
                            background: `radial-gradient(ellipse at center, ${project.color}14 0%, transparent 70%)`,
                        }}
                    />
                    <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                        <div>
                            <span className="text-xs uppercase tracking-[0.25em] text-white/50 font-semibold mb-4 block">
                                Impacto principal
                            </span>
                            <div
                                className="font-display text-7xl md:text-9xl font-black leading-none mb-3"
                                style={{ color: project.color }}
                            >
                                {project.headline}
                            </div>
                            <p className="text-lg text-white/70 uppercase tracking-wider font-semibold">
                                {project.headlineSub}
                            </p>
                        </div>
                        <div
                            className="w-20 h-20 md:w-28 md:h-28 rounded-3xl flex items-center justify-center"
                            style={{
                                backgroundColor: project.color + "18",
                                boxShadow: `inset 0 0 0 1px ${project.color}35`,
                            }}
                        >
                            <Icon className="h-10 w-10 md:h-14 md:w-14" style={{ color: project.color }} />
                        </div>
                    </div>
                </motion.div>

                {/* ── Content grid ── */}
                <div className="grid md:grid-cols-3 gap-12 mb-16">
                    {/* Main content */}
                    <div className="md:col-span-2 space-y-14">
                        {/* Challenge */}
                        <motion.section {...fadeUp}>
                            <div className="flex items-center gap-3 mb-4">
                                <div className="h-px w-10 bg-bliss-coral" />
                                <span className="text-xs font-semibold text-bliss-coral uppercase tracking-[0.2em]">El Reto</span>
                            </div>
                            <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-5">
                                La situación antes de Bliss
                            </h2>
                            <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
                                {project.challenge}
                            </p>
                        </motion.section>

                        {/* Approach */}
                        <motion.section {...fadeUp}>
                            <div className="flex items-center gap-3 mb-4">
                                <div className="h-px w-10 bg-bliss-softBlue" />
                                <span className="text-xs font-semibold text-bliss-softBlue uppercase tracking-[0.2em]">Enfoque</span>
                            </div>
                            <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-5">
                                Cómo abordamos el problema
                            </h2>
                            <ul className="space-y-3">
                                {project.approach.map((step, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <div
                                            className="w-5 h-5 rounded-md flex items-center justify-center shrink-0 mt-0.5"
                                            style={{ backgroundColor: project.color + "20" }}
                                        >
                                            <Check className="h-3 w-3" style={{ color: project.color }} />
                                        </div>
                                        <span className="text-muted-foreground leading-relaxed">{step}</span>
                                    </li>
                                ))}
                            </ul>
                        </motion.section>

                        {/* Solution */}
                        <motion.section {...fadeUp}>
                            <div className="flex items-center gap-3 mb-4">
                                <div className="h-px w-10 bg-bliss-amarillo" />
                                <span className="text-xs font-semibold text-bliss-amarillo uppercase tracking-[0.2em]">La Solución</span>
                            </div>
                            <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-5">
                                Qué construimos
                            </h2>
                            <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
                                {project.solution}
                            </p>
                        </motion.section>

                        {/* Outcome */}
                        <motion.section {...fadeUp}>
                            <div className="flex items-center gap-3 mb-4">
                                <div className="h-px w-10 bg-bliss-rosa" />
                                <span className="text-xs font-semibold text-bliss-rosa uppercase tracking-[0.2em]">El Resultado</span>
                            </div>
                            <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-5">
                                Impacto en el negocio
                            </h2>
                            <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
                                {project.outcome}
                            </p>
                        </motion.section>
                    </div>

                    {/* Sidebar */}
                    <aside>
                        <motion.div {...fadeUp} className="gradient-border rounded-2xl p-7 sticky top-28">
                            {/* Metrics */}
                            <div className="mb-8">
                                <h3 className="text-xs font-semibold text-white/50 uppercase tracking-[0.2em] mb-4">
                                    Métricas clave
                                </h3>
                                <div className="space-y-5">
                                    {project.metrics.map((m, i) => (
                                        <div key={i} className="border-b border-white/[0.06] pb-4 last:border-0 last:pb-0">
                                            <div
                                                className="font-display text-xl font-bold mb-1"
                                                style={{ color: project.color }}
                                            >
                                                {m.value}
                                            </div>
                                            <div className="text-xs text-white/50">{m.label}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Technologies */}
                            <div className="mb-8">
                                <h3 className="text-xs font-semibold text-white/50 uppercase tracking-[0.2em] mb-3">
                                    Tecnologías
                                </h3>
                                <div className="flex flex-wrap gap-1.5">
                                    {project.technologies.map(tech => (
                                        <span
                                            key={tech}
                                            className="px-2.5 py-1 rounded-md text-[11px] font-medium bg-white/[0.04] border border-white/[0.08] text-white/65"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Meta */}
                            <div className="space-y-4 pt-6 border-t border-white/[0.08]">
                                <div>
                                    <div className="text-[10px] font-semibold text-white/45 uppercase tracking-widest mb-1">Cliente</div>
                                    <div className="text-sm text-white/85 font-medium">{project.clientFull}</div>
                                </div>
                                <div>
                                    <div className="text-[10px] font-semibold text-white/45 uppercase tracking-widest mb-1">Industria</div>
                                    <div className="text-sm text-white/85 font-medium">{project.industry}</div>
                                </div>
                                <div>
                                    <div className="text-[10px] font-semibold text-white/45 uppercase tracking-widest mb-1">Duración</div>
                                    <div className="text-sm text-white/85 font-medium">{project.duration}</div>
                                </div>
                                <div>
                                    <div className="text-[10px] font-semibold text-white/45 uppercase tracking-widest mb-1">Equipo</div>
                                    <div className="text-sm text-white/85 font-medium">{project.teamSize}</div>
                                </div>
                            </div>
                        </motion.div>
                    </aside>
                </div>

                {/* ── CTA + Next project ── */}
                <div className="grid md:grid-cols-2 gap-4">
                    {/* CTA */}
                    <motion.div {...fadeUp} className="gradient-border rounded-2xl p-8 relative overflow-hidden">
                        <div className="absolute inset-0 bg-bliss-coral/[0.03] pointer-events-none" />
                        <div className="relative z-10">
                            <span className="text-xs font-semibold text-bliss-coral uppercase tracking-[0.2em] mb-3 block">
                                ¿Te inspira este caso?
                            </span>
                            <h3 className="font-display text-2xl font-bold text-white mb-3">
                                Hablemos de tu reto
                            </h3>
                            <p className="text-sm text-white/55 mb-6 leading-relaxed">
                                Cada proyecto empieza con una conversación. Contanos qué está pasando y te decimos si podemos ayudar.
                            </p>
                            <Link to="/contact">
                                <Button className="bg-bliss-coral hover:bg-bliss-coral/80 text-white rounded-xl">
                                    Agendar diagnóstico <ArrowRight className="ml-2 h-4 w-4" />
                                </Button>
                            </Link>
                        </div>
                    </motion.div>

                    {/* Next project */}
                    {nextProject && (
                        <Link to={`/projects/${nextProject.id}`} className="block group">
                            <motion.div
                                {...fadeUp}
                                className="gradient-border rounded-2xl p-8 h-full relative overflow-hidden hover:scale-[1.01] transition-transform duration-300"
                            >
                                <div
                                    className="absolute top-0 right-0 w-48 h-48 rounded-full blur-[80px] transition-all duration-500"
                                    style={{ backgroundColor: nextProject.color + "10" }}
                                />
                                <div className="relative z-10">
                                    <span className="text-xs font-semibold text-white/50 uppercase tracking-[0.2em] mb-3 block">
                                        Siguiente caso
                                    </span>
                                    <div className="flex items-center gap-2 mb-3">
                                        <span
                                            className="text-xs font-bold tracking-[0.2em] uppercase"
                                            style={{ color: nextProject.color }}
                                        >
                                            {nextProject.client}
                                        </span>
                                    </div>
                                    <h3 className="font-display text-2xl font-bold text-white mb-3 leading-tight">
                                        {nextProject.title}
                                    </h3>
                                    <span className="flex items-center gap-2 text-sm font-semibold" style={{ color: nextProject.color }}>
                                        Ver caso <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                    </span>
                                </div>
                            </motion.div>
                        </Link>
                    )}
                </div>
            </div>
        </div>
    )
}
