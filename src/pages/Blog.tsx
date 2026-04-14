import { motion } from "framer-motion"
import { Calendar, Clock, ArrowRight, User } from "lucide-react"
import { Link } from "react-router-dom"
import { useState } from "react"
import { posts, categories } from "@/data/blog"
import { ArticleCover } from "@/components/ui/article-cover"

const fadeUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number] },
}

export function Blog() {
    const [activeCategory, setActiveCategory] = useState("Todos")

    const filtered = activeCategory === "Todos"
        ? posts
        : posts.filter(p => p.category === activeCategory)

    const [featured, ...rest] = filtered

    return (
        <div className="min-h-screen pt-28 pb-24 relative">
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-[10%] right-[-5%] w-[500px] h-[500px] bg-bliss-amarillo/[0.03] rounded-full blur-[150px]" />
                <div className="absolute bottom-[20%] left-[-5%] w-[500px] h-[500px] bg-bliss-softBlue/[0.03] rounded-full blur-[150px]" />
            </div>

            {/* ── Page header ── */}
            <div className="container mx-auto max-w-6xl px-4 relative z-10 mb-16">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="max-w-3xl"
                >
                    <div className="flex items-center gap-3 mb-4">
                        <div className="h-px w-12 bg-bliss-amarillo" />
                        <span className="text-xs font-semibold text-bliss-amarillo uppercase tracking-[0.2em]">Ideas</span>
                    </div>
                    <h1 className="font-display text-5xl md:text-7xl font-bold text-primary mb-6">
                        Pensando
                        <br />
                        <span className="text-gradient bg-gradient-to-r from-bliss-amarillo via-bliss-coral to-bliss-rosa">en voz alta.</span>
                    </h1>
                    <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
                        Reflexiones sobre agentes, modelos, infraestructura y el futuro del trabajo. Lo que estamos leyendo, construyendo y pensando en Bliss.
                    </p>
                </motion.div>

                <div className="flex flex-wrap gap-2 mt-10">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                                activeCategory === cat
                                    ? "bg-bliss-coral text-white"
                                    : "bg-white/[0.04] text-muted-foreground border border-white/[0.08] hover:border-white/[0.15] hover:text-primary"
                            }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            {filtered.length === 0 ? (
                <div className="container mx-auto max-w-6xl px-4 text-center py-24">
                    <p className="text-lg text-muted-foreground">No hay artículos en esta categoría aún.</p>
                </div>
            ) : (
                <>
                    {/* ── Featured post (first one) ── */}
                    {featured && (
                        <div className="container mx-auto max-w-6xl px-4 relative z-10 mb-20">
                            <Link to={`/blog/${featured.slug}`} className="block group">
                                <motion.article
                                    {...fadeUp}
                                    className="gradient-border rounded-3xl p-8 md:p-14 relative overflow-hidden hover:scale-[1.005] transition-transform duration-500"
                                >
                                    <div
                                        className="absolute inset-0 opacity-60 pointer-events-none"
                                        style={{
                                            background: `radial-gradient(ellipse at top right, ${featured.color}15 0%, transparent 65%)`,
                                        }}
                                    />
                                    <div className="grid md:grid-cols-12 gap-8 md:gap-12 items-center relative z-10">
                                        <div className="md:col-span-7">
                                            <div className="flex flex-wrap items-center gap-3 mb-6">
                                                <span
                                                    className="px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-[0.2em]"
                                                    style={{ backgroundColor: featured.color + "18", color: featured.color }}
                                                >
                                                    Destacado
                                                </span>
                                                <span className="text-xs text-muted-foreground uppercase tracking-wider">{featured.category}</span>
                                            </div>

                                            <h2 className="font-display text-3xl md:text-5xl font-bold text-primary mb-5 leading-[1.1] group-hover:opacity-90 transition-opacity">
                                                {featured.title}
                                            </h2>

                                            <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-8 max-w-xl">
                                                {featured.excerpt}
                                            </p>

                                            <div className="flex items-center justify-between pt-6 border-t border-white/[0.08]">
                                                <div className="flex items-center gap-5 text-xs text-muted-foreground">
                                                    <span className="flex items-center gap-1.5"><User className="h-3 w-3" /> {featured.author}</span>
                                                    <span className="flex items-center gap-1.5"><Calendar className="h-3 w-3" /> {featured.date}</span>
                                                    <span className="flex items-center gap-1.5"><Clock className="h-3 w-3" /> {featured.readTime}</span>
                                                </div>
                                                <span
                                                    className="flex items-center gap-2 text-sm font-semibold transition-transform group-hover:gap-3"
                                                    style={{ color: featured.color }}
                                                >
                                                    Leer <ArrowRight className="h-4 w-4" />
                                                </span>
                                            </div>
                                        </div>

                                        <div className="md:col-span-5 flex justify-center">
                                            <div
                                                className="w-full aspect-[5/4] rounded-2xl relative overflow-hidden border"
                                                style={{
                                                    backgroundColor: featured.color + "06",
                                                    borderColor: featured.color + "22",
                                                }}
                                            >
                                                <ArticleCover
                                                    slug={featured.slug}
                                                    color={featured.color}
                                                    className="absolute inset-0 w-full h-full"
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
                                                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-1.5">
                                                    {featured.tags.slice(0, 3).map(tag => (
                                                        <span
                                                            key={tag}
                                                            className="px-2 py-0.5 rounded-md text-[10px] font-medium border backdrop-blur-sm"
                                                            style={{
                                                                backgroundColor: featured.color + "18",
                                                                borderColor: featured.color + "30",
                                                                color: featured.color,
                                                            }}
                                                        >
                                                            {tag}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </motion.article>
                            </Link>
                        </div>
                    )}

                    {/* ── Rest of posts ── */}
                    {rest.length > 0 && (
                        <div className="container mx-auto max-w-6xl px-4 relative z-10">
                            <motion.div {...fadeUp} className="flex items-center gap-3 mb-8">
                                <div className="h-px flex-1 bg-white/[0.08]" />
                                <span className="text-xs font-semibold text-white/50 uppercase tracking-[0.2em]">Más lecturas</span>
                                <div className="h-px flex-1 bg-white/[0.08]" />
                            </motion.div>

                            <div className="grid md:grid-cols-2 gap-4">
                                {rest.map((post, i) => (
                                    <Link key={post.id} to={`/blog/${post.slug}`} className="block group">
                                        <motion.article
                                            {...fadeUp}
                                            transition={{ ...fadeUp.transition, delay: i * 0.08 }}
                                            className="gradient-border rounded-2xl overflow-hidden h-full relative hover:scale-[1.01] transition-transform duration-300"
                                        >
                                            {/* Cover image */}
                                            <div
                                                className="relative w-full aspect-[16/8] overflow-hidden border-b"
                                                style={{
                                                    backgroundColor: post.color + "06",
                                                    borderColor: post.color + "20",
                                                }}
                                            >
                                                <ArticleCover
                                                    slug={post.slug}
                                                    color={post.color}
                                                    className="absolute inset-0 w-full h-full"
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-t from-card/80 via-transparent to-transparent" />
                                                <span
                                                    className="absolute top-4 left-4 text-[10px] font-bold uppercase tracking-[0.2em] px-2.5 py-1 rounded-md backdrop-blur-sm border"
                                                    style={{
                                                        backgroundColor: post.color + "18",
                                                        borderColor: post.color + "30",
                                                        color: post.color,
                                                    }}
                                                >
                                                    {post.category}
                                                </span>
                                            </div>

                                            <div className="p-8">
                                                <div
                                                    className="absolute top-0 right-0 w-48 h-48 rounded-full blur-[80px] pointer-events-none transition-all duration-500"
                                                    style={{ backgroundColor: post.color + "0C" }}
                                                />

                                                <h3 className="font-display text-xl md:text-2xl font-bold text-primary mb-3 leading-tight group-hover:opacity-90 transition-opacity">
                                                    {post.title}
                                                </h3>

                                                <p className="text-sm text-muted-foreground leading-relaxed mb-6 line-clamp-3">
                                                    {post.excerpt}
                                                </p>

                                                <div className="flex items-center justify-between pt-5 border-t border-white/[0.08]">
                                                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                                                        <span>{post.author}</span>
                                                        <span className="h-1 w-1 rounded-full bg-white/20" />
                                                        <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {post.readTime}</span>
                                                    </div>
                                                    <span className="flex items-center gap-1 text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: post.color }}>
                                                        Leer <ArrowRight className="h-3 w-3" />
                                                    </span>
                                                </div>
                                            </div>
                                        </motion.article>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}
                </>
            )}
        </div>
    )
}
