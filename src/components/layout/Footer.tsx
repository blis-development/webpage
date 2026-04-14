import { Link } from "react-router-dom"
import { ArrowUpRight } from "lucide-react"

export function Footer() {
    return (
        <footer className="border-t border-white/[0.06] mt-0">
            <div className="container mx-auto px-4 py-16">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
                    <div className="md:col-span-5 space-y-4">
                        <h3 className="text-2xl font-display font-bold text-primary">
                            bliss<span className="text-bliss-coral">.</span>
                        </h3>
                        <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">
                            Socio estratégico para organizaciones que buscan transformar su negocio mediante datos, inteligencia artificial y automatización. Hechos en México, 2021.
                        </p>
                    </div>

                    <div className="md:col-span-2">
                        <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-4">Navegar</h4>
                        <ul className="space-y-3 text-sm">
                            <li><Link to="/projects" className="text-muted-foreground hover:text-primary transition-colors">Proyectos</Link></li>
                            <li><Link to="/equipo" className="text-muted-foreground hover:text-primary transition-colors">Equipo</Link></li>
                            <li><Link to="/blog" className="text-muted-foreground hover:text-primary transition-colors">Ideas</Link></li>
                            <li><Link to="/contact" className="text-muted-foreground hover:text-primary transition-colors">Contacto</Link></li>
                        </ul>
                    </div>

                    <div className="md:col-span-2">
                        <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-4">Servicios</h4>
                        <ul className="space-y-3 text-sm">
                            <li><Link to="/projects" className="text-muted-foreground hover:text-primary transition-colors">Diagnóstico</Link></li>
                            <li><Link to="/projects" className="text-muted-foreground hover:text-primary transition-colors">Proyectos IA</Link></li>
                            <li><Link to="/projects" className="text-muted-foreground hover:text-primary transition-colors">Capacitaciones</Link></li>
                        </ul>
                    </div>

                    <div className="md:col-span-3">
                        <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-4">Contacto</h4>
                        <ul className="space-y-3 text-sm">
                            <li>
                                <a href="mailto:contacto@blissdata.com.mx" className="text-muted-foreground hover:text-primary transition-colors">
                                    contacto@blissdata.com.mx
                                </a>
                            </li>
                            <li>
                                <a href="tel:+525554178156" className="text-muted-foreground hover:text-primary transition-colors">
                                    +52 (55) 5417-8156
                                </a>
                            </li>
                            <li>
                                <a href="https://blissdata.com.mx" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-1">
                                    blissdata.com.mx <ArrowUpRight className="h-3 w-3" />
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-16 pt-8 border-t border-white/[0.06] flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-muted-foreground">&copy; {new Date().getFullYear()} Bliss. Todos los derechos reservados.</p>
                    <p className="text-xs text-muted-foreground">Ciudad de México &middot; Alcance Global</p>
                </div>
            </div>
        </footer>
    )
}
