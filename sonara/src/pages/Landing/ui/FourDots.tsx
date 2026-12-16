import {useRef, useEffect} from 'react'

const FourDots = () => {
    const containerRef = useRef<HTMLDivElement>(null);


    useEffect(() => {
        const calculateCenterOffsets = () => {
        const container = containerRef.current;
        if (!container) return;

        const containerRect = container.getBoundingClientRect();
        const containerCenter = containerRect.left + containerRect.width / 2;
        const dots = container.querySelectorAll<HTMLElement>(".dot");

        dots.forEach((dot) => {
            const rect = dot.getBoundingClientRect();
            const dotCenter = rect.left + rect.width / 2;
            const deltaX = containerCenter - dotCenter;
        // Calculate realistic roll angle based on circumference (or use fixed 360deg)
            const radius = rect.width / 2;
            const degrees = radius > 0 ? (deltaX / (2 * Math.PI * radius)) * 360 : 360;

            dot.style.setProperty("--tx", `${deltaX}px`);
            dot.style.setProperty("--rot", `${degrees}deg`);
            });
    };

    calculateCenterOffsets();
        window.addEventListener("resize", calculateCenterOffsets);
        return () => window.removeEventListener("resize", calculateCenterOffsets);
    }, []);

    return(
        <>
            <div className="flex justify-center items-center gap-5 p-2.5 dot-container" ref={containerRef}>
                <div className="bg-accentSoft max-w-0.7 max-h-0.7 p-3 rounded-full dot-one dot"></div>
                <div className="bg-accent max-w-10 max-h-10 p-5 rounded-full dot-two dot"></div>
                <div className="bg-calmGreen max-w-0.8 max-h-0.8 p-3 rounded-full dot-three dot"></div>
                <div className="bg-muted max-w-0.5 max-h-0.5 p-2 rounded-full dot-four dot"></div>
            </div>
        </>
    )
}

export default FourDots;