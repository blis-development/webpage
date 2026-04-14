import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useState } from "react"
import { supabase } from "@/lib/supabase"
import { useNavigate } from "react-router-dom"
import { CheckCircle2, Loader2 } from "lucide-react"

export function AddProject() {
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)
    const [success, setSuccess] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [form, setForm] = useState({ title: "", client: "", description: "", tags: "", metrics: "", image_url: "" })

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setForm(prev => ({ ...prev, [e.target.id]: e.target.value })); setError(null)
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!form.title.trim() || !form.client.trim()) { setError("Título y cliente son requeridos."); return }
        setLoading(true); setError(null)
        const { error: insertError } = await supabase.from("projects").insert({
            title: form.title.trim(), client: form.client.trim(), description: form.description.trim(),
            tags: form.tags ? form.tags.split(",").map(t => t.trim()).filter(Boolean) : [],
            metrics: form.metrics ? form.metrics.split(",").map(m => m.trim()).filter(Boolean) : [],
            image_url: form.image_url.trim() || null,
        })
        setLoading(false)
        if (insertError) { setError(insertError.message); return }
        setSuccess(true); setTimeout(() => navigate("/dashboard"), 1500)
    }

    if (success) {
        return (
            <div className="max-w-2xl mx-auto flex flex-col items-center justify-center py-24 text-center">
                <CheckCircle2 className="h-16 w-16 text-green-500 mb-4" />
                <h2 className="text-2xl font-bold text-primary mb-2 font-display">Proyecto Creado</h2>
                <p className="text-muted-foreground">Redirigiendo al panel...</p>
            </div>
        )
    }

    return (
        <div className="max-w-2xl mx-auto">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-primary font-display">Agregar Proyecto</h1>
                <p className="text-muted-foreground">Muestra un nuevo caso de éxito.</p>
            </div>
            <Card>
                <CardHeader><CardTitle>Detalles del Proyecto</CardTitle></CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2"><Label htmlFor="title">Título del Proyecto *</Label><Input id="title" placeholder="ej. Lago de Datos Soberano" value={form.title} onChange={handleChange} /></div>
                        <div className="space-y-2"><Label htmlFor="client">Nombre del Cliente *</Label><Input id="client" placeholder="ej. Empresa FinTech" value={form.client} onChange={handleChange} /></div>
                        <div className="space-y-2"><Label htmlFor="description">Descripción</Label><Textarea id="description" placeholder="Resumen breve del proyecto..." className="min-h-[100px]" value={form.description} onChange={handleChange} /></div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2"><Label htmlFor="tags">Tags (separados por coma)</Label><Input id="tags" placeholder="Datos, Seguridad, AWS" value={form.tags} onChange={handleChange} /></div>
                            <div className="space-y-2"><Label htmlFor="metrics">Métricas Clave (separadas por coma)</Label><Input id="metrics" placeholder="40% más rápido, $2M ahorrados" value={form.metrics} onChange={handleChange} /></div>
                        </div>
                        <div className="space-y-2"><Label htmlFor="image_url">URL de Imagen (opcional)</Label><Input id="image_url" placeholder="https://..." value={form.image_url} onChange={handleChange} /></div>
                        {error && <p className="text-sm text-destructive">{error}</p>}
                        <div className="pt-4">
                            <Button type="submit" className="w-full bg-bliss-coral hover:bg-bliss-coral/90 text-white" disabled={loading}>
                                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}Crear Proyecto
                            </Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    )
}
