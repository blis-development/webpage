import { useState } from "react"
import { useAuth } from "@/context/AuthContext"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { Loader2 } from "lucide-react"

export function Login() {
    const [email, setEmail] = useState("")
    const [loading, setLoading] = useState(false)
    const { login } = useAuth()

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (email) {
            try { setLoading(true); await login(email) }
            catch (error) { console.error(error); alert("Error al iniciar sesión") }
            finally { setLoading(false) }
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center relative overflow-hidden px-4">
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-[30%] left-[20%] w-[400px] h-[400px] bg-bliss-coral/5 rounded-full blur-[150px]" />
                <div className="absolute bottom-[20%] right-[20%] w-[300px] h-[300px] bg-bliss-softBlue/5 rounded-full blur-[120px]" />
            </div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="w-full max-w-md gradient-border rounded-2xl p-8 md:p-10 relative z-10">
                <div className="text-center mb-8">
                    <h1 className="font-display text-3xl font-bold text-primary mb-2">bliss<span className="text-bliss-coral">.</span></h1>
                    <p className="text-sm text-muted-foreground">Ingresa tu email para recibir un enlace mágico de acceso.</p>
                </div>
                <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="space-y-2">
                        <label htmlFor="email" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Email</label>
                        <input id="email" type="email" placeholder="admin@bliss.com" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] focus:border-bliss-coral/50 focus:outline-none focus:ring-1 focus:ring-bliss-coral/20 transition-all text-sm text-primary placeholder:text-muted-foreground/50" />
                    </div>
                    <Button type="submit" className="w-full h-12 bg-bliss-coral hover:bg-bliss-coral/80 text-white font-semibold rounded-xl" disabled={loading}>
                        {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Enviando...</> : "Enviar Enlace Mágico"}
                    </Button>
                </form>
            </motion.div>
        </div>
    )
}
