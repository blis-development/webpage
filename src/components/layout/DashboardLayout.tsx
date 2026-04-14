import { Link, Outlet, useLocation, useNavigate } from "react-router-dom"
import { useAuth } from "@/context/AuthContext"
import { LayoutDashboard, PlusSquare, PenTool, LogOut, ArrowLeft } from "lucide-react"
import { useEffect } from "react"

export function DashboardLayout() {
    const { isAuthenticated, logout } = useAuth()
    const navigate = useNavigate()
    const location = useLocation()

    useEffect(() => {
        if (!isAuthenticated) navigate("/login")
    }, [isAuthenticated, navigate])

    if (!isAuthenticated) return null

    const navItems = [
        { icon: LayoutDashboard, label: "General", path: "/dashboard" },
        { icon: PlusSquare, label: "Agregar Proyecto", path: "/dashboard/add-project" },
        { icon: PenTool, label: "Escribir Artículo", path: "/dashboard/write-blog" },
    ]

    return (
        <div className="min-h-screen flex">
            <aside className="w-60 border-r border-white/[0.06] hidden md:flex flex-col bg-card/50">
                <div className="p-5 border-b border-white/[0.06]">
                    <Link to="/" className="font-display text-lg font-bold text-primary tracking-tight">
                        bliss<span className="text-bliss-coral">.</span>
                        <span className="text-[10px] font-sans font-normal text-muted-foreground ml-2 uppercase tracking-widest">Admin</span>
                    </Link>
                </div>
                <nav className="flex-1 p-3 space-y-1">
                    {navItems.map((item) => (
                        <Link key={item.path} to={item.path}>
                            <button className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                                location.pathname === item.path ? "bg-white/[0.06] text-primary" : "text-muted-foreground hover:text-primary hover:bg-white/[0.03]"
                            }`}>
                                <item.icon className="h-4 w-4" />{item.label}
                            </button>
                        </Link>
                    ))}
                </nav>
                <div className="p-3 border-t border-white/[0.06] space-y-1">
                    <Link to="/"><button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-muted-foreground hover:text-primary hover:bg-white/[0.03] transition-all"><ArrowLeft className="h-4 w-4" />Volver al Sitio</button></Link>
                    <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-400 hover:text-red-300 hover:bg-red-500/5 transition-all" onClick={() => { logout(); navigate("/login") }}><LogOut className="h-4 w-4" />Cerrar Sesión</button>
                </div>
            </aside>
            <main className="flex-1 overflow-auto"><div className="p-8"><Outlet /></div></main>
        </div>
    )
}
