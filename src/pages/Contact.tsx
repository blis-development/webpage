import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { Mail, MapPin, Phone, Send, CheckCircle2, Loader2, ArrowUpRight } from "lucide-react"
import { useState } from "react"
import { supabase } from "@/lib/supabase"

export function Contact() {
    const [loading, setLoading] = useState(false)
    const [success, setSuccess] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [form, setForm] = useState({ firstName: "", lastName: "", email: "", message: "" })

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setForm(prev => ({ ...prev, [e.target.id]: e.target.value }))
        setError(null)
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!form.firstName.trim() || !form.email.trim()) { setError("Nombre y email son requeridos."); return }
        setLoading(true); setError(null)
        const { error: insertError } = await supabase.from("contact_submissions").insert({
            first_name: form.firstName.trim(), last_name: form.lastName.trim() || null,
            email: form.email.trim(), message: form.message.trim() || null,
        })
        setLoading(false)
        if (insertError) { setError(insertError.message); return }
        setSuccess(true)
    }

    return (
        <div className="min-h-screen pt-28 px-4 pb-24">
            <div className="container mx-auto max-w-6xl">
                <div className="grid md:grid-cols-2 gap-16 md:gap-24">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                        <div className="flex items-center gap-3 mb-4">
                            <div className="h-px w-12 bg-bliss-coral" />
                            <span className="text-xs font-semibold text-bliss-coral uppercase tracking-[0.2em]">Contacto</span>
                        </div>
                        <h1 className="font-display text-5xl md:text-7xl font-bold text-primary mb-6">
                            Hablemos<span className="text-bliss-coral">.</span>
                        </h1>
                        <p className="text-lg text-muted-foreground mb-16 leading-relaxed max-w-md">
                            Sin pitch decks largos. Solo una conversación real sobre cómo los datos, la IA y la automatización pueden transformar tu negocio. Respondemos en menos de 24 horas.
                        </p>

                        <div className="space-y-8">
                            {[
                                { icon: Mail, label: "Email", value: "contacto@blissdata.com.mx", sub: "Respondemos en menos de 24 horas.", color: "bliss-coral" },
                                { icon: MapPin, label: "Oficina", value: "Ciudad de México, CDMX", sub: "Proyectos en todo México y LATAM.", color: "bliss-softBlue" },
                                { icon: Phone, label: "Teléfono", value: "+52 (55) 5417-8156", sub: "Lun-Vie de 9am a 6pm CST.", color: "bliss-amarillo" },
                            ].map((item, i) => (
                                <motion.div key={i} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }} className="flex items-start gap-4">
                                    <div className={`w-10 h-10 rounded-xl bg-${item.color}/10 flex items-center justify-center shrink-0`}>
                                        <item.icon className={`h-5 w-5 text-${item.color}`} />
                                    </div>
                                    <div>
                                        <h3 className="text-sm font-semibold text-primary">{item.label}</h3>
                                        <p className="text-muted-foreground text-sm">{item.value}</p>
                                        <p className="text-xs text-muted-foreground/60 mt-0.5">{item.sub}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        <div className="mt-12 pt-8 border-t border-white/[0.06]">
                            <p className="text-xs text-muted-foreground mb-3 uppercase tracking-widest font-semibold">Encuéntranos</p>
                            <div className="flex gap-3">
                                {[{ name: "LinkedIn", href: "https://linkedin.com" }, { name: "Twitter", href: "https://twitter.com" }].map(link => (
                                    <a key={link.name} href={link.href} target="_blank" rel="noopener noreferrer" className="px-4 py-2 rounded-xl text-xs font-medium text-muted-foreground bg-white/[0.04] border border-white/[0.06] hover:border-white/[0.12] hover:text-primary transition-all inline-flex items-center gap-1.5">
                                        {link.name} <ArrowUpRight className="h-3 w-3" />
                                    </a>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
                        <div className="gradient-border rounded-2xl p-8 md:p-10">
                            {success ? (
                                <div className="flex flex-col items-center justify-center py-16 text-center">
                                    <div className="w-14 h-14 rounded-full bg-green-500/10 flex items-center justify-center mb-6">
                                        <CheckCircle2 className="h-7 w-7 text-green-400" />
                                    </div>
                                    <h2 className="font-display text-2xl font-bold text-primary mb-2">Mensaje Enviado</h2>
                                    <p className="text-sm text-muted-foreground">Te responderemos en menos de 24 horas.</p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-5">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <label htmlFor="firstName" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Nombre *</label>
                                            <input id="firstName" type="text" className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] focus:border-bliss-coral/50 focus:outline-none focus:ring-1 focus:ring-bliss-coral/20 transition-all text-sm text-primary placeholder:text-muted-foreground/50" placeholder="María" value={form.firstName} onChange={handleChange} />
                                        </div>
                                        <div className="space-y-2">
                                            <label htmlFor="lastName" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Apellido</label>
                                            <input id="lastName" type="text" className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] focus:border-bliss-coral/50 focus:outline-none focus:ring-1 focus:ring-bliss-coral/20 transition-all text-sm text-primary placeholder:text-muted-foreground/50" placeholder="García" value={form.lastName} onChange={handleChange} />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label htmlFor="email" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Email *</label>
                                        <input id="email" type="email" className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] focus:border-bliss-coral/50 focus:outline-none focus:ring-1 focus:ring-bliss-coral/20 transition-all text-sm text-primary placeholder:text-muted-foreground/50" placeholder="maria@empresa.com" value={form.email} onChange={handleChange} />
                                    </div>
                                    <div className="space-y-2">
                                        <label htmlFor="message" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Mensaje</label>
                                        <textarea id="message" rows={5} className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] focus:border-bliss-coral/50 focus:outline-none focus:ring-1 focus:ring-bliss-coral/20 transition-all text-sm text-primary placeholder:text-muted-foreground/50 resize-none" placeholder="Cuéntanos sobre tu desafío..." value={form.message} onChange={handleChange} />
                                    </div>
                                    {error && <p className="text-sm text-red-400">{error}</p>}
                                    <Button type="submit" size="lg" className="w-full h-12 bg-bliss-coral hover:bg-bliss-coral/80 text-white font-semibold rounded-xl transition-all" disabled={loading}>
                                        {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Enviando...</> : <>Enviar Mensaje <Send className="ml-2 h-4 w-4" /></>}
                                    </Button>
                                </form>
                            )}
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    )
}
