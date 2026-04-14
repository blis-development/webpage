import uberLogo from "@/assets/project-logos/Uber_logo_2018.svg"
import paypalLogo from "@/assets/project-logos/0015909_paypal-standard.png"
import fonaturLogo from "@/assets/project-logos/Logo_del_FONATUR.svg"
import pingLogo from "@/assets/project-logos/pingrounded.png"
import anpasaLogo from "@/assets/project-logos/anpasa-footer2.png"
import consubancoLogo from "@/assets/project-logos/logo-consubanco-4.png"
import gayaLogo from "@/assets/project-logos/Logo_GAYA.png"
import { BrandMark } from "./brand-mark"

type Brand = "uber" | "paypal" | "fonatur" | "ping" | "anpasa" | "consubanco" | "gayatri" | "gaya" | "constructora"

interface LogoMarkProps {
    brand: Brand
    color: string
    height?: number
    opacity?: number
    className?: string
    /** Treatment: "white" for monochrome white (best for dark theme),
     *  "color" for preserving original brand colors with slight fade */
    treatment?: "white" | "color"
}

const logoMap: Partial<Record<Brand, string>> = {
    uber: uberLogo,
    paypal: paypalLogo,
    fonatur: fonaturLogo,
    ping: pingLogo,
    anpasa: anpasaLogo,
    consubanco: consubancoLogo,
    gaya: gayaLogo,
}

export function LogoMark({
    brand,
    color,
    height = 48,
    opacity = 0.95,
    className = "",
    treatment = "white",
}: LogoMarkProps) {
    const src = logoMap[brand]

    // Fallback to stylized text marks for brands without logo assets
    if (!src) {
        return (
            <BrandMark
                brand={brand}
                color={color}
                size={height}
                opacity={Math.min(opacity, 0.8)}
                className={className}
            />
        )
    }

    const filterStyle =
        treatment === "white"
            ? { filter: "brightness(0) invert(1)", opacity }
            : { filter: "saturate(0.9)", opacity }

    // Ping is an icon-only logo → pair it with the "Ping" wordmark
    if (brand === "ping") {
        return (
            <div className={`inline-flex items-center gap-2 ${className}`}>
                <img
                    src={src}
                    alt="Ping icon"
                    style={{
                        height,
                        width: "auto",
                        display: "block",
                        ...filterStyle,
                    }}
                />
                <span
                    className="font-display font-black"
                    style={{
                        color: "#ffffff",
                        opacity,
                        fontSize: height * 0.7,
                        lineHeight: 1,
                        letterSpacing: "-0.02em",
                    }}
                >
                    Ping
                </span>
            </div>
        )
    }

    return (
        <img
            src={src}
            alt={brand}
            className={className}
            style={{
                height,
                width: "auto",
                display: "block",
                ...filterStyle,
            }}
        />
    )
}
