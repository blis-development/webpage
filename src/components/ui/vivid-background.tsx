export const VividBackground = () => {
    return (
        <div className="absolute inset-0 overflow-hidden z-0 bg-background">
            {/* Deep Petroleo Base */}
            <div className="absolute inset-0 bg-bliss-petroleo/5" />

            {/* CSS-animated Blobs */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
                {/* Blob 1: Soft Blue */}
                <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-bliss-softBlue/40 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob" />

                {/* Blob 2: Coral */}
                <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-bliss-coral/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000" />

                {/* Blob 3: Amarillo */}
                <div className="absolute bottom-[-20%] left-[20%] w-96 h-96 bg-bliss-amarillo/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000" />

                {/* Blob 4: Rosa (Subtle) */}
                <div className="absolute bottom-[-10%] right-[-10%] w-80 h-80 bg-bliss-rosa/20 rounded-full mix-blend-multiply filter blur-3xl opacity-60 animate-blob animation-delay-6000" />
            </div>

            {/* Grid Overlay */}
            <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-[0.03]" />
        </div>
    );
};
