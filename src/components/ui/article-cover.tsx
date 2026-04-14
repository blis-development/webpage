interface ArticleCoverProps {
    slug: string
    color: string
    className?: string
}

// Abstract generative SVG covers tailored to each article.
// No copyrighted imagery — pure geometric compositions in the design system's palette.

export function ArticleCover({ slug, color, className = "" }: ArticleCoverProps) {
    const common = {
        viewBox: "0 0 600 340",
        xmlns: "http://www.w3.org/2000/svg",
        className,
        preserveAspectRatio: "xMidYMid slice",
    }

    const filterId = `cover-glow-${slug}`

    // ── Claude Managed Agents: orchestrated node network ──
    if (slug === "claude-managed-agents") {
        return (
            <svg {...common}>
                <defs>
                    <radialGradient id={`bg-${slug}`} cx="50%" cy="50%" r="60%">
                        <stop offset="0%" stopColor={color} stopOpacity="0.18" />
                        <stop offset="100%" stopColor={color} stopOpacity="0" />
                    </radialGradient>
                    <filter id={filterId}>
                        <feGaussianBlur stdDeviation="3" />
                    </filter>
                </defs>
                <rect width="600" height="340" fill={`url(#bg-${slug})`} />

                {/* Orchestrator center */}
                <circle cx="300" cy="170" r="48" fill={color} opacity="0.08" filter={`url(#${filterId})`} />
                <circle cx="300" cy="170" r="28" fill="none" stroke={color} strokeWidth="1.5" opacity="0.5" />
                <circle cx="300" cy="170" r="6" fill={color} opacity="0.9" />

                {/* Worker nodes */}
                {[
                    { x: 120, y: 90 }, { x: 480, y: 90 },
                    { x: 80, y: 250 }, { x: 520, y: 250 },
                    { x: 300, y: 50 }, { x: 300, y: 290 },
                ].map((n, i) => (
                    <g key={i}>
                        <line
                            x1={300} y1={170}
                            x2={n.x} y2={n.y}
                            stroke={color} strokeWidth="1" opacity="0.25"
                            strokeDasharray="3 4"
                        />
                        <circle cx={n.x} cy={n.y} r="18" fill={color} opacity="0.06" filter={`url(#${filterId})`} />
                        <circle cx={n.x} cy={n.y} r="10" fill="none" stroke={color} strokeWidth="1" opacity="0.4" />
                        <circle cx={n.x} cy={n.y} r="3" fill={color} opacity="0.8" />
                    </g>
                ))}

                {/* Accent ring */}
                <circle cx="300" cy="170" r="120" fill="none" stroke={color} strokeWidth="0.8" opacity="0.2" strokeDasharray="1 6" />
                <text x="30" y="40" fill={color} opacity="0.35" fontFamily="'Space Grotesk',sans-serif" fontSize="11" letterSpacing="3" fontWeight="600">
                    MANAGED AGENT · MCP
                </text>
            </svg>
        )
    }

    // ── Karpathy 2026: code/token grid with neural net suggestion ──
    if (slug === "karpathy-2026") {
        return (
            <svg {...common}>
                <defs>
                    <radialGradient id={`bg-${slug}`} cx="30%" cy="30%" r="80%">
                        <stop offset="0%" stopColor={color} stopOpacity="0.15" />
                        <stop offset="100%" stopColor={color} stopOpacity="0" />
                    </radialGradient>
                </defs>
                <rect width="600" height="340" fill={`url(#bg-${slug})`} />

                {/* Token grid (hex blocks) */}
                {Array.from({ length: 9 }).map((_, row) =>
                    Array.from({ length: 16 }).map((_, col) => {
                        const x = 40 + col * 34
                        const y = 30 + row * 34
                        const size = 20
                        const filled = (row * 7 + col * 3) % 11 < 4
                        const bright = (row + col) % 9 === 0
                        return (
                            <rect
                                key={`${row}-${col}`}
                                x={x} y={y} width={size} height={size}
                                rx={2}
                                fill={color}
                                opacity={bright ? 0.5 : filled ? 0.2 : 0.05}
                            />
                        )
                    })
                )}

                {/* Overlay lines — neural net feel */}
                <g opacity="0.3">
                    <line x1="0" y1="170" x2="600" y2="170" stroke={color} strokeWidth="0.5" strokeDasharray="2 6" />
                    <line x1="300" y1="0" x2="300" y2="340" stroke={color} strokeWidth="0.5" strokeDasharray="2 6" />
                </g>

                <text x="30" y="320" fill={color} opacity="0.6" fontFamily="'Space Grotesk',sans-serif" fontSize="11" letterSpacing="3" fontWeight="700">
                    FORWARD_PASS()
                </text>
                <text x="500" y="320" fill={color} opacity="0.4" fontFamily="monospace" fontSize="10" letterSpacing="1">
                    nano.py
                </text>
            </svg>
        )
    }

    // ── OpenAI vs Anthropic: dual orbs, competitive tension ──
    if (slug === "openai-vs-anthropic-2026") {
        return (
            <svg {...common}>
                <defs>
                    <radialGradient id={`orbA-${slug}`} cx="50%" cy="50%">
                        <stop offset="0%" stopColor={color} stopOpacity="0.4" />
                        <stop offset="100%" stopColor={color} stopOpacity="0" />
                    </radialGradient>
                    <radialGradient id={`orbB-${slug}`} cx="50%" cy="50%">
                        <stop offset="0%" stopColor="#FF9980" stopOpacity="0.35" />
                        <stop offset="100%" stopColor="#FF9980" stopOpacity="0" />
                    </radialGradient>
                </defs>
                <rect width="600" height="340" fill="#000" fillOpacity="0" />

                {/* Orb left */}
                <circle cx="180" cy="170" r="130" fill={`url(#orbA-${slug})`} />
                <circle cx="180" cy="170" r="60" fill="none" stroke={color} strokeWidth="1" opacity="0.5" />
                <circle cx="180" cy="170" r="38" fill={color} opacity="0.12" />

                {/* Orb right */}
                <circle cx="420" cy="170" r="130" fill={`url(#orbB-${slug})`} />
                <circle cx="420" cy="170" r="60" fill="none" stroke="#FF9980" strokeWidth="1" opacity="0.5" />
                <circle cx="420" cy="170" r="38" fill="#FF9980" opacity="0.12" />

                {/* Battle line center */}
                <line x1="300" y1="30" x2="300" y2="310" stroke="#ffffff" strokeWidth="0.5" opacity="0.2" strokeDasharray="2 4" />

                {/* Bar chart sparks below */}
                {[0, 1, 2, 3, 4].map(i => {
                    const h = 12 + i * 6
                    return (
                        <g key={i}>
                            <rect x={120 + i * 14} y={280 - h} width="6" height={h} fill={color} opacity="0.5" rx="1" />
                            <rect x={410 + i * 14} y={280 - (h * 0.8)} width="6" height={h * 0.8} fill="#FF9980" opacity="0.5" rx="1" />
                        </g>
                    )
                })}

                <text x="155" y="55" fill={color} opacity="0.6" fontFamily="'Space Grotesk',sans-serif" fontSize="13" fontWeight="800" letterSpacing="2">
                    GPT-5
                </text>
                <text x="375" y="55" fill="#FF9980" opacity="0.6" fontFamily="'Space Grotesk',sans-serif" fontSize="13" fontWeight="800" letterSpacing="2">
                    CLAUDE 4.6
                </text>
            </svg>
        )
    }

    // ── Trabajo aumentado: wave of human+machine rhythm ──
    if (slug === "trabajo-aumentado") {
        return (
            <svg {...common}>
                <defs>
                    <linearGradient id={`grad-${slug}`} x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor={color} stopOpacity="0.05" />
                        <stop offset="50%" stopColor={color} stopOpacity="0.2" />
                        <stop offset="100%" stopColor={color} stopOpacity="0.05" />
                    </linearGradient>
                </defs>
                <rect width="600" height="340" fill={`url(#grad-${slug})`} />

                {/* Multiple sine waves like productivity graph */}
                {[0, 1, 2, 3, 4].map(i => {
                    const amp = 30 + i * 4
                    const offset = 100 + i * 30
                    const pts = []
                    for (let x = 0; x <= 600; x += 6) {
                        const y = offset + Math.sin((x / 60) + i * 0.8) * amp
                        pts.push(`${x},${y}`)
                    }
                    return (
                        <polyline
                            key={i}
                            points={pts.join(" ")}
                            fill="none"
                            stroke={color}
                            strokeWidth={i === 2 ? 2 : 1}
                            opacity={i === 2 ? 0.7 : 0.25 - i * 0.03}
                        />
                    )
                })}

                {/* Rising trend arrow */}
                <g opacity="0.7">
                    <path
                        d="M 60 250 Q 200 220 340 170 Q 460 130 540 80"
                        fill="none"
                        stroke={color}
                        strokeWidth="2.5"
                        strokeLinecap="round"
                    />
                    <circle cx="540" cy="80" r="8" fill={color} />
                    <circle cx="540" cy="80" r="16" fill="none" stroke={color} strokeWidth="1" opacity="0.4" />
                </g>

                <text x="30" y="40" fill={color} opacity="0.6" fontFamily="'Space Grotesk',sans-serif" fontSize="11" letterSpacing="3" fontWeight="700">
                    HUMAN × AI
                </text>
                <text x="30" y="315" fill={color} opacity="0.4" fontFamily="'Space Grotesk',sans-serif" fontSize="10" letterSpacing="2">
                    +40% CALIDAD · +25% VELOCIDAD
                </text>
            </svg>
        )
    }

    // ── Agentes en producción: workflow pipeline ──
    if (slug === "agentes-en-produccion") {
        return (
            <svg {...common}>
                <defs>
                    <radialGradient id={`bg-${slug}`} cx="50%" cy="50%" r="70%">
                        <stop offset="0%" stopColor={color} stopOpacity="0.12" />
                        <stop offset="100%" stopColor={color} stopOpacity="0" />
                    </radialGradient>
                </defs>
                <rect width="600" height="340" fill={`url(#bg-${slug})`} />

                {/* Horizontal pipeline */}
                {[80, 220, 360, 500].map((x, i) => (
                    <g key={i}>
                        <rect
                            x={x - 40} y={140}
                            width="80" height="60"
                            rx="8"
                            fill="none"
                            stroke={color}
                            strokeWidth="1.2"
                            opacity={0.4 + i * 0.1}
                        />
                        <rect
                            x={x - 40} y={140}
                            width="80" height="60"
                            rx="8"
                            fill={color}
                            opacity="0.06"
                        />
                        <text
                            x={x} y={175}
                            textAnchor="middle"
                            fill={color}
                            opacity="0.7"
                            fontFamily="'Space Grotesk',sans-serif"
                            fontSize="11"
                            fontWeight="700"
                            letterSpacing="2"
                        >
                            {["PLAN", "EXEC", "EVAL", "DONE"][i]}
                        </text>
                        {i < 3 && (
                            <g>
                                <line
                                    x1={x + 40} y1={170}
                                    x2={x + 140} y2={170}
                                    stroke={color}
                                    strokeWidth="1"
                                    opacity="0.35"
                                    strokeDasharray="2 3"
                                />
                                <polygon
                                    points={`${x + 135},167 ${x + 142},170 ${x + 135},173`}
                                    fill={color}
                                    opacity="0.6"
                                />
                            </g>
                        )}
                    </g>
                ))}

                {/* Vertical HITL indicator */}
                <g opacity="0.5">
                    <line x1="290" y1="60" x2="290" y2="135" stroke={color} strokeWidth="0.8" strokeDasharray="2 4" />
                    <circle cx="290" cy="55" r="8" fill="none" stroke={color} strokeWidth="1.2" />
                    <circle cx="290" cy="55" r="3" fill={color} />
                    <text x="300" y="58" fill={color} opacity="0.6" fontFamily="'Space Grotesk',sans-serif" fontSize="10" fontWeight="600">
                        Human-in-the-loop
                    </text>
                </g>

                {/* Observability ribbon bottom */}
                <g opacity="0.35">
                    <rect x="40" y="260" width="520" height="2" fill={color} />
                    {Array.from({ length: 26 }).map((_, j) => (
                        <rect
                            key={j}
                            x={40 + j * 20}
                            y={258 - Math.random() * 10}
                            width="4"
                            height={4 + Math.random() * 14}
                            fill={color}
                            opacity="0.5"
                        />
                    ))}
                </g>

                <text x="30" y="40" fill={color} opacity="0.5" fontFamily="'Space Grotesk',sans-serif" fontSize="11" letterSpacing="3" fontWeight="700">
                    AGENT RUNTIME
                </text>
            </svg>
        )
    }

    return null
}
