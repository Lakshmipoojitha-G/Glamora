
import { useRef, useState } from "react";
import { createPortal } from "react-dom";
import { stagger, useAnimate } from "framer-motion";
import styles from "./InteractiveFlower.module.css";

export default function InteractiveFlower() {
    const [scope, animate] = useAnimate();
    const [isBloomed, setIsBloomed] = useState(false);
    const [isAnimating, setIsAnimating] = useState(false);
    const isAnimatingRef = useRef(false);

    const handleBloom = async () => {
        if (isAnimatingRef.current || !scope.current) return;

        isAnimatingRef.current = true;
        setIsAnimating(true);

        try {
            if (!isBloomed) {
                // Start with closed petals and a hidden flower center.
                await animate(
                    ".petal",
                    {
                        scale: 0.08,
                        opacity: 0.25,
                    },
                    { duration: 0 }
                );

                await animate(
                    ".flowerCenter",
                    {
                        scale: 0,
                        opacity: 0,
                    },
                    { duration: 0 }
                );

                await animate(
                    ".sparkle",
                    {
                        scale: 0,
                        opacity: 0,
                    },
                    { duration: 0 }
                );

                // Open the petals one after another.
                await animate(
                    ".petal",
                    {
                        scale: [0.08, 1.12, 1],
                        opacity: [0.25, 1, 1],
                    },
                    {
                        duration: 1.1,
                        delay: stagger(0.09),
                        ease: "backOut",
                    }
                );

                // Reveal the flower center.
                await animate(
                    ".flowerCenter",
                    {
                        scale: [0, 1.25, 1],
                        opacity: [0, 1, 1],
                    },
                    {
                        duration: 0.65,
                        ease: "backOut",
                    }
                );

                // Show little magical sparkles.
                await animate(
                    ".sparkle",
                    {
                        scale: [0, 1.3, 1],
                        opacity: [0, 1, 0.85],
                        rotate: [0, 45, 0],
                    },
                    {
                        duration: 0.8,
                        delay: stagger(0.15),
                        ease: "easeOut",
                    }
                );

                setIsBloomed(true);
            } else {
                // Gently close the petals in reverse order.
                await animate(
                    ".sparkle",
                    {
                        scale: 0,
                        opacity: 0,
                    },
                    {
                        duration: 0.25,
                    }
                );

                await animate(
                    ".flowerCenter",
                    {
                        scale: 0,
                        opacity: 0,
                    },
                    {
                        duration: 0.3,
                        ease: "easeIn",
                    }
                );

                await animate(
                    ".petal",
                    {
                        scale: 0.08,
                        opacity: 0.25,
                    },
                    {
                        duration: 0.65,
                        delay: stagger(0.07, { from: "last" }),
                        ease: "easeInOut",
                    }
                );

                setIsBloomed(false);
            }
        } catch (error) {
            console.error("Flower animation error:", error);
        } finally {
            isAnimatingRef.current = false;
            setIsAnimating(false);
        }
    };

    const flower = (
        <button
            ref={scope}
            type="button"
            className={styles.flowerButton}
            onClick={handleBloom}
            aria-label={isBloomed ? "Touch the flower to close it" : "Touch the flower to make it bloom"}
            aria-pressed={isBloomed}
            disabled={isAnimating}
        >
            <svg
                viewBox="0 0 120 150"
                className={styles.flower}
                aria-hidden="true"
            >
                <defs>
                    <linearGradient id="flowerPink" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#FFD1E8" />
                        <stop offset="100%" stopColor="#F28DBE" />
                    </linearGradient>

                    <linearGradient id="flowerPurple" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#E8C9FF" />
                        <stop offset="100%" stopColor="#B68AEF" />
                    </linearGradient>

                    <radialGradient id="flowerCenterColor">
                        <stop offset="0%" stopColor="#FFF4B5" />
                        <stop offset="100%" stopColor="#FFC94F" />
                    </radialGradient>
                </defs>

                {/* Stem */}
                <path
                    d="M60 75 Q55 105 60 140"
                    fill="none"
                    stroke="#69B77B"
                    strokeWidth="5"
                    strokeLinecap="round"
                />

                {/* Leaves */}
                <path
                    d="M58 112 Q20 91 28 119 Q42 135 59 120Z"
                    fill="#8DD69A"
                    stroke="#55A96B"
                    strokeWidth="1.5"
                />

                <path
                    d="M60 126 Q91 98 96 121 Q85 140 60 130Z"
                    fill="#72C98A"
                    stroke="#55A96B"
                    strokeWidth="1.5"
                />

                {/* Petals: each one opens from the flower center */}
                {Array.from({ length: 8 }).map((_, index) => (
                    <g
                        key={index}
                        transform={`rotate(${index * 45} 60 60)`}
                    >
                        <g
                            className="petal"
                            style={{
                                transformBox: "view-box",
                                transformOrigin: "60px 60px",
                                transform: "scale(0.08)",
                                opacity: 0.25,
                            }}
                        >
                            <ellipse
                                cx="60"
                                cy="36"
                                rx="13"
                                ry="27"
                                fill={
                                    index % 2 === 0
                                        ? "url(#flowerPink)"
                                        : "url(#flowerPurple)"
                                }
                                stroke="#E69BCB"
                                strokeWidth="1"
                            />

                            <ellipse
                                cx="57"
                                cy="25"
                                rx="3"
                                ry="7"
                                fill="#FFFFFF"
                                opacity="0.3"
                            />
                        </g>
                    </g>
                ))}

                {/* Flower center */}
                <g
                    className="flowerCenter"
                    style={{
                        transformBox: "view-box",
                        transformOrigin: "60px 60px",
                        transform: "scale(0)",
                        opacity: 0,
                    }}
                >
                    <circle
                        cx="60"
                        cy="60"
                        r="13"
                        fill="url(#flowerCenterColor)"
                        stroke="#F4B94E"
                        strokeWidth="2"
                    />

                    <circle cx="55" cy="56" r="2" fill="#FFF4B5" />
                    <circle cx="65" cy="63" r="2" fill="#FFF4B5" />
                    <circle cx="62" cy="53" r="1.5" fill="#FFFFFF" />
                </g>

                {/* Magical sparkles */}
                <g className="sparkle" opacity="0">
                    <path
                        d="M17 34 L21 44 L31 48 L21 52 L17 62 L13 52 L3 48 L13 44Z"
                        fill="#FFD76C"
                    />
                </g>

                <g className="sparkle" opacity="0">
                    <path
                        d="M103 15 L107 25 L117 29 L107 33 L103 43 L99 33 L89 29 L99 25Z"
                        fill="#D5A5FF"
                    />
                </g>

                <g className="sparkle" opacity="0">
                    <path
                        d="M103 79 L106 86 L113 89 L106 92 L103 99 L100 92 L93 89 L100 86Z"
                        fill="#FFB7DA"
                    />
                </g>
            </svg>

            <span className={styles.hint}>
                {isBloomed ? "Tap to close! 🌷" : "Tap to bloom! 🌸"}
            </span>
        </button>
    );

    return createPortal(flower, document.body);
}
