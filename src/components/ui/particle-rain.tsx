import { useEffect, useRef } from "react"

const COLORS: [number, number, number][] = [
    [255, 153, 128],  // coral
    [163, 212, 255],  // softBlue
    [225, 0, 111],    // rosa
    [255, 232, 115],  // amarillo
]

interface Particle {
    x: number
    y: number
    speed: number
    length: number
    alpha: number
    color: [number, number, number]
    drift: number
}

export function ParticleRain() {
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const animRef = useRef<number>(0)

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return
        const parent = canvas.parentElement
        if (!parent) return
        const ctx = canvas.getContext("2d")
        if (!ctx) return

        let particles: Particle[] = []
        let w = 0
        let h = 0

        const resize = () => {
            const dpr = window.devicePixelRatio || 1
            w = parent.clientWidth
            h = parent.clientHeight
            canvas.width = w * dpr
            canvas.height = h * dpr
            canvas.style.width = w + "px"
            canvas.style.height = h + "px"
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
            initParticles()
        }

        const initParticles = () => {
            // ~1 particle per 8000px² of area — very sparse
            const count = Math.floor((w * h) / 8000)
            particles = []
            for (let i = 0; i < count; i++) {
                particles.push(createParticle(true))
            }
        }

        const createParticle = (randomY: boolean): Particle => ({
            x: Math.random() * w,
            y: randomY ? Math.random() * h : -20,
            speed: 0.15 + Math.random() * 0.4,
            length: 10 + Math.random() * 20,
            alpha: 0.04 + Math.random() * 0.08,
            color: COLORS[Math.floor(Math.random() * COLORS.length)],
            drift: (Math.random() - 0.5) * 0.15,
        })

        const animate = () => {
            ctx.clearRect(0, 0, w, h)

            for (let i = 0; i < particles.length; i++) {
                const p = particles[i]
                p.y += p.speed
                p.x += p.drift

                // Draw a soft vertical streak
                const [r, g, b] = p.color
                const gradient = ctx.createLinearGradient(p.x, p.y, p.x, p.y + p.length)
                gradient.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0)`)
                gradient.addColorStop(0.4, `rgba(${r}, ${g}, ${b}, ${p.alpha})`)
                gradient.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`)

                ctx.beginPath()
                ctx.moveTo(p.x, p.y)
                ctx.lineTo(p.x, p.y + p.length)
                ctx.strokeStyle = gradient
                ctx.lineWidth = 1.5
                ctx.stroke()

                // Tiny glow dot at the head
                ctx.beginPath()
                ctx.arc(p.x, p.y + p.length * 0.4, 1.1, 0, Math.PI * 2)
                ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${p.alpha * 1.5})`
                ctx.fill()

                // Recycle if off screen
                if (p.y > h + 20 || p.x < -20 || p.x > w + 20) {
                    particles[i] = createParticle(false)
                }
            }

            animRef.current = requestAnimationFrame(animate)
        }

        resize()
        animate()
        window.addEventListener("resize", resize)

        return () => {
            cancelAnimationFrame(animRef.current)
            window.removeEventListener("resize", resize)
        }
    }, [])

    return (
        <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full pointer-events-none"
            style={{ display: "block" }}
        />
    )
}
