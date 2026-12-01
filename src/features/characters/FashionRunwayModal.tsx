import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Sparkles,
    Trophy,
    Star,
    WandSparkles,
    CheckCircle2,
    RotateCcw,
    Award,
    Compass,
    Lightbulb,
    HelpCircle,
} from "lucide-react";
import styles from "./FashionRunwayModal.module.css";
import { sounds } from "../../utils/soundEffects";

interface FashionRunwayModalProps {
    characterName: string;
    characterEmoji: string;
    characterCategory: string;
    svgMarkup: string;
    accessories: string[];
    outfitStyle: string;
    hair: string;
    onClose: () => void;
}

interface RunwayTheme {
    id: string;
    name: string;
    icon: string;
    desc: string;
    targetStyle: string;
    preferredCategories: string[];
    preferredAccessories: string[];
    preferredStyles: string[];
}

const RUNWAY_THEMES: RunwayTheme[] = [
    {
        id: "royal-gala",
        name: "Royal Palace Gala",
        icon: "👑",
        desc: "Opulent royal glamour fit for coronation night.",
        targetStyle: "Regal gowns, tiaras, crowns & sparkling jewelry",
        preferredCategories: ["Princess"],
        preferredAccessories: ["Crown", "Tiara", "Necklace", "Moonlight Princess Crown", "Earrings", "Pearl Bracelet"],
        preferredStyles: ["Princess Ball Gown", "Mermaid Evening Gown", "Cocktail Party Dress"],
    },
    {
        id: "fairy-enchantment",
        name: "Enchanted Fairy Forest",
        icon: "🧚‍♀️",
        desc: "Whimsical forest starlight bathed in fairy dust.",
        targetStyle: "Whimsical fairy gowns, wings, flowers & magic wands",
        preferredCategories: ["Fairy"],
        preferredAccessories: ["Wings", "Butterfly Fairy Wings", "Flower", "Magic Wand", "Butterfly Hairband", "Star Hair Clips"],
        preferredStyles: ["Floral Fairy Dress", "Ruffle Party Dress", "Boho Maxi Dress"],
    },
    {
        id: "ocean-lagoon",
        name: "Deep Ocean Lagoon",
        icon: "🧜‍♀️",
        desc: "Shimmering sea treasures and oceanic pearl elegance.",
        targetStyle: "Sleek flowing gowns, shells, pearls & floral anklets",
        preferredCategories: ["Mermaid"],
        preferredAccessories: ["Pearl Bracelet", "Flower Anklet", "Tiara", "Petal Power Accessory Set", "Earrings"],
        preferredStyles: ["Mermaid Evening Gown", "Boho Maxi Dress", "Princess Ball Gown"],
    },
    {
        id: "tokyo-pop",
        name: "Tokyo Pop & Cyber Chic",
        icon: "⚡",
        desc: "Trendy modern streetwear, vibrant clips & cool bags.",
        targetStyle: "Chic separates, crop tops, backpacks, star clips & shades",
        preferredCategories: ["Anime", "Cartoon"],
        preferredAccessories: ["Star Hair Clips", "Cute Backpack", "Heart Handbag", "Glasses", "Hair Bow"],
        preferredStyles: ["Crop Top", "T-Shirt", "Blouse", "Hoodie", "Fancy Top", "Mini Skirt", "Pleated Skirt"],
    },
    {
        id: "met-haute-couture",
        name: "Met Gala Red Carpet",
        icon: "✨",
        desc: "Bold high-fashion avant-garde masterpieces.",
        targetStyle: "Sophisticated designer silhouettes & luxury jewelry",
        preferredCategories: ["Fashion", "Princess"],
        preferredAccessories: ["Heart Handbag", "Earrings", "Necklace", "Glasses", "Crown"],
        preferredStyles: ["Cocktail Party Dress", "Princess Ball Gown", "Boho Maxi Dress", "Fancy Top"],
    },
];

interface JudgeFeedback {
    name: string;
    role: string;
    avatar: string;
    stars: number;
    comment: string;
}

interface ScoreBreakdown {
    base: number;
    categoryBonus: number;
    accessoryBonus: number;
    styleBonus: number;
    total: number;
    matchedAcc: string[];
    isStyleMatch: boolean;
    isCategoryMatch: boolean;
}

export default function FashionRunwayModal({
    characterName,
    characterEmoji,
    characterCategory,
    svgMarkup,
    accessories,
    outfitStyle,
    onClose,
}: FashionRunwayModalProps) {
    const [selectedTheme, setSelectedTheme] = useState<RunwayTheme>(RUNWAY_THEMES[0]);
    const [contestPhase, setContestPhase] = useState<"preview" | "walking" | "results">("preview");
    const [flashes, setFlashes] = useState(false);
    const [showHelp, setShowHelp] = useState(false);
    const [results, setResults] = useState<{
        breakdown: ScoreBreakdown;
        trophy: string;
        judges: JudgeFeedback[];
    } | null>(null);

    // Compute live match breakdown
    const computeBreakdown = (theme: RunwayTheme): ScoreBreakdown => {
        const base = 70;
        const isCategoryMatch = theme.preferredCategories.includes(characterCategory);
        const categoryBonus = isCategoryMatch ? 10 : 5;

        const matchedAcc = accessories.filter((acc) => theme.preferredAccessories.includes(acc));
        const accessoryBonus = Math.min(15, matchedAcc.length * 5);

        const isStyleMatch = theme.preferredStyles.some((s) =>
            outfitStyle.toLowerCase().includes(s.toLowerCase())
        );
        const styleBonus = isStyleMatch ? 5 : 2;

        const total = Math.min(100, Math.max(75, base + categoryBonus + accessoryBonus + styleBonus));

        return {
            base,
            categoryBonus,
            accessoryBonus,
            styleBonus,
            total,
            matchedAcc,
            isStyleMatch,
            isCategoryMatch,
        };
    };

    const currentBreakdown = computeBreakdown(selectedTheme);

    const handleSelectTheme = (theme: RunwayTheme) => {
        setSelectedTheme(theme);
        setContestPhase("preview");
        setResults(null);
        sounds.playPop();
    };

    const handleWalkRunway = () => {
        setContestPhase("walking");
        sounds.playCamera();

        // Flash sequence
        setTimeout(() => setFlashes(true), 400);
        setTimeout(() => setFlashes(false), 700);
        setTimeout(() => setFlashes(true), 1100);
        setTimeout(() => setFlashes(false), 1400);

        setTimeout(() => {
            const breakdown = computeBreakdown(selectedTheme);

            const judges: JudgeFeedback[] = [
                {
                    name: "Madame Vivienne",
                    role: "Haute Couture Editor",
                    avatar: "👠",
                    stars: +(breakdown.total / 20).toFixed(1),
                    comment:
                        breakdown.matchedAcc.length > 0
                            ? `Exquisite accessorizing with the ${breakdown.matchedAcc[0]}! Flawlessly tailored for ${selectedTheme.name}.`
                            : `A ravishing silhouette on the catwalk! Impeccable presence and poise.`,
                },
                {
                    name: "Sparkle Stylist Aria",
                    role: "Fantasy Aesthetics Guru",
                    avatar: "✨",
                    stars: +(Math.min(5, (breakdown.total + 2) / 20)).toFixed(1),
                    comment: `${characterName} absolutely commands the spotlight! The harmony between hair and attire is breathtaking.`,
                },
                {
                    name: "Trendsetter Leo",
                    role: "Fashion Week Director",
                    avatar: "🕶️",
                    stars: +(Math.min(5, (breakdown.total - 1) / 20)).toFixed(1),
                    comment: `Pure icon energy! The crowd couldn't take their eyes off the runway. Five-star charisma!`,
                },
            ];

            let trophy = "Gold Catwalk Star 🌟";
            if (breakdown.total >= 95) trophy = "Grand Diamond Laureate 💎";
            else if (breakdown.total >= 90) trophy = "Platinum Runway Icon 🏆";

            setResults({ breakdown, trophy, judges });
            setContestPhase("results");
            sounds.playFanfare();

            try {
                const history = JSON.parse(localStorage.getItem("glamora-runway-trophies") || "[]");
                history.push({
                    character: characterName,
                    theme: selectedTheme.name,
                    score: breakdown.total,
                    trophy,
                    date: new Date().toLocaleDateString(),
                });
                localStorage.setItem("glamora-runway-trophies", JSON.stringify(history.slice(-20)));
            } catch {}
        }, 2200);
    };

    return (
        <div className={styles.overlay} onClick={onClose}>
            <motion.div
                className={styles.modal}
                onClick={(e) => e.stopPropagation()}
                initial={{ opacity: 0, scale: 0.92, y: 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92, y: 15 }}
            >
                {/* Header */}
                <div className={styles.header}>
                    <div className={styles.headerTitle}>
                        <span className={styles.eyebrow}>
                            <Sparkles size={13} /> GLAMORA RUNWAY CONTEST
                        </span>
                        <h2>
                            Catwalk Challenge <span>{selectedTheme.icon}</span>
                        </h2>
                    </div>

                    <div className={styles.headerActions}>
                        <button
                            type="button"
                            className={styles.helpButton}
                            onClick={() => setShowHelp(!showHelp)}
                            title="How to play"
                        >
                            <HelpCircle size={16} /> How it Works
                        </button>
                        <button
                            type="button"
                            className={styles.closeButton}
                            onClick={onClose}
                            aria-label="Close runway modal"
                        >
                            ✕
                        </button>
                    </div>
                </div>

                {/* How to Play Banner (collapsible or permanent) */}
                <AnimatePresence>
                    {showHelp && (
                        <motion.div
                            className={styles.helpGuide}
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                        >
                            <h4>🌟 How the Fashion Runway Contest Works:</h4>
                            <div className={styles.guideSteps}>
                                <div className={styles.guideStep}>
                                    <strong>1. Pick a Theme</strong>
                                    <span>Choose from 5 gala categories (Royal, Fairy, Ocean, Cyber, or Met Gala).</span>
                                </div>
                                <div className={styles.guideStep}>
                                    <strong>2. Match the Aesthetic</strong>
                                    <span>Check the Match Checklist below. Worn accessories & outfits earn bonus points!</span>
                                </div>
                                <div className={styles.guideStep}>
                                    <strong>3. Strut & Win</strong>
                                    <span>Click "Walk the Runway" to walk before 3 expert judges and earn Diamond Laureate trophies!</span>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Theme Selector Ribbon */}
                <div className={styles.themeSelector}>
                    {RUNWAY_THEMES.map((th) => (
                        <button
                            key={th.id}
                            type="button"
                            className={`${styles.themeButton} ${selectedTheme.id === th.id ? styles.activeTheme : ""}`}
                            onClick={() => handleSelectTheme(th)}
                        >
                            <span className={styles.themeIcon}>{th.icon}</span>
                            <span className={styles.themeName}>{th.name}</span>
                        </button>
                    ))}
                </div>

                {/* Main Arena */}
                <div className={styles.runwayArena}>
                    {/* Left: Runway Stage */}
                    <div className={styles.stageContainer}>
                        <div className={styles.spotlight} />
                        <div className={styles.carpet} />

                        {/* Flashing camera effect */}
                        <AnimatePresence>
                            {flashes && (
                                <motion.div
                                    className={styles.flashOverlay}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 0.85 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.12 }}
                                />
                            )}
                        </AnimatePresence>

                        {/* Character Model */}
                        <motion.div
                            className={styles.characterWrapper}
                            animate={
                                contestPhase === "walking"
                                    ? {
                                          y: [0, -18, 0, -18, 0],
                                          scale: [0.94, 1.04, 0.96, 1.04, 1],
                                          rotate: [0, -2, 2, -1, 0],
                                      }
                                    : {
                                          y: [0, -5, 0],
                                      }
                            }
                            transition={{
                                duration: contestPhase === "walking" ? 1.9 : 3.2,
                                repeat: contestPhase === "walking" ? 0 : Infinity,
                                ease: "easeInOut",
                            }}
                        >
                            {svgMarkup ? (
                                <div
                                    className={styles.characterSvg}
                                    dangerouslySetInnerHTML={{ __html: svgMarkup }}
                                />
                            ) : (
                                <span style={{ fontSize: 100 }}>{characterEmoji}</span>
                            )}
                        </motion.div>

                        <div className={styles.modelBadge}>
                            {characterEmoji} {characterName} • {characterCategory}
                        </div>
                    </div>

                    {/* Right: Dynamic Interactive Panel */}
                    <div className={styles.resultsPanel}>
                        {contestPhase === "preview" && (
                            <div className={styles.previewCard}>
                                <div className={styles.themeBanner}>
                                    <div className={styles.themeBannerIcon}>{selectedTheme.icon}</div>
                                    <div>
                                        <h3 className={styles.themeBannerTitle}>{selectedTheme.name}</h3>
                                        <p className={styles.themeBannerDesc}>{selectedTheme.desc}</p>
                                    </div>
                                </div>

                                <div className={styles.checklistSection}>
                                    <div className={styles.checkHeader}>
                                        <Compass size={14} /> STYLE MATCH CHECKLIST
                                    </div>

                                    <div className={styles.checkList}>
                                        <div className={styles.checkItem}>
                                            <span className={styles.checkIcon}>
                                                <CheckCircle2 size={16} color={currentBreakdown.isCategoryMatch ? "#27ae60" : "#d1498b"} />
                                            </span>
                                            <div className={styles.checkText}>
                                                <strong>Category Harmony:</strong> {characterCategory} character
                                                {currentBreakdown.isCategoryMatch ? (
                                                    <span className={styles.bonusTag}>+10 pts (Perfect!)</span>
                                                ) : (
                                                    <span className={styles.bonusTagAlt}>+5 pts (Cross-style fusion)</span>
                                                )}
                                            </div>
                                        </div>

                                        <div className={styles.checkItem}>
                                            <span className={styles.checkIcon}>
                                                <CheckCircle2 size={16} color={currentBreakdown.isStyleMatch ? "#27ae60" : "#d1498b"} />
                                            </span>
                                            <div className={styles.checkText}>
                                                <strong>Outfit Style:</strong> {outfitStyle}
                                                {currentBreakdown.isStyleMatch ? (
                                                    <span className={styles.bonusTag}>+5 pts (Theme Match!)</span>
                                                ) : (
                                                    <span className={styles.bonusTagAlt}>+2 pts</span>
                                                )}
                                            </div>
                                        </div>

                                        <div className={styles.checkItem}>
                                            <span className={styles.checkIcon}>
                                                <CheckCircle2 size={16} color={currentBreakdown.matchedAcc.length > 0 ? "#27ae60" : "#999"} />
                                            </span>
                                            <div className={styles.checkText}>
                                                <strong>Theme Accessories:</strong>{" "}
                                                {currentBreakdown.matchedAcc.length > 0 ? (
                                                    <span>
                                                        {currentBreakdown.matchedAcc.join(", ")}{" "}
                                                        <span className={styles.bonusTag}>
                                                            +{currentBreakdown.accessoryBonus} pts
                                                        </span>
                                                    </span>
                                                ) : (
                                                    <span style={{ color: "#8c6b84" }}>
                                                        None equipped (Recommended: {selectedTheme.preferredAccessories.slice(0, 3).join(", ")})
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Estimated Score Pill */}
                                <div className={styles.readinessBox}>
                                    <div className={styles.readinessHeader}>
                                        <span>Estimated Match Score:</span>
                                        <span className={styles.readinessScore}>{currentBreakdown.total} / 100</span>
                                    </div>
                                    <div className={styles.readinessBar}>
                                        <div
                                            className={styles.readinessFill}
                                            style={{ width: `${currentBreakdown.total}%` }}
                                        />
                                    </div>
                                    <p className={styles.tipText}>
                                        <Lightbulb size={13} style={{ verticalAlign: "-2px", marginRight: 4 }} />
                                        {currentBreakdown.total >= 95
                                            ? "Sensational look! You are in prime position for the Grand Diamond Laureate!"
                                            : currentBreakdown.matchedAcc.length === 0
                                                ? `Tip: Try equipping a ${selectedTheme.preferredAccessories[0]} in Makeover Studio for extra points!`
                                                : "Looking fabulous! Strut your stuff before the judges!"}
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    className={styles.walkButton}
                                    onClick={handleWalkRunway}
                                >
                                    <WandSparkles size={18} />
                                    Walk the Runway Now! ✨
                                </button>
                            </div>
                        )}

                        {contestPhase === "walking" && (
                            <div className={styles.walkingCard}>
                                <div className={styles.walkingSpinner}>✨</div>
                                <h3>Strutting the Catwalk...</h3>
                                <p>The cameras are flashing and the audience is cheering! 📸</p>
                                <div className={styles.walkingProgressBar}>
                                    <motion.div
                                        className={styles.walkingProgressFill}
                                        initial={{ width: "0%" }}
                                        animate={{ width: "100%" }}
                                        transition={{ duration: 2.1, ease: "linear" }}
                                    />
                                </div>
                            </div>
                        )}

                        {contestPhase === "results" && results && (
                            <motion.div
                                className={styles.resultsCard}
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                            >
                                <div className={styles.trophyBanner}>
                                    <div className={styles.trophyBadge}>
                                        <Trophy size={22} style={{ verticalAlign: "-3px", marginRight: 6 }} />
                                        {results.trophy}
                                    </div>
                                    <div className={styles.finalScore}>{results.breakdown.total} / 100</div>

                                    {/* Breakdown Chips */}
                                    <div className={styles.scorePills}>
                                        <span className={styles.scorePill}>Base: {results.breakdown.base}</span>
                                        <span className={styles.scorePill}>Vibe: +{results.breakdown.categoryBonus}</span>
                                        <span className={styles.scorePill}>Accessories: +{results.breakdown.accessoryBonus}</span>
                                        <span className={styles.scorePill}>Style: +{results.breakdown.styleBonus}</span>
                                    </div>
                                </div>

                                <h4 className={styles.judgesHeader}>
                                    <Award size={14} style={{ verticalAlign: "-2px", marginRight: 5 }} />
                                    Official Judges' Critique
                                </h4>

                                <div className={styles.judgesList}>
                                    {results.judges.map((judge, idx) => (
                                        <motion.div
                                            key={judge.name}
                                            className={styles.judgeCard}
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: idx * 0.12 }}
                                        >
                                            <div className={styles.judgeAvatar}>{judge.avatar}</div>
                                            <div className={styles.judgeInfo}>
                                                <div className={styles.judgeHeaderRow}>
                                                    <div>
                                                        <span className={styles.judgeName}>{judge.name}</span>
                                                        <small className={styles.judgeRole}>{judge.role}</small>
                                                    </div>
                                                    <span className={styles.judgeRating}>
                                                        <Star size={12} fill="currentColor" style={{ verticalAlign: "-1px" }} />{" "}
                                                        {judge.stars} / 5.0
                                                    </span>
                                                </div>
                                                <p className={styles.judgeComment}>{judge.comment}</p>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>

                                <div className={styles.resultsActions}>
                                    <button
                                        type="button"
                                        className={styles.walkAgainBtn}
                                        onClick={handleWalkRunway}
                                    >
                                        <RotateCcw size={15} /> Walk Again
                                    </button>
                                    <button
                                        type="button"
                                        className={styles.changeThemeBtn}
                                        onClick={() => setContestPhase("preview")}
                                    >
                                        👑 Switch Theme
                                    </button>
                                </div>
                            </motion.div>
                        )}
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
