interface BrandMarkProps {
    brand: "uber" | "paypal" | "fonatur" | "ping" | "anpasa" | "consubanco" | "gayatri" | "gaya" | "constructora"
    color: string
    className?: string
    opacity?: number
    size?: number  // height in px for inline usage
}

// Stylized inline-SVG wordmarks — abstract, blurred versions designed
// to integrate with the design system rather than reproduce the real
// brand logos pixel-for-pixel.

export function BrandMark({ brand, color, className = "", opacity = 0.65, size = 22 }: BrandMarkProps) {
    const filterId = `mark-blur-${brand}`

    if (brand === "uber") {
        return (
            <svg
                viewBox="0 0 120 40"
                className={className}
                style={{ height: size, width: "auto" }}
                xmlns="http://www.w3.org/2000/svg"
            >
                <defs>
                    <filter id={filterId}>
                        <feGaussianBlur stdDeviation="0.25" />
                    </filter>
                </defs>
                <g filter={`url(#${filterId})`} opacity={opacity}>
                    <text
                        x="50%"
                        y="50%"
                        textAnchor="middle"
                        dominantBaseline="central"
                        fill={color}
                        fontFamily="'Space Grotesk', system-ui, sans-serif"
                        fontWeight="900"
                        fontSize="32"
                        letterSpacing="-1"
                    >
                        Uber
                    </text>
                </g>
            </svg>
        )
    }

    if (brand === "paypal") {
        return (
            <svg
                viewBox="0 0 140 40"
                className={className}
                style={{ height: size, width: "auto" }}
                xmlns="http://www.w3.org/2000/svg"
            >
                <defs>
                    <filter id={filterId}>
                        <feGaussianBlur stdDeviation="0.25" />
                    </filter>
                </defs>
                <g filter={`url(#${filterId})`} opacity={opacity}>
                    <text
                        x="50%"
                        y="50%"
                        textAnchor="middle"
                        dominantBaseline="central"
                        fill={color}
                        fontFamily="'Space Grotesk', system-ui, sans-serif"
                        fontWeight="800"
                        fontStyle="italic"
                        fontSize="30"
                        letterSpacing="-0.8"
                    >
                        PayPal
                    </text>
                </g>
            </svg>
        )
    }

    if (brand === "fonatur") {
        return (
            <svg
                viewBox="0 0 200 40"
                className={className}
                style={{ height: size, width: "auto" }}
                xmlns="http://www.w3.org/2000/svg"
            >
                <defs>
                    <filter id={filterId}>
                        <feGaussianBlur stdDeviation="0.25" />
                    </filter>
                </defs>
                <g filter={`url(#${filterId})`} opacity={opacity}>
                    <text
                        x="50%"
                        y="50%"
                        textAnchor="middle"
                        dominantBaseline="central"
                        fill={color}
                        fontFamily="'Space Grotesk', system-ui, sans-serif"
                        fontWeight="700"
                        fontSize="22"
                        letterSpacing="4"
                    >
                        FONATUR
                    </text>
                </g>
            </svg>
        )
    }

    if (brand === "ping") {
        return (
            <svg
                viewBox="0 0 120 40"
                className={className}
                style={{ height: size, width: "auto" }}
                xmlns="http://www.w3.org/2000/svg"
            >
                <defs>
                    <filter id={filterId}>
                        <feGaussianBlur stdDeviation="0.25" />
                    </filter>
                </defs>
                <g filter={`url(#${filterId})`} opacity={opacity}>
                    <text
                        x="50%"
                        y="50%"
                        textAnchor="middle"
                        dominantBaseline="central"
                        fill={color}
                        fontFamily="'Space Grotesk', system-ui, sans-serif"
                        fontWeight="900"
                        fontSize="30"
                        letterSpacing="-0.5"
                    >
                        Ping!
                    </text>
                </g>
            </svg>
        )
    }

    if (brand === "anpasa") {
        return (
            <svg
                viewBox="0 0 160 40"
                className={className}
                style={{ height: size, width: "auto" }}
                xmlns="http://www.w3.org/2000/svg"
            >
                <defs>
                    <filter id={filterId}>
                        <feGaussianBlur stdDeviation="0.25" />
                    </filter>
                </defs>
                <g filter={`url(#${filterId})`} opacity={opacity}>
                    <text
                        x="50%"
                        y="50%"
                        textAnchor="middle"
                        dominantBaseline="central"
                        fill={color}
                        fontFamily="'Space Grotesk', system-ui, sans-serif"
                        fontWeight="800"
                        fontSize="26"
                        letterSpacing="4"
                    >
                        ANPASA
                    </text>
                </g>
            </svg>
        )
    }

    if (brand === "consubanco") {
        return (
            <svg
                viewBox="0 0 200 40"
                className={className}
                style={{ height: size, width: "auto" }}
                xmlns="http://www.w3.org/2000/svg"
            >
                <defs>
                    <filter id={filterId}>
                        <feGaussianBlur stdDeviation="0.25" />
                    </filter>
                </defs>
                <g filter={`url(#${filterId})`} opacity={opacity}>
                    <text
                        x="50%"
                        y="50%"
                        textAnchor="middle"
                        dominantBaseline="central"
                        fill={color}
                        fontFamily="'Space Grotesk', system-ui, sans-serif"
                        fontWeight="700"
                        fontSize="22"
                        letterSpacing="2"
                    >
                        CONSUBANCO
                    </text>
                </g>
            </svg>
        )
    }

    if (brand === "gayatri") {
        return (
            <svg
                viewBox="0 0 160 40"
                className={className}
                style={{ height: size, width: "auto" }}
                xmlns="http://www.w3.org/2000/svg"
            >
                <defs>
                    <filter id={filterId}>
                        <feGaussianBlur stdDeviation="0.25" />
                    </filter>
                </defs>
                <g filter={`url(#${filterId})`} opacity={opacity}>
                    <text
                        x="50%"
                        y="50%"
                        textAnchor="middle"
                        dominantBaseline="central"
                        fill={color}
                        fontFamily="'Space Grotesk', system-ui, sans-serif"
                        fontWeight="800"
                        fontSize="28"
                        letterSpacing="0"
                    >
                        Gayatri
                    </text>
                </g>
            </svg>
        )
    }

    if (brand === "gaya") {
        return (
            <svg
                viewBox="0 0 120 40"
                className={className}
                style={{ height: size, width: "auto" }}
                xmlns="http://www.w3.org/2000/svg"
            >
                <defs>
                    <filter id={filterId}>
                        <feGaussianBlur stdDeviation="0.25" />
                    </filter>
                </defs>
                <g filter={`url(#${filterId})`} opacity={opacity}>
                    <text
                        x="50%"
                        y="50%"
                        textAnchor="middle"
                        dominantBaseline="central"
                        fill={color}
                        fontFamily="'Space Grotesk', system-ui, sans-serif"
                        fontWeight="900"
                        fontSize="32"
                        letterSpacing="6"
                    >
                        GAYA
                    </text>
                </g>
            </svg>
        )
    }

    if (brand === "constructora") {
        // Two-line stacked mark so it fits in narrow containers
        return (
            <svg
                viewBox="0 0 160 56"
                className={className}
                style={{ height: size, width: "auto" }}
                xmlns="http://www.w3.org/2000/svg"
            >
                <defs>
                    <filter id={filterId}>
                        <feGaussianBlur stdDeviation="0.25" />
                    </filter>
                </defs>
                <g filter={`url(#${filterId})`} opacity={opacity}>
                    <text
                        x="50%"
                        y="20"
                        textAnchor="middle"
                        dominantBaseline="central"
                        fill={color}
                        fontFamily="'Space Grotesk', system-ui, sans-serif"
                        fontWeight="800"
                        fontSize="18"
                        letterSpacing="3"
                    >
                        PEQUEÑA
                    </text>
                    <text
                        x="50%"
                        y="42"
                        textAnchor="middle"
                        dominantBaseline="central"
                        fill={color}
                        fontFamily="'Space Grotesk', system-ui, sans-serif"
                        fontWeight="600"
                        fontSize="14"
                        letterSpacing="2"
                    >
                        CONSTRUCTORA
                    </text>
                </g>
            </svg>
        )
    }

    return null
}

export const brandFromClient = (client: string): BrandMarkProps["brand"] | null => {
    const c = client.toLowerCase()
    if (c.includes("uber")) return "uber"
    if (c.includes("paypal")) return "paypal"
    if (c.includes("fonatur")) return "fonatur"
    if (c.includes("ping")) return "ping"
    return null
}
