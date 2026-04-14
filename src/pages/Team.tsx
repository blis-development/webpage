import { motion } from "framer-motion"
import { Linkedin, Mail } from "lucide-react"
import joseImg from "@/assets/founders/joseincera.jpg"
import santiagoImg from "@/assets/founders/santiago.jpg"
import jacoboImg from "@/assets/founders/jacobo.jpeg"
import imanolImg from "@/assets/founders/imanol.jpeg"

const fadeUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number] },
}

const team = [
    {
        name: "José Incera",
        role: "Estratega en Data Science & Ventas",
        bio: "Estratega en ciencia de datos y ventas. Experiencia en startups como Rappi, Cornershop y Uber. Experto en modelos de clasificación y segmentación, además de capacitación de equipos en herramientas de datos.",
        certs: "Certificaciones en IA, ML, Engineering, Advanced Analytics",
        tags: ["Data Science", "AI", "Vibe Coding", "Product"],
        color: "#A3D4FF",
        img: joseImg,
        linkedin: "https://www.linkedin.com/in/jose-manuel-incera-rosas-6b660398/",
        email: "jose.i@blissdata.com.mx",
    },
    {
        name: "Santiago Novoa",
        role: "Visionario en IA",
        bio: "Actuario y visionario en inteligencia artificial. Experiencia en startups y scaleups (Uber) transformando datos en herramientas productivas. Especialista en simplificar problemas complejos para construir activos de datos valiosos.",
        certs: "Certificaciones en AI, ML, Engineering, Advanced Analytics",
        tags: ["AI", "ML", "Engineering"],
        color: "#FF9980",
        img: santiagoImg,
        linkedin: "https://www.linkedin.com/in/santiago-novoa-perez-995862140/",
        email: "santiago@blissdata.com.mx",
    },
    {
        name: "Jacobo Calderón",
        role: "Arquitecto de Datos",
        bio: "Arquitecto de datos y apasionado por la automatización. Experto en diseño e implementación de arquitecturas de datos a gran escala y soluciones en la nube. Lideró el lanzamiento del primer banco digital con licencia completa en México.",
        certs: "Certificaciones: Data Engineering, Data Analytics, App Development",
        tags: ["Cloud", "Data Engineering", "AI Engineering"],
        color: "#FFE873",
        img: jacoboImg,
        linkedin: "https://www.linkedin.com/in/jacobo-calderon/",
        email: "jacobo@blissdata.com.mx",
    },
    {
        name: "Imanol García Urtiaga",
        role: "Especialista en LLMs",
        bio: "Especialista en LLMs y estrategias con AI, con foco en desarrollo de soluciones agénticas, diseño de agentes conversacionales y automatizaciones end-to-end —con o sin intervención humana. Experto en arquitecturas de datos a gran escala y soluciones en la nube.",
        certs: "Certificaciones: Data Engineering, Data Analytics, App Development",
        tags: ["LLMs", "Agentic Architectures", "AI Engineering"],
        color: "#E1006F",
        img: imanolImg,
        linkedin: "https://www.linkedin.com/in/imanol-garcia-urtiaga/",
        email: "imanol.gu@blissdata.com.mx",
    },
]

export function Team() {
    return (
        <div className="min-h-screen pt-28 px-4 pb-24 relative">
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-[10%] left-[5%] w-[500px] h-[500px] bg-bliss-coral/[0.03] rounded-full blur-[150px]" />
                <div className="absolute bottom-[10%] right-[5%] w-[500px] h-[500px] bg-bliss-softBlue/[0.03] rounded-full blur-[150px]" />
            </div>

            <div className="container mx-auto max-w-6xl relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mb-20 max-w-3xl"
                >
                    <div className="flex items-center gap-3 mb-4">
                        <div className="h-px w-12 bg-bliss-coral" />
                        <span className="text-xs font-semibold text-bliss-coral uppercase tracking-[0.2em]">Nuestro Equipo</span>
                    </div>
                    <h1 className="font-display text-5xl md:text-7xl font-bold text-primary mb-6">
                        Los humanos detrás
                        <br />
                        <span className="text-gradient bg-gradient-to-r from-bliss-coral to-bliss-amarillo">de cada proyecto.</span>
                    </h1>
                    <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
                        Ciencia de datos, inteligencia artificial, arquitectura digital y automatización. Experiencia construyendo en startups y scaleups como Uber, Rappi, Cornershop y el primer banco digital con licencia completa en México.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-6">
                    {team.map((person, i) => (
                        <motion.div
                            key={i}
                            {...fadeUp}
                            transition={{ ...fadeUp.transition, delay: i * 0.1 }}
                            className="gradient-border rounded-2xl p-8 relative overflow-hidden group"
                        >
                            <div
                                className="absolute top-0 right-0 w-64 h-64 rounded-full blur-[80px] transition-all duration-700 group-hover:opacity-100 opacity-60"
                                style={{ backgroundColor: person.color + "0C" }}
                            />
                            <div className="relative z-10">
                                <div className="flex items-start gap-5 mb-6">
                                    <div
                                        className="w-20 h-20 rounded-full shrink-0 ring-2 overflow-hidden"
                                        style={{
                                            borderColor: person.color + "30",
                                            boxShadow: `0 0 40px ${person.color}25`,
                                        }}
                                    >
                                        <img
                                            src={person.img}
                                            alt={person.name}
                                            className="w-full h-full object-cover"
                                            style={{ filter: "saturate(0.95)" }}
                                        />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h3 className="font-display text-2xl font-bold text-white mb-1">{person.name}</h3>
                                        <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: person.color }}>
                                            {person.role}
                                        </p>
                                    </div>
                                    <div className="flex gap-2">
                                        <a
                                            href={person.linkedin}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={`LinkedIn de ${person.name}`}
                                            className="w-8 h-8 rounded-lg border border-white/[0.08] flex items-center justify-center text-white/45 hover:text-white hover:border-white/20 hover:bg-white/[0.04] transition-all"
                                        >
                                            <Linkedin className="h-4 w-4" />
                                        </a>
                                        <a
                                            href={`mailto:${person.email}`}
                                            aria-label={`Email de ${person.name}`}
                                            className="w-8 h-8 rounded-lg border border-white/[0.08] flex items-center justify-center text-white/45 hover:text-white hover:border-white/20 hover:bg-white/[0.04] transition-all"
                                        >
                                            <Mail className="h-4 w-4" />
                                        </a>
                                    </div>
                                </div>

                                <p className="text-sm text-white/60 leading-relaxed mb-5">{person.bio}</p>

                                <p className="text-[11px] text-white/40 italic mb-6">
                                    {person.certs}
                                </p>

                                <div className="flex flex-wrap gap-2">
                                    {person.tags.map(tag => (
                                        <span
                                            key={tag}
                                            className="px-2.5 py-1 rounded-md text-[11px] font-medium border"
                                            style={{
                                                backgroundColor: person.color + "0A",
                                                borderColor: person.color + "20",
                                                color: person.color,
                                            }}
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    {...fadeUp}
                    className="mt-20 text-center gradient-border rounded-2xl p-12 relative overflow-hidden"
                >
                    <div className="absolute inset-0 bg-bliss-coral/[0.02] pointer-events-none" />
                    <div className="relative z-10">
                        <h3 className="font-display text-2xl font-bold text-primary mb-4">¿Quieres conocernos?</h3>
                        <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                            Agenda una sesión inicial con el equipo. Sin compromiso.
                        </p>
                        <a href="/contact">
                            <button className="h-12 px-8 bg-bliss-coral hover:bg-bliss-coral/80 text-white font-semibold rounded-xl transition-all hover:scale-[1.02]">
                                Hablar con el equipo
                            </button>
                        </a>
                    </div>
                </motion.div>
            </div>
        </div>
    )
}
