import { Button } from "@/components/ui/button"
import { Link, useLocation } from "react-router-dom"
import { Menu, X } from "lucide-react"
import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useAuth } from "@/context/AuthContext"
import blissIcon from "@/assets/internal-logos/icon-bliss.png"

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)
    const { isAuthenticated } = useAuth()
    const location = useLocation()

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20)
        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    const navLinks = [
        { to: "/projects", label: "Proyectos" },
        { to: "/equipo", label: "Equipo" },
        { to: "/blog", label: "Ideas" },
        { to: "/contact", label: "Contacto" },
    ]

    return (
        <motion.nav
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="fixed top-0 left-0 right-0 z-50 px-4 pt-4"
        >
            <div className={`mx-auto max-w-5xl rounded-2xl transition-all duration-500 relative overflow-hidden ${
                scrolled ? "shadow-2xl shadow-black/40" : ""
            }`}>
                <div className={`absolute inset-0 transition-all duration-500 ${
                    scrolled
                        ? "bg-[hsl(230,12%,10%)]/80 backdrop-blur-2xl"
                        : "bg-white/[0.04] backdrop-blur-xl"
                }`} />

                <div className="absolute top-0 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

                <div className={`absolute bottom-0 left-[20%] right-[20%] h-px transition-opacity duration-500 ${scrolled ? "opacity-100" : "opacity-50"}`}>
                    <div className="w-full h-full bg-gradient-to-r from-transparent via-bliss-coral/60 to-transparent" />
                </div>
                <div className={`absolute -bottom-4 left-[25%] right-[25%] h-8 blur-xl transition-opacity duration-500 ${scrolled ? "opacity-100" : "opacity-40"}`}>
                    <div className="w-full h-full bg-gradient-to-r from-transparent via-bliss-coral/15 to-transparent" />
                </div>

                <div className="absolute inset-0 rounded-2xl border border-white/[0.12] pointer-events-none" />

                <div className="flex h-14 items-center justify-between px-6 relative z-10">
                    <Link to="/" className="flex items-center gap-2.5">
                        <img
                            src={blissIcon}
                            alt="Bliss"
                            className="h-7 w-auto"
                        />
                        <span className="text-lg font-display font-bold text-primary tracking-tight">
                            bliss
                        </span>
                    </Link>

                    <div className="hidden md:flex items-center gap-0.5 bg-white/[0.08] border border-white/[0.1] rounded-xl p-1">
                        {navLinks.map(link => (
                            <Link
                                key={link.to}
                                to={link.to}
                                className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all duration-300 ${
                                    location.pathname.startsWith(link.to)
                                        ? "text-white bg-white/[0.15] border border-white/[0.1] shadow-sm"
                                        : "text-white/75 hover:text-white border border-transparent"
                                }`}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>

                    <div className="flex items-center gap-3">
                        {isAuthenticated && (
                            <Link to="/dashboard" className="hidden md:block">
                                <span className="text-sm text-white/55 hover:text-white/80 transition-colors cursor-pointer">Panel</span>
                            </Link>
                        )}
                        <Link to="/contact" className="hidden md:block">
                            <Button size="sm" className="h-8 px-5 text-xs font-semibold bg-gradient-to-r from-bliss-coral to-bliss-rosa hover:opacity-90 text-white rounded-lg shadow-lg shadow-bliss-coral/20 transition-all hover:shadow-bliss-coral/30 hover:scale-[1.02] active:scale-[0.98]">
                                Hablemos
                            </Button>
                        </Link>
                        <button
                            className="md:hidden text-white/70"
                            onClick={() => setIsOpen(!isOpen)}
                        >
                            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                        </button>
                    </div>
                </div>
            </div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.98 }}
                        transition={{ duration: 0.2 }}
                        className="md:hidden mx-auto max-w-5xl mt-2 rounded-2xl bg-[hsl(230,12%,11%)]/90 backdrop-blur-2xl shadow-2xl shadow-black/40 overflow-hidden border border-white/[0.08]"
                    >
                        <div className="p-4 flex flex-col gap-1">
                            {navLinks.map(link => (
                                <Link
                                    key={link.to}
                                    to={link.to}
                                    className={`px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                                        location.pathname.startsWith(link.to)
                                            ? "text-white bg-white/[0.08]"
                                            : "text-white/50 hover:text-white/80"
                                    }`}
                                    onClick={() => setIsOpen(false)}
                                >
                                    {link.label}
                                </Link>
                            ))}
                            {isAuthenticated ? (
                                <Link to="/dashboard" className="px-4 py-3 rounded-xl text-sm font-medium text-white/50 hover:text-white/80" onClick={() => setIsOpen(false)}>Panel</Link>
                            ) : (
                                <Link to="/login" className="px-4 py-3 rounded-xl text-sm font-medium text-white/50 hover:text-white/80" onClick={() => setIsOpen(false)}>Iniciar Sesión</Link>
                            )}
                            <Link to="/contact" onClick={() => setIsOpen(false)} className="mt-2">
                                <Button size="sm" className="w-full bg-gradient-to-r from-bliss-coral to-bliss-rosa text-white rounded-xl">Hablemos</Button>
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    )
}
