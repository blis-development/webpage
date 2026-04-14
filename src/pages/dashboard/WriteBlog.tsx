import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { categories } from "@/data/blog"
import { useState } from "react"
import { supabase } from "@/lib/supabase"
import { useNavigate } from "react-router-dom"
import { useAuth } from "@/context/AuthContext"
import { CheckCircle2, Loader2 } from "lucide-react"

export function WriteBlog() {
    const navigate = useNavigate()
    const { user } = useAuth()
    const [loading, setLoading] = useState(false)
    const [success, setSuccess] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [form, setForm] = useState({ title: "", category: "", readTime: "", excerpt: "", content: "", image_url: "" })

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setForm(prev => ({ ...prev, [e.target.id]: e.target.value })); setError(null)
    }

    const generateSlug = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")

    const handleSubmit = async (published: boolean) => {
        if (!form.title.trim()) { setError("El título es requerido."); return }
        if (!form.category) { setError("Selecciona una categoría."); return }
        setLoading(true); setError(null)
        const { error: insertError } = await supabase.from("posts").insert({
            title: form.title.trim(), slug: generateSlug(form.title),
            excerpt: form.excerpt.trim() || null, content: form.content.trim() || null,
            category: form.category, author_name: user?.email?.split("@")[0] || "Equipo Bliss",
            read_time: form.readTime.trim() || null, image_url: form.image_url.trim() || null, published,
        })
        setLoading(false)
        if (insertError) { setError(insertError.message); return }
        setSuccess(true); setTimeout(() => navigate("/dashboard"), 1500)
    }

    if (success) {
        return (
            <div className="max-w-3xl mx-auto flex flex-col items-center justify-center py-24 text-center">
                <CheckCircle2 className="h-16 w-16 text-green-500 mb-4" />
                <h2 className="text-2xl font-bold text-primary mb-2 font-display">Artículo Guardado</h2>
                <p className="text-muted-foreground">Redirigiendo al panel...</p>
            </div>
        )
    }

    return (
        <div className="max-w-3xl mx-auto">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-primary font-display">Escribir Artículo</h1>
                <p className="text-muted-foreground">Comparte ideas con el mundo.</p>
            </div>
            <div className="grid gap-8">
                <Card>
                    <CardHeader><CardTitle>Metadatos del Artículo</CardTitle></CardHeader>
                    <CardContent className="space-y-6">
                        <div className="space-y-2"><Label htmlFor="title">Título *</Label><Input id="title" placeholder="Título del artículo" value={form.title} onChange={handleChange} /></div>
                        <div className="grid md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label>Categoría *</Label>
                                <Select value={form.category} onValueChange={(val) => { setForm(prev => ({ ...prev, category: val })); setError(null) }}>
                                    <SelectTrigger><SelectValue placeholder="Seleccionar categoría" /></SelectTrigger>
                                    <SelectContent>
                                        {categories.filter(c => c !== "Todos").map(c => (<SelectItem key={c} value={c}>{c}</SelectItem>))}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2"><Label htmlFor="readTime">Tiempo de Lectura</Label><Input id="readTime" placeholder="ej. 5 min lectura" value={form.readTime} onChange={handleChange} /></div>
                        </div>
                        <div className="space-y-2"><Label htmlFor="excerpt">Extracto</Label><Textarea id="excerpt" placeholder="Resumen corto para la tarjeta..." value={form.excerpt} onChange={handleChange} /></div>
                        <div className="space-y-2"><Label htmlFor="image_url">URL de Imagen de Portada (opcional)</Label><Input id="image_url" placeholder="https://..." value={form.image_url} onChange={handleChange} /></div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader><CardTitle>Contenido</CardTitle></CardHeader>
                    <CardContent className="space-y-6">
                        <div className="space-y-2"><Label>Cuerpo del Artículo (HTML)</Label><Textarea id="content" className="min-h-[400px] font-mono" placeholder="Escribe tu contenido aquí..." value={form.content} onChange={handleChange} /></div>
                        {error && <p className="text-sm text-destructive">{error}</p>}
                        <div className="pt-4 flex gap-4">
                            <Button type="button" variant="outline" className="w-full" disabled={loading} onClick={() => handleSubmit(false)}>
                                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}Guardar Borrador
                            </Button>
                            <Button type="button" className="w-full bg-bliss-coral hover:bg-bliss-coral/90 text-white" disabled={loading} onClick={() => handleSubmit(true)}>
                                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}Publicar Artículo
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
