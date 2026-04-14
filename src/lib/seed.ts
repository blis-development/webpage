import { supabase } from "@/lib/supabase"
import { projects } from "@/data/projects"
import { posts } from "@/data/blog"

export async function seedDatabase() {
    try {
        console.log("Seeding projects...")
        const { error: projectsError } = await supabase.from("projects").upsert(
            projects.map(p => ({
                id: undefined, // Let Supabase generate UUIDs or use existing if we want to keep IDs? 
                // Actually, our mock data has string IDs (slugs), but our schema expects UUIDs.
                // We should probably change the schema to allow text IDs or change the mock data to use UUIDs.
                // For simplicity, let's just insert without ID and let Supabase generate UUIDs, 
                // BUT we need to update the frontend to use UUIDs or slugs.
                // Wait, the schema has `id uuid default uuid_generate_v4()`.
                // Let's modify the schema to add a `slug` column to projects too, so we can keep using readable URLs.
                // For now, let's just insert the data mapping 'id' to 'slug' if we change the schema, 
                // or just rely on title for now?
                // Let's just insert and see.
                title: p.title,
                client: p.client,
                description: p.excerpt,
                tags: p.tags,
                metrics: [p.headline, p.headlineSub],
                // We don't have image_url in mock data, but we have 'color' and 'icon'.
                // We'll skip image_url for now.
            }))
        )
        if (projectsError) throw projectsError

        console.log("Seeding posts...")
        const { error: postsError } = await supabase.from("posts").upsert(
            posts.map(p => ({
                // id: p.id, // Again, mock IDs are strings
                title: p.title,
                slug: p.id, // Use the mock ID as the slug
                excerpt: p.excerpt,
                content: p.content,
                category: p.category,
                author_name: p.author,
                read_time: p.readTime,
                published: true
            }))
        )
        if (postsError) throw postsError

        alert("Base de datos poblada exitosamente.")
    } catch (error) {
        console.error("Error seeding database:", error)
        alert("Error al poblar la base de datos. Revisa la consola.")
    }
}
