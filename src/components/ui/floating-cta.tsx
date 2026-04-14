import { Link } from "react-router-dom"
import { Sparkles, ArrowRight } from "lucide-react"
import { motion } from "framer-motion"

export function FloatingCTA() {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.7, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
                duration: 0.6,
                delay: 1.6,
                ease: [0.25, 0.1, 0.25, 1],
            }}
            className="fixed top-24 right-4 md:right-6 z-40 pointer-events-auto"
        >
            <Link to="/ai-quotient" className="group block">
                {/* Continuous bob animation */}
                <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{
                        duration: 3.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                >
                    {/* Periodic wiggle for attention */}
                    <motion.div
                        animate={{ rotate: [0, -6, 6, -4, 4, 0] }}
                        transition={{
                            duration: 0.9,
                            times: [0, 0.2, 0.4, 0.6, 0.8, 1],
                            repeat: Infinity,
                            repeatDelay: 5.5,
                            ease: "easeInOut",
                        }}
                        className="relative"
                    >
                        {/* Outer glow halo */}
                        <motion.div
                            className="absolute -inset-4 rounded-full blur-2xl pointer-events-none"
                            animate={{ opacity: [0.4, 0.75, 0.4] }}
                            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                            style={{
                                background:
                                    "radial-gradient(circle, rgba(255,153,128,0.6), rgba(225,0,111,0.3) 60%, transparent 80%)",
                            }}
                        />

                        {/* Main pill button */}
                        <div
                            className="relative flex items-center gap-2.5 rounded-full px-4 py-3 border ring-1 ring-white/20 shadow-xl transition-transform duration-300 group-hover:scale-[1.04]"
                            style={{
                                background:
                                    "linear-gradient(135deg, #FF9980, #E1006F)",
                                borderColor: "rgba(255,255,255,0.18)",
                                boxShadow:
                                    "0 10px 32px rgba(225,0,111,0.35), 0 4px 12px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.25)",
                            }}
                        >
                            {/* Pulsing inner sparkle background */}
                            <motion.div
                                className="absolute inset-0 rounded-full pointer-events-none"
                                animate={{ opacity: [0.2, 0.5, 0.2] }}
                                transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                                style={{
                                    background:
                                        "radial-gradient(ellipse at top left, rgba(255,255,255,0.35), transparent 60%)",
                                }}
                            />

                            <motion.div
                                animate={{ rotate: [0, 12, -6, 0] }}
                                transition={{
                                    duration: 2.2,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                                className="relative"
                            >
                                <Sparkles className="h-4 w-4 text-white drop-shadow" />
                            </motion.div>

                            <span className="relative text-sm font-bold text-white tracking-tight whitespace-nowrap">
                                AI Quotient
                            </span>

                            <ArrowRight className="relative h-4 w-4 text-white/90 transition-transform duration-300 group-hover:translate-x-0.5" />
                        </div>

                        {/* Label below: "Descubre el tuyo" */}
                        <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                            <span className="text-[10px] font-medium text-white/70 uppercase tracking-[0.2em] whitespace-nowrap">
                                Descubre el tuyo
                            </span>
                        </div>

                        {/* NEW badge */}
                        <div
                            className="absolute -top-2 -right-2 flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[9px] font-black tracking-widest"
                            style={{
                                background: "#FFE873",
                                color: "#000",
                                boxShadow: "0 2px 8px rgba(255,232,115,0.5)",
                            }}
                        >
                            <motion.span
                                className="inline-block w-1 h-1 rounded-full bg-black"
                                animate={{ opacity: [0.3, 1, 0.3] }}
                                transition={{ duration: 1.4, repeat: Infinity }}
                            />
                            NEW
                        </div>
                    </motion.div>
                </motion.div>
            </Link>
        </motion.div>
    )
}
