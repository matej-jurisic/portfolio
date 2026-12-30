import { useEffect, useRef, useState } from "react";

/**
 * Counts from 0 to count - 1 and starts over, while the element is on screen.
 * Stays on the first step for people who prefer reduced motion.
 */
export function useSteps<T extends Element>(count: number, interval: number) {
    const ref = useRef<T>(null);
    const [step, setStep] = useState(0);

    useEffect(() => {
        if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        let timer: number | undefined;
        const observer = new IntersectionObserver(([entry]) => {
            clearInterval(timer);
            if (entry.isIntersecting) {
                timer = window.setInterval(
                    () => setStep((s) => (s + 1) % count),
                    interval
                );
            }
        });
        observer.observe(ref.current!);
        return () => {
            clearInterval(timer);
            observer.disconnect();
        };
    }, [count, interval]);

    return { ref, step };
}
