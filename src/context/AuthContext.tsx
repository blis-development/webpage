import React, { createContext, useContext, useState, useEffect } from "react"
import { supabase } from "@/lib/supabase"
import type { Session, User } from "@supabase/supabase-js"

interface AuthContextType {
    session: Session | null
    user: User | null
    login: (email: string) => Promise<void>
    logout: () => Promise<void>
    isAuthenticated: boolean
    loading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [session, setSession] = useState<Session | null>(null)
    const [user, setUser] = useState<User | null>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        // Get initial session
        supabase.auth.getSession().then(({ data: { session } }) => {
            setSession(session)
            setUser(session?.user ?? null)
            setLoading(false)
        })

        // Listen for changes
        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange((_event, session) => {
            setSession(session)
            setUser(session?.user ?? null)
            setLoading(false)
        })

        return () => subscription.unsubscribe()
    }, [])

    const login = async (email: string) => {
        // For this MVP, we'll use Magic Links as it's easier to set up without passwords
        // Or we can stick to password login if the user prefers. 
        // Let's assume Magic Link for now as it's "passwordless" and modern.
        // WAIT: The previous mock login was just email. 
        // Let's implement standard signInWithPassword for "admin" access usually.
        // But since we don't have a signup flow, maybe Magic Link is safer?
        // Actually, let's use signInWithOtp (Magic Link) for simplicity and security.

        const { error } = await supabase.auth.signInWithOtp({ email })
        if (error) throw error
        alert("Revisa tu email para el enlace de acceso.")
    }

    const logout = async () => {
        await supabase.auth.signOut()
    }

    return (
        <AuthContext.Provider value={{ session, user, login, logout, isAuthenticated: !!session, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    const context = useContext(AuthContext)
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider")
    }
    return context
}
