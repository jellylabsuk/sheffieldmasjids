"use client";

import { useEffect, useRef, useState } from "react";

interface Props {
    /** The text that scrolls.  Any length is fine. */
    text: any;
    /** Optional: speed in px / second (default 80). */
    speed?: number;
    /** Optional: minimum animation time (default 6 s). */
    minDuration?: number;
}

export default function HeaderNew({
    text,
    speed = 80,
    minDuration = 6,
}: Props) {
    const containerRef = useRef<HTMLDivElement>(null);
    const [duration, setDuration] = useState(minDuration);
    const [copies, setCopies] = useState(2); // at least 2

    // -----------------------------------------------------------------
    // 1. Measure & decide how many copies we need
    // -----------------------------------------------------------------
    useEffect(() => {
        const calc = () => {
            if (!containerRef.current) return;

            const viewport = containerRef.current;
            const oneCopy = viewport.querySelector(
                ".copy"
            ) as HTMLDivElement | null;
            if (!oneCopy) return;

            const copyWidth = oneCopy.offsetWidth;
            const viewportWidth = viewport.offsetWidth;

            // ---- how many copies to fill at least 2× the viewport? ----
            const needed = Math.ceil((2 * viewportWidth) / copyWidth);
            setCopies(Math.max(2, needed));

            // ---- duration = width / speed (seconds) ----
            const time = copyWidth / speed;
            setDuration(Math.max(minDuration, time));
        };

        calc();
        const ro = new ResizeObserver(calc);
        if (containerRef.current) ro.observe(containerRef.current);
        window.addEventListener("resize", calc);

        return () => {
            ro.disconnect();
            window.removeEventListener("resize", calc);
        };
    }, [text, speed, minDuration]);

    // -----------------------------------------------------------------
    // 2. Render
    // -----------------------------------------------------------------
    return (
        <div
            ref={containerRef}
            className="relative w-full overflow-hidden bg-black text-white ">
            {/* ----- the scrolling strip ----- */}
            <div
                className="flex whitespace-nowrap"
                style={{
                    animation: `scroll ${duration}s linear infinite`,
                    willChange: "transform",
                }}
            >
                {/* Render the exact number of copies we calculated */}
                {Array.from({ length: copies }).map((_, i) => (
                    <div key={i} className="copy flex shrink-0 items-center px-4 font-bold text-xl">
                        <span>{text}</span>
                    </div>
                ))}
            </div>

            {/* ----- CSS ----- */}
            <style jsx>{`
        @keyframes scroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        /* Force GPU compositing – eliminates jank */
        div {
          transform: translateZ(0);
          backface-visibility: hidden;
        }
      `}</style>
        </div>
    );
}