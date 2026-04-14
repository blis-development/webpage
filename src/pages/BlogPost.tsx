import { useParams, Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { ArrowLeft, ArrowUpRight, Calendar, Clock, User, Share2 } from "lucide-react"
import { motion } from "framer-motion"
import { posts } from "@/data/blog"
import { ArticleCover } from "@/components/ui/article-cover"

export function BlogPost() {
    const { id } = useParams()
    const post = posts.find(p => p.slug === id)
    const currentIdx = posts.findIndex(p => p.slug === id)
    const nextPost = currentIdx >= 0 ? posts[(currentIdx + 1) % posts.length] : null

    if (!post) {
        return (
            <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-4">
                <h2 className="font-display text-3xl font-bold text-primary mb-4">Artículo No Encontrado</h2>
                <p className="text-muted-foreground mb-8">El artículo que buscas no existe.</p>
                <Link to="/blog">
                    <Button className="bg-bliss-coral hover:bg-bliss-coral/80 text-white rounded-xl">
                        Volver a Ideas
                    </Button>
                </Link>
            </div>
        )
    }

    const Icon = post.icon

    return (
        <div className="min-h-screen pt-28 pb-24 relative">
            {/* Ambient backgrounds */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div
                    className="absolute top-[10%] right-[-10%] w-[700px] h-[700px] rounded-full blur-[180px]"
                    style={{ backgroundColor: post.color + "08" }}
                />
                <div
                    className="absolute bottom-[20%] left-[-10%] w-[500px] h-[500px] rounded-full blur-[150px]"
                    style={{ backgroundColor: post.color + "06" }}
                />
            </div>

            <div className="container mx-auto max-w-4xl px-4 relative z-10">
                <Link to="/blog" className="inline-block mb-10">
                    <span className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                        <ArrowLeft className="h-4 w-4" /> Volver a Ideas
                    </span>
                </Link>

                {/* ── Hero ── */}
                <motion.header
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mb-12"
                >
                    <div className="flex flex-wrap items-center gap-3 mb-6">
                        <span
                            className="px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-[0.2em]"
                            style={{ backgroundColor: post.color + "18", color: post.color }}
                        >
                            {post.category}
                        </span>
                        <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                            <Calendar className="h-3 w-3" /> {post.date}
                        </span>
                        <span className="h-1 w-1 rounded-full bg-white/20" />
                        <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                            <Clock className="h-3 w-3" /> {post.readTime}
                        </span>
                    </div>

                    <h1 className="font-display text-4xl md:text-6xl font-bold text-primary mb-8 leading-[1.05]">
                        {post.title}
                    </h1>

                    <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl">
                        {post.excerpt}
                    </p>
                </motion.header>

                {/* ── Cover visual ── */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="gradient-border rounded-3xl mb-14 relative overflow-hidden aspect-[2/1]"
                >
                    <ArticleCover
                        slug={post.slug}
                        color={post.color}
                        className="absolute inset-0 w-full h-full"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />

                    <div
                        className="absolute top-8 left-8 w-12 h-12 rounded-2xl flex items-center justify-center backdrop-blur-md"
                        style={{
                            backgroundColor: post.color + "20",
                            boxShadow: `inset 0 0 0 1px ${post.color}40`,
                        }}
                    >
                        <Icon className="h-5 w-5" style={{ color: post.color }} />
                    </div>
                    <div className="absolute bottom-6 right-8 flex flex-wrap gap-2 max-w-sm justify-end">
                        {post.tags.slice(0, 4).map(tag => (
                            <span
                                key={tag}
                                className="px-2.5 py-1 rounded-md text-[11px] font-medium border backdrop-blur-sm"
                                style={{
                                    backgroundColor: post.color + "20",
                                    borderColor: post.color + "35",
                                    color: post.color,
                                }}
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                </motion.div>

                {/* ── Author bar ── */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="flex items-center justify-between border-y border-white/[0.08] py-5 mb-14"
                >
                    <div className="flex items-center gap-4">
                        <div
                            className="h-11 w-11 rounded-full"
                            style={{
                                background: `linear-gradient(135deg, ${post.color}35, ${post.color}10)`,
                                boxShadow: `inset 0 0 0 1px ${post.color}25`,
                            }}
                        />
                        <div>
                            <div className="flex items-center gap-2">
                                <User className="h-3 w-3 text-muted-foreground" />
                                <p className="text-sm font-semibold text-primary">{post.author}</p>
                            </div>
                            <p className="text-[11px] text-muted-foreground mt-0.5">{post.authorRole} · Bliss</p>
                        </div>
                    </div>
                    <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary">
                        <Share2 className="h-4 w-4" />
                    </Button>
                </motion.div>

                {/* ── Article content ── */}
                <motion.article
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="prose prose-invert prose-lg max-w-none
                        prose-headings:font-display prose-headings:text-primary prose-headings:font-bold
                        prose-h2:text-3xl prose-h2:mt-14 prose-h2:mb-6
                        prose-p:text-white/70 prose-p:leading-relaxed
                        prose-strong:text-white prose-strong:font-semibold
                        prose-em:text-white/85
                        prose-ul:text-white/70 prose-li:marker:text-bliss-coral
                        prose-a:text-bliss-coral prose-a:no-underline hover:prose-a:underline
                        prose-blockquote:border-l-2 prose-blockquote:border-bliss-coral prose-blockquote:bg-white/[0.02] prose-blockquote:py-4 prose-blockquote:px-6 prose-blockquote:rounded-r-xl prose-blockquote:not-italic prose-blockquote:text-white/85 prose-blockquote:text-xl prose-blockquote:font-display prose-blockquote:font-medium"
                    dangerouslySetInnerHTML={{ __html: post.content }}
                />

                {/* ── Tags + Next ── */}
                <div className="mt-16 pt-10 border-t border-white/[0.08]">
                    <div className="mb-10">
                        <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40 mb-3">
                            Temas
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {post.tags.map(tag => (
                                <span
                                    key={tag}
                                    className="px-3 py-1 rounded-md text-xs font-medium bg-white/[0.04] border border-white/[0.08] text-white/65"
                                >
                                    #{tag}
                                </span>
                            ))}
                        </div>
                    </div>

                    {nextPost && (
                        <Link to={`/blog/${nextPost.slug}`} className="block group">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="gradient-border rounded-2xl p-8 relative overflow-hidden hover:scale-[1.005] transition-transform duration-300"
                            >
                                <div
                                    className="absolute top-0 right-0 w-56 h-56 rounded-full blur-[90px] transition-all duration-500"
                                    style={{ backgroundColor: nextPost.color + "0E" }}
                                />
                                <div className="relative z-10">
                                    <span className="text-xs font-semibold text-white/50 uppercase tracking-[0.2em] mb-3 block">
                                        Siguiente artículo
                                    </span>
                                    <div className="flex items-start justify-between gap-6">
                                        <div className="flex-1">
                                            <h3 className="font-display text-xl md:text-2xl font-bold text-white mb-2 leading-tight">
                                                {nextPost.title}
                                            </h3>
                                            <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2 mb-3">
                                                {nextPost.excerpt}
                                            </p>
                                            <span className="flex items-center gap-2 text-sm font-semibold" style={{ color: nextPost.color }}>
                                                Leer <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                            </span>
                                        </div>
                                        <div
                                            className="w-16 h-16 rounded-2xl flex items-center justify-center shrink-0"
                                            style={{
                                                backgroundColor: nextPost.color + "15",
                                                boxShadow: `inset 0 0 0 1px ${nextPost.color}30`,
                                            }}
                                        >
                                            <nextPost.icon className="h-7 w-7" style={{ color: nextPost.color }} />
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </Link>
                    )}
                </div>
            </div>
        </div>
    )
}
