import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { BarChart3, FileText, FolderGit2, Loader2, MessageSquare } from "lucide-react"
import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import { Link } from "react-router-dom"

export function DashboardHome() {
    const [projects, setProjects] = useState<any[]>([])
    const [posts, setPosts] = useState<any[]>([])
    const [contactCount, setContactCount] = useState(0)
    const [loading, setLoading] = useState(true)
    const [seeding, setSeeding] = useState(false)

    useEffect(() => {
        async function fetchData() {
            const [projectsRes, postsRes, contactRes] = await Promise.all([
                supabase.from("projects").select("*").order("created_at", { ascending: false }),
                supabase.from("posts").select("*").order("created_at", { ascending: false }),
                supabase.from("contact_submissions").select("id", { count: "exact", head: true }),
            ])
            setProjects(projectsRes.data || [])
            setPosts(postsRes.data || [])
            setContactCount(contactRes.count || 0)
            setLoading(false)
        }
        fetchData()
    }, [])

    const handleSeed = async () => {
        setSeeding(true)
        const { seedDatabase } = await import("@/lib/seed")
        await seedDatabase()
        setSeeding(false)
        window.location.reload()
    }

    const stats = [
        { label: "Proyectos", value: projects.length, icon: FolderGit2, color: "text-bliss-softBlue" },
        { label: "Artículos", value: posts.length, icon: FileText, color: "text-bliss-amarillo" },
        { label: "Publicados", value: posts.filter(p => p.published).length, icon: BarChart3, color: "text-bliss-coral" },
        { label: "Mensajes", value: contactCount, icon: MessageSquare, color: "text-bliss-petroleo" },
    ]

    if (loading) {
        return (<div className="flex items-center justify-center py-24"><Loader2 className="h-8 w-8 animate-spin text-bliss-coral" /></div>)
    }

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-primary font-display">Panel General</h1>
                    <p className="text-muted-foreground">Bienvenido al centro de control.</p>
                </div>
                <Button variant="outline" onClick={handleSeed} disabled={seeding}>
                    {seeding && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Poblar Base de Datos
                </Button>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat, i) => (
                    <Card key={i}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">{stat.label}</CardTitle>
                            <stat.icon className={`h-4 w-4 ${stat.color}`} />
                        </CardHeader>
                        <CardContent><div className="text-2xl font-bold">{stat.value}</div></CardContent>
                    </Card>
                ))}
            </div>

            <div className="grid gap-8 md:grid-cols-2">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle>Proyectos Recientes</CardTitle>
                        <Link to="/dashboard/add-project"><Button size="sm" variant="outline">Agregar</Button></Link>
                    </CardHeader>
                    <CardContent>
                        {projects.length === 0 ? (
                            <p className="text-sm text-muted-foreground py-4">Sin proyectos aún. Crea uno o pobla la base de datos.</p>
                        ) : (
                            <div className="space-y-4">
                                {projects.slice(0, 5).map((project) => (
                                    <div key={project.id} className="flex items-center justify-between border-b border-border pb-4 last:border-0 last:pb-0">
                                        <div>
                                            <p className="font-medium">{project.title}</p>
                                            <p className="text-sm text-muted-foreground">{project.client}</p>
                                        </div>
                                        <div className="text-xs text-muted-foreground">{new Date(project.created_at).toLocaleDateString("es-MX")}</div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle>Artículos Recientes</CardTitle>
                        <Link to="/dashboard/write-blog"><Button size="sm" variant="outline">Escribir</Button></Link>
                    </CardHeader>
                    <CardContent>
                        {posts.length === 0 ? (
                            <p className="text-sm text-muted-foreground py-4">Sin artículos aún. Escribe uno o pobla la base de datos.</p>
                        ) : (
                            <div className="space-y-4">
                                {posts.slice(0, 5).map((post) => (
                                    <div key={post.id} className="flex items-center justify-between border-b border-border pb-4 last:border-0 last:pb-0">
                                        <div>
                                            <p className="font-medium">{post.title}</p>
                                            <p className="text-sm text-muted-foreground">{post.category}</p>
                                        </div>
                                        <span className={`text-xs px-2 py-1 rounded-full ${post.published ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700"}`}>
                                            {post.published ? "Publicado" : "Borrador"}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
