import { useState, useMemo, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Link } from "react-router-dom"
import {
    ArrowRight,
    Sparkles,
    Lock,
    Brain,
    Database,
    Users,
    Rocket,
    Check,
    ArrowLeft,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { ThinkingLoader } from "@/components/ui/thinking-loader"
import {
    questions,
    dimensions,
    calculateDimensionScore,
    calculateTotalScore,
    scoreLevel,
    CHECKPOINTS,
    checkpointAnimations,
} from "@/data/ai-quotient"

type Phase = "intro" | "questions" | "thinking" | "result"

const DIMENSION_ICONS = {
    strategy: Brain,
    data: Database,
    team: Users,
    product: Rocket,
}

export function AIQuotient() {
    const [phase, setPhase] = useState<Phase>("intro")
    const [currentQ, setCurrentQ] = useState(0)
    const [answers, setAnswers] = useState<number[]>(Array(questions.length).fill(0))
    const [checkpointIdx, setCheckpointIdx] = useState(0)

    const totalQuestions = questions.length
    const progress = (currentQ / totalQuestions) * 100

    const handleStart = () => {
        setPhase("questions")
        setCurrentQ(0)
    }

    const handleAnswer = (weight: number) => {
        const newAnswers = [...answers]
        newAnswers[currentQ] = weight
        setAnswers(newAnswers)

        const nextQ = currentQ + 1
        const hitCheckpoint = CHECKPOINTS.includes(nextQ)

        if (hitCheckpoint) {
            const idx = CHECKPOINTS.indexOf(nextQ)
            setCheckpointIdx(idx)
            setTimeout(() => setPhase("thinking"), 200)
        } else {
            setTimeout(() => setCurrentQ(nextQ), 180)
        }
    }

    const handleThinkingComplete = useCallback(() => {
        const isFinalCheckpoint = checkpointIdx === CHECKPOINTS.length - 1
        if (isFinalCheckpoint) {
            setPhase("result")
        } else {
            const nextQ = CHECKPOINTS[checkpointIdx]
            setCurrentQ(nextQ)
            setPhase("questions")
        }
    }, [checkpointIdx])

    const dimensionScores = useMemo(
        () =>
            dimensions.map(d => ({
                ...d,
                score: calculateDimensionScore(answers, d.key),
            })),
        [answers]
    )

    const totalScore = useMemo(() => calculateTotalScore(answers), [answers])
    const level = useMemo(() => scoreLevel(totalScore), [totalScore])

    return (
        <div className="min-h-screen pt-24 pb-24 relative">
            {/* Ambient background */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-[10%] left-[-10%] w-[700px] h-[700px] bg-bliss-coral/[0.04] rounded-full blur-[180px]" />
                <div className="absolute bottom-[10%] right-[-10%] w-[700px] h-[700px] bg-bliss-rosa/[0.04] rounded-full blur-[180px]" />
                <div className="absolute top-[40%] left-[40%] w-[400px] h-[400px] bg-bliss-softBlue/[0.03] rounded-full blur-[150px]" />
            </div>

            <div className="container mx-auto max-w-3xl px-4 relative z-10">
                <AnimatePresence mode="wait">
                    {phase === "intro" && <IntroScreen key="intro" onStart={handleStart} />}

                    {phase === "questions" && (
                        <QuestionScreen
                            key={`q-${currentQ}`}
                            questionIdx={currentQ}
                            progress={progress}
                            onAnswer={handleAnswer}
                        />
                    )}

                    {phase === "thinking" && (
                        <motion.div
                            key={`thinking-${checkpointIdx}`}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="min-h-[70vh] flex items-center justify-center"
                        >
                            <ThinkingLoader
                                title={checkpointAnimations[checkpointIdx].title}
                                phases={checkpointAnimations[checkpointIdx].phases}
                                color={checkpointAnimations[checkpointIdx].color}
                                durationMs={3200}
                                onComplete={handleThinkingComplete}
                            />
                        </motion.div>
                    )}

                    {phase === "result" && (
                        <ResultScreen
                            key="result"
                            totalScore={totalScore}
                            level={level}
                            dimensionScores={dimensionScores}
                        />
                    )}
                </AnimatePresence>
            </div>
        </div>
    )
}

/* ─────────────────────────────── */
/* Sub-components                  */
/* ─────────────────────────────── */

function IntroScreen({ onStart }: { onStart: () => void }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.6 }}
            className="text-center"
        >
            <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full border border-white/[0.08] bg-white/[0.03]">
                <Sparkles className="h-3.5 w-3.5 text-bliss-coral" />
                <span className="text-xs font-semibold text-bliss-coral uppercase tracking-[0.2em]">
                    Diagnóstico Bliss
                </span>
            </div>

            <h1 className="font-display text-5xl md:text-7xl font-bold text-primary mb-6 leading-[1.05]">
                Mi AI
                <br />
                <span className="text-gradient bg-gradient-to-r from-bliss-coral via-bliss-rosa to-bliss-amarillo">
                    Quotient.
                </span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl mx-auto mb-12">
                ¿Qué tan preparada está tu organización para la era de la IA? 20 preguntas, ~5 minutos, un diagnóstico personalizado basado en nuestra metodología.
            </p>

            {/* Dimensions preview */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-12 max-w-2xl mx-auto">
                {dimensions.map(d => {
                    const Icon = DIMENSION_ICONS[d.key]
                    return (
                        <div
                            key={d.key}
                            className="gradient-border rounded-xl p-5 text-center"
                        >
                            <div
                                className="w-10 h-10 rounded-xl mx-auto mb-3 flex items-center justify-center"
                                style={{
                                    backgroundColor: d.color + "18",
                                    boxShadow: `inset 0 0 0 1px ${d.color}30`,
                                }}
                            >
                                <Icon className="h-4 w-4" style={{ color: d.color }} />
                            </div>
                            <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: d.color }}>
                                {d.short}
                            </p>
                        </div>
                    )
                })}
            </div>

            {/* Meta row */}
            <div className="flex flex-wrap items-center justify-center gap-3 mb-10 text-xs text-white/50">
                <span className="px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08]">
                    20 preguntas
                </span>
                <span className="px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08]">
                    ~5 minutos
                </span>
                <span className="px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08]">
                    Resultado inmediato
                </span>
            </div>

            <Button
                onClick={onStart}
                size="lg"
                className="h-14 px-10 text-lg bg-gradient-to-r from-bliss-coral to-bliss-rosa hover:opacity-95 text-white font-semibold rounded-xl transition-all hover:scale-[1.02]"
                style={{ boxShadow: "0 10px 40px rgba(225,0,111,0.3)" }}
            >
                Empezar diagnóstico
                <ArrowRight className="ml-2 h-5 w-5" />
            </Button>

            <p className="text-xs text-white/35 mt-6">
                Sin registro. Sin datos personales. Solo responde.
            </p>
        </motion.div>
    )
}

function QuestionScreen({
    questionIdx,
    progress,
    onAnswer,
}: {
    questionIdx: number
    progress: number
    onAnswer: (weight: number) => void
}) {
    const q = questions[questionIdx]
    const dim = dimensions.find(d => d.key === q.dimension)!
    const [selected, setSelected] = useState<number | null>(null)

    const handleClick = (weight: number, i: number) => {
        setSelected(i)
        onAnswer(weight)
    }

    return (
        <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
        >
            {/* Progress bar */}
            <div className="mb-10">
                <div className="flex items-center justify-between mb-3 text-xs">
                    <span className="flex items-center gap-2">
                        <span
                            className="px-2.5 py-0.5 rounded-md font-bold uppercase tracking-[0.15em]"
                            style={{ backgroundColor: dim.color + "18", color: dim.color }}
                        >
                            {dim.short}
                        </span>
                        <span className="text-white/45 font-mono">
                            Pregunta {questionIdx + 1} / {questions.length}
                        </span>
                    </span>
                    <span className="text-white/45 font-mono">{Math.round(progress)}%</span>
                </div>
                <div className="h-1 w-full bg-white/[0.06] rounded-full overflow-hidden">
                    <motion.div
                        className="h-full rounded-full"
                        style={{
                            background: `linear-gradient(90deg, ${dim.color}, #FFE873)`,
                        }}
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                    />
                </div>
            </div>

            {/* Question */}
            <h2 className="font-display text-2xl md:text-4xl font-bold text-primary leading-tight mb-10">
                {q.prompt}
            </h2>

            {/* Options */}
            <div className="space-y-3">
                {q.options.map((opt, i) => {
                    const isSelected = selected === i
                    return (
                        <motion.button
                            key={i}
                            onClick={() => handleClick(opt.weight, i)}
                            disabled={selected !== null}
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 + i * 0.06, duration: 0.35 }}
                            whileHover={!selected ? { scale: 1.01 } : {}}
                            className={`w-full text-left rounded-xl px-5 py-4 border transition-all duration-300 group relative ${
                                isSelected
                                    ? "border-2"
                                    : "border-white/[0.08] hover:border-white/[0.18] hover:bg-white/[0.02]"
                            } ${selected !== null && !isSelected ? "opacity-40" : ""}`}
                            style={
                                isSelected
                                    ? {
                                          backgroundColor: dim.color + "14",
                                          borderColor: dim.color,
                                          boxShadow: `0 0 32px ${dim.color}30`,
                                      }
                                    : undefined
                            }
                        >
                            <div className="flex items-center gap-4">
                                <div
                                    className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 transition-all`}
                                    style={{
                                        borderColor: isSelected ? dim.color : "rgba(255,255,255,0.2)",
                                        backgroundColor: isSelected ? dim.color + "30" : "transparent",
                                    }}
                                >
                                    {isSelected && (
                                        <motion.div
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            transition={{ duration: 0.2 }}
                                        >
                                            <Check className="h-3 w-3" style={{ color: dim.color }} />
                                        </motion.div>
                                    )}
                                </div>
                                <span className="flex-1 text-sm md:text-base text-white/85 leading-relaxed">
                                    {opt.label}
                                </span>
                            </div>
                        </motion.button>
                    )
                })}
            </div>
        </motion.div>
    )
}

function ResultScreen({
    totalScore,
    level,
    dimensionScores,
}: {
    totalScore: number
    level: { label: string; color: string }
    dimensionScores: (typeof dimensions[number] & { score: number })[]
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.6 }}
            className="pt-4"
        >
            {/* Header */}
            <div className="text-center mb-12">
                <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full border border-white/[0.08] bg-white/[0.03]">
                    <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/65">
                        Resultado parcial · Generado
                    </span>
                </div>
                <h1 className="font-display text-4xl md:text-6xl font-bold text-primary mb-3">
                    Tu AI Quotient
                </h1>
                <p className="text-sm text-white/50 max-w-md mx-auto">
                    Este es tu puntaje preliminar en 2 de 4 dimensiones. El análisis completo, incluyendo recomendaciones personalizadas, está disponible tras una sesión con nuestro equipo.
                </p>
            </div>

            {/* Main score panel */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="gradient-border rounded-3xl p-10 md:p-14 relative overflow-hidden mb-6"
            >
                <div
                    className="absolute inset-0 opacity-60 pointer-events-none"
                    style={{
                        background: `radial-gradient(ellipse at center, ${level.color}15, transparent 70%)`,
                    }}
                />
                <div className="relative z-10 text-center">
                    <span className="text-xs font-semibold text-white/50 uppercase tracking-[0.25em] mb-4 block">
                        Puntaje general
                    </span>
                    <div className="relative inline-block">
                        <div
                            className="absolute -inset-8 blur-[60px] opacity-60 pointer-events-none"
                            style={{
                                background: `radial-gradient(ellipse, ${level.color}AA, transparent 70%)`,
                            }}
                        />
                        <div
                            className="relative font-display font-black leading-[0.9] flex items-baseline justify-center gap-1"
                            style={{
                                color: level.color,
                                fontSize: "clamp(4rem, 11vw, 7.5rem)",
                                letterSpacing: "-0.04em",
                                textShadow: `0 0 30px ${level.color}AA, 0 0 60px ${level.color}50`,
                            }}
                        >
                            {totalScore.toFixed(1)}
                            <span className="text-white/40 text-[0.3em] font-bold">/ 10</span>
                        </div>
                    </div>

                    <div
                        className="inline-flex items-center gap-2 mt-12 px-4 py-2 rounded-full border"
                        style={{
                            borderColor: level.color + "40",
                            backgroundColor: level.color + "10",
                        }}
                    >
                        <span
                            className="w-2 h-2 rounded-full"
                            style={{ backgroundColor: level.color }}
                        />
                        <span className="text-sm font-bold uppercase tracking-wider" style={{ color: level.color }}>
                            {level.label}
                        </span>
                    </div>
                </div>
            </motion.div>

            {/* Dimension breakdown */}
            <div className="grid md:grid-cols-2 gap-4 mb-6">
                {dimensionScores.map((dim, i) => {
                    const Icon = DIMENSION_ICONS[dim.key]
                    const percent = (dim.score / 10) * 100
                    return (
                        <motion.div
                            key={dim.key}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}
                            className="gradient-border rounded-2xl p-6 relative overflow-hidden"
                        >
                            {/* Lock overlay for locked dimensions */}
                            {dim.locked && (
                                <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
                                    <div
                                        className="w-14 h-14 rounded-full flex items-center justify-center backdrop-blur-xl"
                                        style={{
                                            backgroundColor: dim.color + "25",
                                            border: `1px solid ${dim.color}50`,
                                        }}
                                    >
                                        <Lock className="h-5 w-5" style={{ color: dim.color }} />
                                    </div>
                                </div>
                            )}

                            <div
                                className={`relative z-10 ${
                                    dim.locked ? "blur-[6px] select-none" : ""
                                }`}
                            >
                                <div className="flex items-center justify-between mb-5">
                                    <div
                                        className="w-10 h-10 rounded-xl flex items-center justify-center"
                                        style={{
                                            backgroundColor: dim.color + "18",
                                            boxShadow: `inset 0 0 0 1px ${dim.color}30`,
                                        }}
                                    >
                                        <Icon className="h-4 w-4" style={{ color: dim.color }} />
                                    </div>
                                    <div
                                        className="font-display text-3xl font-black leading-none"
                                        style={{
                                            color: dim.color,
                                            textShadow: `0 0 20px ${dim.color}50`,
                                        }}
                                    >
                                        {dim.locked ? "?.?" : dim.score.toFixed(1)}
                                    </div>
                                </div>

                                <h3 className="font-display text-base font-bold text-white mb-3 leading-tight">
                                    {dim.name}
                                </h3>

                                {/* Progress bar */}
                                <div className="h-1.5 w-full bg-white/[0.06] rounded-full overflow-hidden mb-4">
                                    <motion.div
                                        className="h-full rounded-full"
                                        style={{ backgroundColor: dim.color }}
                                        initial={{ width: 0 }}
                                        animate={{ width: dim.locked ? "55%" : `${percent}%` }}
                                        transition={{ duration: 1, delay: 0.4 + i * 0.1, ease: "easeOut" }}
                                    />
                                </div>

                                {dim.summary ? (
                                    <p className="text-xs text-white/55 leading-relaxed">{dim.summary}</p>
                                ) : (
                                    <p className="text-xs text-white/55 leading-relaxed">
                                        Análisis detallado de tu nivel en {dim.short.toLowerCase()}, brechas identificadas y recomendaciones personalizadas.
                                    </p>
                                )}
                            </div>
                        </motion.div>
                    )
                })}
            </div>

            {/* CTA unlock card */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="gradient-border rounded-2xl p-8 md:p-10 relative overflow-hidden mt-8"
            >
                <div
                    className="absolute inset-0 opacity-50"
                    style={{
                        background:
                            "radial-gradient(ellipse at center, rgba(255,153,128,0.12), transparent 70%)",
                    }}
                />
                <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-8">
                    <div className="flex-1">
                        <div className="flex items-center gap-2 mb-3">
                            <Lock className="h-4 w-4 text-bliss-coral" />
                            <span className="text-xs font-bold text-bliss-coral uppercase tracking-[0.2em]">
                                Desbloquea tu análisis completo
                            </span>
                        </div>
                        <h3 className="font-display text-2xl md:text-3xl font-bold text-white mb-3 leading-tight">
                            Recibe tu diagnóstico detallado sin costo.
                        </h3>
                        <p className="text-sm text-white/60 leading-relaxed max-w-xl">
                            Las 4 dimensiones completas, comparación con empresas similares en LATAM, brechas priorizadas y un plan de acción de 30/60/90 días personalizado. Te lo entregamos en una sesión de 30 minutos con el equipo.
                        </p>
                    </div>
                    <Link to="/contact" className="shrink-0 w-full md:w-auto">
                        <Button
                            size="lg"
                            className="w-full md:w-auto h-14 px-8 bg-gradient-to-r from-bliss-coral to-bliss-rosa hover:opacity-95 text-white font-semibold rounded-xl transition-all hover:scale-[1.02]"
                            style={{ boxShadow: "0 10px 32px rgba(225,0,111,0.3)" }}
                        >
                            Hablemos con Bliss
                            <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                    </Link>
                </div>
            </motion.div>

            {/* Return link */}
            <div className="text-center mt-12">
                <Link
                    to="/"
                    className="inline-flex items-center gap-2 text-sm text-white/45 hover:text-white/70 transition-colors"
                >
                    <ArrowLeft className="h-3 w-3" /> Volver al home
                </Link>
            </div>
        </motion.div>
    )
}
