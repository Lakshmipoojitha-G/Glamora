
import { useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion, useAnimate } from "framer-motion";
import styles from "./InteractiveButterfly.module.css";

export default function InteractiveButterfly() {
    const [scope, animate] = useAnimate();
    const [showHint, setShowHint] = useState(true);
    const isFlying = useRef(false);

    const handleFly = async () => {
        if (isFlying.current || !scope.current) return;

        isFlying.current = true;
        setShowHint(false);

        const screenWidth = window.innerWidth;
        const screenHeight = window.innerHeight;

        const startX = 24;
        const startY = 110;

        const destinationX =
            20 + Math.random() * Math.max(1, screenWidth - 140);

        const destinationY =
            20 + Math.random() * Math.max(1, screenHeight - 150);

        const moveX = destinationX - startX;
        const moveY = destinationY - startY;

        const curveX = (Math.random() - 0.5) * 160;
        const curveY = (Math.random() - 0.5) * 120;

        try {
            await animate(
                scope.current,
                { x: 0, y: 0, rotate: 0, scale: 1 },
                { duration: 0 }
            );

            // Fly across the screen with one full rotation.
            await animate(
                scope.current,
                {
                    x: [0, moveX * 0.35 + curveX, moveX * 0.75 - curveX, moveX],
                    y: [0, moveY * 0.35 + curveY, moveY * 0.75 - curveY, moveY],
                    rotate: [0, 180, 360],
                    scale: [1, 1.15, 1],
                },
                {
                    duration: 3.5,
                    ease: "easeInOut",
                }
            );

            // Return to the original position.
            await animate(
                scope.current,
                {
                    x: 0,
                    y: 0,
                    rotate: 0,
                    scale: 1,
                },
                {
                    duration: 2,
                    ease: "easeInOut",
                }
            );
        } catch (error) {
            console.error("Butterfly animation error:", error);
        } finally {
            await animate(
                scope.current,
                { x: 0, y: 0, rotate: 0, scale: 1 },
                { duration: 0 }
            );

            isFlying.current = false;
            setShowHint(true);
        }
    };

    const butterfly = (
        <button
            type="button"
            className={styles.butterfly}
            aria-label="Touch the butterfly to make it fly"
            onClick={handleFly}
        >
            {/* Only the butterfly moves and rotates */}
            <motion.svg
                ref={scope}
                viewBox="0 0 120 100"
                className={styles.wings}
                aria-hidden="true"
            >
                <defs>
                    <linearGradient id="butterflyPink" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#FFB5DB" />
                        <stop offset="100%" stopColor="#C58BFA" />
                    </linearGradient>

                    <linearGradient id="butterflyBlue" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#A5E9FF" />
                        <stop offset="100%" stopColor="#A78BFA" />
                    </linearGradient>
                </defs>

                <motion.g
                    style={{ transformOrigin: "60px 49px" }}
                    animate={{ scaleX: [1, 0.55, 1] }}
                    transition={{
                        duration: 0.3,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                >
                    <path
                        d="M56 47 C39 7 5 8 12 39 C15 57 37 63 56 52Z"
                        fill="url(#butterflyPink)"
                        stroke="#D887C4"
                    />
                    <path
                        d="M55 51 C31 45 14 65 29 81 C41 92 53 72 58 55Z"
                        fill="url(#butterflyBlue)"
                        stroke="#A98BE7"
                    />
                </motion.g>

                <motion.g
                    style={{ transformOrigin: "60px 49px" }}
                    animate={{ scaleX: [1, 0.55, 1] }}
                    transition={{
                        duration: 0.3,
                        repeat: Infinity,
                        delay: 0.08,
                        ease: "easeInOut",
                    }}
                >
                    <path
                        d="M64 47 C81 7 115 8 108 39 C105 57 83 63 64 52Z"
                        fill="url(#butterflyPink)"
                        stroke="#D887C4"
                    />
                    <path
                        d="M65 51 C89 45 106 65 91 81 C79 92 67 72 62 55Z"
                        fill="url(#butterflyBlue)"
                        stroke="#A98BE7"
                    />
                </motion.g>

                <path
                    d="M60 34 C53 45 54 63 60 69 C66 63 67 45 60 34Z"
                    fill="#745078"
                />
                <path
                    d="M59 37 Q45 14 39 22 M61 37 Q75 14 81 22"
                    fill="none"
                    stroke="#745078"
                    strokeWidth="2"
                    strokeLinecap="round"
                />
            </motion.svg>

            {/* This hint stays outside the animated SVG */}
            {showHint && (
                <span className={styles.hint}>
                    Touch me! 🦋
                </span>
            )}
        </button>
    );

    return createPortal(butterfly, document.body);
}
