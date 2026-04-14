import { useEffect, useRef, useCallback } from "react"

interface Dot {
    x: number
    y: number
    baseRadius: number
    radius: number
    baseAlpha: number
    alpha: number
    color: [number, number, number]
}

const COLORS: [number, number, number][] = [
    [255, 153, 128],  // coral
    [163, 212, 255],  // softBlue
    [225, 0, 111],    // rosa
    [255, 232, 115],  // amarillo
]

export function InteractiveGrid() {
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const mouseRef = useRef({ x: -1000, y: -1000 })
    const dotsRef = useRef<Dot[]>([])
    const animRef = useRef<number>(0)
    const timeRef = useRef(0)
    const sizeRef = useRef({ w: 0, h: 0 })

    const initDots = useCallback((w: number, h: number) => {
        const spacing = 40
        const cols = Math.ceil(w / spacing) + 1
        const rows = Math.ceil(h / spacing) + 1
        const dots: Dot[] = []

        for (let row = 0; row < rows; row++) {
            for (let col = 0; col < cols; col++) {
                dots.push({
                    x: col * spacing,
                    y: row * spacing,
                    baseRadius: 1,
                    radius: 1,
                    baseAlpha: 0.12 + Math.random() * 0.08,
                    alpha: 0.15,
                    color: COLORS[Math.floor(Math.random() * COLORS.length)],
                })
            }
        }
        dotsRef.current = dots
    }, [])

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return
        const parent = canvas.parentElement
        if (!parent) return
        const ctx = canvas.getContext("2d")
        if (!ctx) return

        const resize = () => {
            const dpr = window.devicePixelRatio || 1
            // Use parent dimensions to ensure full coverage
            const w = parent.clientWidth
            const h = parent.clientHeight

            canvas.width = w * dpr
            canvas.height = h * dpr
            canvas.style.width = w + "px"
            canvas.style.height = h + "px"
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

            sizeRef.current = { w, h }
            initDots(w, h)
        }

        const handleMouseMove = (e: MouseEvent) => {
            const rect = canvas.getBoundingClientRect()
            mouseRef.current = {
                x: e.clientX - rect.left,
                y: e.clientY - rect.top,
            }
        }

        const handleMouseLeave = () => {
            mouseRef.current = { x: -1000, y: -1000 }
        }

        const INFLUENCE_RADIUS = 180
        const CONNECTION_RADIUS = 120

        const animate = () => {
            const { w, h } = sizeRef.current
            ctx.clearRect(0, 0, w, h)
            timeRef.current += 0.005

            const mx = mouseRef.current.x
            const my = mouseRef.current.y
            const dots = dotsRef.current
            const activeDots: Dot[] = []

            for (let i = 0; i < dots.length; i++) {
                const dot = dots[i]
                const dx = mx - dot.x
                const dy = my - dot.y
                const dist = Math.sqrt(dx * dx + dy * dy)
                const influence = Math.max(0, 1 - dist / INFLUENCE_RADIUS)

                const breath = Math.sin(timeRef.current + dot.x * 0.01 + dot.y * 0.01) * 0.03

                const targetRadius = dot.baseRadius + influence * 3.5
                const targetAlpha = dot.baseAlpha + breath + influence * 0.7

                dot.radius += (targetRadius - dot.radius) * 0.12
                dot.alpha += (targetAlpha - dot.alpha) * 0.12

                const [r, g, b] = dot.color
                ctx.beginPath()
                ctx.arc(dot.x, dot.y, dot.radius, 0, Math.PI * 2)
                ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${dot.alpha})`
                ctx.fill()

                if (influence > 0.05) {
                    activeDots.push(dot)
                }
            }

            if (activeDots.length > 1) {
                for (let i = 0; i < activeDots.length; i++) {
                    for (let j = i + 1; j < activeDots.length; j++) {
                        const a = activeDots[i]
                        const b = activeDots[j]
                        const ddx = a.x - b.x
                        const ddy = a.y - b.y
                        const dist = Math.sqrt(ddx * ddx + ddy * ddy)

                        if (dist < CONNECTION_RADIUS) {
                            const lineAlpha = (1 - dist / CONNECTION_RADIUS) * 0.15 * Math.min(a.alpha, b.alpha) * 3
                            ctx.beginPath()
                            ctx.moveTo(a.x, a.y)
                            ctx.lineTo(b.x, b.y)
                            ctx.strokeStyle = `rgba(255, 153, 128, ${lineAlpha})`
                            ctx.lineWidth = 0.5
                            ctx.stroke()
                        }
                    }
                }
            }

            if (mx > 0 && my > 0) {
                const gradient = ctx.createRadialGradient(mx, my, 0, mx, my, INFLUENCE_RADIUS)
                gradient.addColorStop(0, "rgba(255, 153, 128, 0.03)")
                gradient.addColorStop(0.5, "rgba(163, 212, 255, 0.015)")
                gradient.addColorStop(1, "rgba(0, 0, 0, 0)")
                ctx.beginPath()
                ctx.arc(mx, my, INFLUENCE_RADIUS, 0, Math.PI * 2)
                ctx.fillStyle = gradient
                ctx.fill()
            }

            animRef.current = requestAnimationFrame(animate)
        }

        resize()
        animate()

        // Listen on the whole window for mouse moves so the grid reacts
        // even when hovering over content layered above the canvas
        window.addEventListener("resize", resize)
        window.addEventListener("mousemove", handleMouseMove)
        canvas.addEventListener("mouseleave", handleMouseLeave)

        return () => {
            cancelAnimationFrame(animRef.current)
            window.removeEventListener("resize", resize)
            window.removeEventListener("mousemove", handleMouseMove)
            canvas.removeEventListener("mouseleave", handleMouseLeave)
        }
    }, [initDots])

    return (
        <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full"
            style={{ display: "block" }}
        />
    )
}
