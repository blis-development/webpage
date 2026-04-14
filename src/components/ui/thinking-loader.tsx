import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Sparkles } from "lucide-react"

// Claude Code–style braille spinner frames
const BRAILLE_FRAMES = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"]
const FRAME_INTERVAL_MS = 90

interface ThinkingLoaderProps {
    title: string
    phases: string[]
    color?: string
    durationMs?: number
    onComplete?: () => void
}

export function ThinkingLoader({
    title,
    phases,
    color = "#FF9980",
    durationMs = 3000,
    onComplete,
}: ThinkingLoaderProps) {
    const [frameIdx, setFrameIdx] = useState(0)
    const [phaseIdx, setPhaseIdx] = useState(0)

    // Braille rotation
    useEffect(() => {
        const id = setInterval(() => {
            setFrameIdx(i => (i + 1) % BRAILLE_FRAMES.length)
        }, FRAME_INTERVAL_MS)
        return () => clearInterval(id)
    }, [])

    // Cycle phases
    useEffect(() => {
        if (phases.length <= 1) return
        const step = durationMs / phases.length
        const id = setInterval(() => {
            setPhaseIdx(i => Math.min(i + 1, phases.length - 1))
        }, step)
        return () => clearInterval(id)
    }, [phases.length, durationMs])

    // Auto-complete
    useEffect(() => {
        if (!onComplete) return
        const t = setTimeout(onComplete, durationMs)
        return () => clearTimeout(t)
    }, [onComplete, durationMs])

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
            className="relative flex flex-col items-center justify-center py-12 px-4"
        >
            {/* Pulsing halo */}
            <motion.div
                className="absolute inset-0 pointer-events-none"
                animate={{ opacity: [0.3, 0.7, 0.3] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
                <div
                    className="w-[500px] h-[500px] mx-auto mt-[-100px] blur-[120px] rounded-full"
                    style={{ background: `radial-gradient(circle, ${color}50, transparent 70%)` }}
                />
            </motion.div>

            <div className="relative z-10 flex flex-col items-center">
                {/* Rotating sparkles icon */}
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                    className="mb-10"
                    style={{ filter: `drop-shadow(0 0 24px ${color}80)` }}
                >
                    <Sparkles className="h-9 w-9" style={{ color }} />
                </motion.div>

                {/* Braille spinner */}
                <div
                    className="font-mono font-bold mb-8 leading-none"
                    style={{
                        color,
                        fontSize: "5.5rem",
                        textShadow: `0 0 40px ${color}CC, 0 0 80px ${color}60`,
                        filter: `drop-shadow(0 0 30px ${color}80)`,
                    }}
                >
                    {BRAILLE_FRAMES[frameIdx]}
                </div>

                {/* Title */}
                <h2 className="font-display text-2xl md:text-3xl font-bold text-white mb-6 text-center max-w-lg">
                    {title}
                </h2>

                {/* Cycling subtext with shimmer */}
                <div className="h-7 overflow-hidden relative min-w-[280px] text-center">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={phaseIdx}
                            initial={{ y: 14, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: -14, opacity: 0 }}
                            transition={{ duration: 0.35, ease: "easeOut" }}
                            className="flex items-center justify-center gap-2 font-mono text-sm"
                        >
                            <span
                                className="inline-flex h-1.5 w-1.5 rounded-full"
                                style={{
                                    backgroundColor: color,
                                    boxShadow: `0 0 8px ${color}`,
                                }}
                            />
                            <span
                                className="bg-clip-text text-transparent"
                                style={{
                                    backgroundImage: `linear-gradient(90deg, rgba(255,255,255,0.4), ${color}, rgba(255,255,255,0.4))`,
                                    backgroundSize: "200% 100%",
                                    animation: "shimmer 2.2s linear infinite",
                                }}
                            >
                                {phases[phaseIdx]}
                            </span>
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Dot progress (one per phase) */}
                <div className="flex items-center gap-1.5 mt-10">
                    {phases.map((_, i) => (
                        <span
                            key={i}
                            className="h-1 rounded-full transition-all duration-500"
                            style={{
                                width: i === phaseIdx ? 24 : 6,
                                backgroundColor: i <= phaseIdx ? color : "rgba(255,255,255,0.12)",
                            }}
                        />
                    ))}
                </div>
            </div>

            <style>
                {`
                @keyframes shimmer {
                    0% { background-position: 100% 0; }
                    100% { background-position: -100% 0; }
                }
                `}
            </style>
        </motion.div>
    )
}
