import { useCallback, useEffect, useState } from "react";
import { Camera, Download, X } from "lucide-react";
import styles from "./PhotoshootStudio.module.css";
import { sounds } from "../../utils/soundEffects";

type PhotoStudioProps = {
    characterName: string;
    previewElementId?: string;
    outfitSummary?: string;
    onClose: () => void;
};

type BackgroundOption = {
    id: string;
    name: string;
    color: string;
    accent: string;
};

type PhotoEffect = "None" | "Sparkles" | "Hearts" | "Flowers";
type PhotoPose = "Natural" | "Wave" | "Model Pose";
type PhotoFrame = "Standard" | "Magazine" | "Polaroid" | "HoloCard";

const BACKGROUNDS: BackgroundOption[] = [
    { id: "pink", name: "Pink Studio", color: "#ffe0ec", accent: "#f7a8c8" },
    { id: "garden", name: "Flower Garden", color: "#dff5e5", accent: "#9bd7ad" },
    { id: "palace", name: "Royal Palace", color: "#f8e9c8", accent: "#d6b36c" },
    { id: "beach", name: "Dreamy Beach", color: "#d9f2fa", accent: "#8ed2e5" },
    { id: "night", name: "Starry Night", color: "#25264d", accent: "#7778bd" },
    { id: "lavender", name: "Lavender Dream", color: "#eee5ff", accent: "#c4a9ef" },
];

const EFFECTS: PhotoEffect[] = ["None", "Sparkles", "Hearts", "Flowers"];
const POSES: PhotoPose[] = ["Natural", "Wave", "Model Pose"];

const FRAMES: { id: PhotoFrame; name: string; icon: string }[] = [
    { id: "Standard", name: "Classic Studio", icon: "📸" },
    { id: "Magazine", name: "Glamora Vogue", icon: "📰" },
    { id: "Polaroid", name: "Retro Polaroid", icon: "🎞️" },
    { id: "HoloCard", name: "Holo Collector", icon: "💎" },
];

export default function PhotoshootStudio({
    characterName,
    previewElementId = "glamora-character-preview",
    outfitSummary = "Your latest styled look",
    onClose,
}: PhotoStudioProps) {
    const [backgroundId, setBackgroundId] = useState<string>("pink");
    const [effect, setEffect] = useState<PhotoEffect>("Sparkles");
    const [pose, setPose] = useState<PhotoPose>("Natural");
    const [frame, setFrame] = useState<PhotoFrame>("Standard");
    const [characterMarkup, setCharacterMarkup] = useState<string>("");
    const [downloadError, setDownloadError] = useState<string>("");

    const background =
        BACKGROUNDS.find((item) => item.id === backgroundId) ?? BACKGROUNDS[0];

    const getCharacterSvg = useCallback((): string => {
        const element = document.getElementById(previewElementId);

        if (!element) {
            throw new Error(
                `Character preview not found. Add id="${previewElementId}" to the character SVG.`
            );
        }

        const svgElement =
            element instanceof SVGSVGElement
                ? element
                : element.querySelector("svg");

        if (!svgElement) {
            throw new Error("The selected character preview does not contain an SVG.");
        }

        const clonedSvg = svgElement.cloneNode(true) as SVGSVGElement;
        clonedSvg.setAttribute("xmlns", "http://www.w3.org/2000/svg");
        clonedSvg.setAttribute("width", "300");
        clonedSvg.setAttribute("height", "500");

        if (!clonedSvg.getAttribute("viewBox")) {
            clonedSvg.setAttribute("viewBox", "0 0 300 500");
        }

        // Remove CSS-module class names so the exported SVG does not depend on the page CSS.
        clonedSvg.removeAttribute("class");
        clonedSvg.querySelectorAll("[class]").forEach((node) => {
            node.removeAttribute("class");
        });

        return new XMLSerializer().serializeToString(clonedSvg);
    }, [previewElementId]);

    useEffect(() => {
        const refreshPreview = () => {
            try {
                setCharacterMarkup(getCharacterSvg());
                setDownloadError("");
            } catch (error) {
                setCharacterMarkup("");
                setDownloadError(
                    error instanceof Error ? error.message : "Unable to load the character preview."
                );
            }
        };

        refreshPreview();

        const target = document.getElementById(previewElementId);
        if (!target) {
            return undefined;
        }

        const observer = new MutationObserver(refreshPreview);
        observer.observe(target, {
            attributes: true,
            childList: true,
            characterData: true,
            subtree: true,
        });

        return () => observer.disconnect();
    }, [getCharacterSvg, previewElementId]);

    const getDecorationMarkup = (): string => {
        if (effect === "Sparkles") {
            return `<g fill="#fff" opacity=".95">
        <path d="M55 90l5 13 13 5-13 5-5 13-5-13-13-5 13-5z"/>
        <path d="M340 135l4 10 10 4-10 4-4 10-4-10-10-4 10-4z"/>
        <path d="M300 390l5 12 12 5-12 5-5 12-5-12-12-5 12-5z"/>
        <circle cx="80" cy="310" r="4"/><circle cx="325" cy="270" r="5"/>
      </g>`;
        }

        if (effect === "Hearts") {
            return `<g fill="#f47ca8" opacity=".9">
        <path d="M55 120c-20-15-40 10 0 38 40-28 20-53 0-38z"/>
        <path d="M330 185c-17-13-34 9 0 32 34-23 17-45 0-32z"/>
        <path d="M65 390c-14-11-28 8 0 27 28-19 14-38 0-27z"/>
      </g>`;
        }

        if (effect === "Flowers") {
            return `<g fill="#f6a6c8" stroke="#fff" stroke-width="2">
        <g transform="translate(65 145)"><circle cy="-12" r="9"/><circle cx="12" r="9"/><circle cy="12" r="9"/><circle cx="-12" r="9"/><circle r="6" fill="#f6d66b"/></g>
        <g transform="translate(335 325)"><circle cy="-12" r="9"/><circle cx="12" r="9"/><circle cy="12" r="9"/><circle cx="-12" r="9"/><circle r="6" fill="#f6d66b"/></g>
      </g>`;
        }

        return "";
    };

    const handleDownload = () => {
        setDownloadError("");
        sounds.playCamera();

        try {
            const characterSvg = getCharacterSvg();
            const innerSvg = characterSvg
                .replace(/<\?xml[^>]*\?>/g, "")
                .replace(/^<svg\b[^>]*>/i, "")
                .replace(/<\/svg>\s*$/i, "");

            const poseTransform =
                pose === "Model Pose"
                    ? "rotate(-4 150 250)"
                    : pose === "Wave"
                        ? "rotate(2 150 250)"
                        : "rotate(0 150 250)";

            const safeName = escapeXml(characterName || "Character");
            const backgroundTextColor = background.id === "night" ? "#ffffff" : "#573d58";

            let fullSvg = "";

            if (frame === "Magazine") {
                fullSvg = `
        <svg xmlns="http://www.w3.org/2000/svg" width="700" height="920" viewBox="0 0 700 920">
          <defs>
            <linearGradient id="studioBackground" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="${background.color}"/>
              <stop offset="100%" stop-color="${background.accent}"/>
            </linearGradient>
          </defs>
          <rect width="700" height="920" fill="url(#studioBackground)"/>
          <circle cx="350" cy="420" r="260" fill="#ffffff" opacity=".16"/>
          ${getDecorationMarkup()}
          <g transform="translate(200 170)">
            <g transform="${poseTransform}">
              ${innerSvg}
            </g>
          </g>
          <!-- Magazine Masthead -->
          <text x="350" y="85" text-anchor="middle" font-family="Georgia, serif" font-size="62" font-weight="900" letter-spacing="8" fill="#ffffff" filter="drop-shadow(0 3px 6px rgba(0,0,0,0.4))">GLAMORA</text>
          <text x="350" y="115" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="800" letter-spacing="3" fill="#ffffff" opacity="0.95">INTERNATIONAL FASHION ISSUE • SPECIAL EDITION</text>
          
          <!-- Headlines -->
          <rect x="50" y="730" width="130" height="26" rx="4" fill="#e02878"/>
          <text x="115" y="747" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="900" fill="#ffffff" letter-spacing="1">STYLE ICON</text>
          <text x="50" y="795" font-family="Arial, sans-serif" font-size="38" font-weight="900" fill="#ffffff">${safeName}</text>
          <text x="50" y="825" font-family="Arial, sans-serif" font-size="16" font-weight="700" fill="#ffffff" opacity="0.95">THE NEW FACE OF GLAMOUR &amp; MAGIC</text>
          
          <!-- Barcode -->
          <rect x="560" y="790" width="90" height="45" fill="#ffffff" rx="4"/>
          <text x="605" y="818" text-anchor="middle" font-family="monospace" font-size="14" fill="#000000" letter-spacing="2">|||||||||||</text>
          <text x="605" y="830" text-anchor="middle" font-family="Arial, sans-serif" font-size="8" fill="#555555">0 71234 56789</text>
        </svg>`;
            } else if (frame === "Polaroid") {
                fullSvg = `
        <svg xmlns="http://www.w3.org/2000/svg" width="700" height="880" viewBox="0 0 700 880">
          <defs>
            <linearGradient id="studioBackground" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="${background.color}"/>
              <stop offset="100%" stop-color="${background.accent}"/>
            </linearGradient>
          </defs>
          <rect width="700" height="880" fill="#f5edf2"/>
          <!-- Polaroid White Border -->
          <rect x="35" y="35" width="630" height="810" rx="12" fill="#ffffff"/>
          <!-- Photo Canvas -->
          <rect x="65" y="65" width="570" height="660" rx="6" fill="url(#studioBackground)"/>
          <circle cx="350" cy="380" r="230" fill="#ffffff" opacity=".18"/>
          ${getDecorationMarkup()}
          <g transform="translate(200 145)">
            <g transform="${poseTransform}">
              ${innerSvg}
            </g>
          </g>
          <text x="350" y="790" text-anchor="middle" font-family="'Comic Sans MS', cursive, sans-serif" font-size="34" font-weight="700" fill="#442a44">${safeName} • Glamora Moments ♡</text>
        </svg>`;
            } else if (frame === "HoloCard") {
                fullSvg = `
        <svg xmlns="http://www.w3.org/2000/svg" width="700" height="880" viewBox="0 0 700 880">
          <defs>
            <linearGradient id="holoBorder" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#ffd700"/>
              <stop offset="35%" stop-color="#ff69b4"/>
              <stop offset="70%" stop-color="#a855f7"/>
              <stop offset="100%" stop-color="#06b6d4"/>
            </linearGradient>
            <linearGradient id="studioBackground" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="${background.color}"/>
              <stop offset="100%" stop-color="${background.accent}"/>
            </linearGradient>
          </defs>
          <rect width="700" height="880" rx="30" fill="url(#holoBorder)"/>
          <rect x="18" y="18" width="664" height="844" rx="20" fill="url(#studioBackground)"/>
          <circle cx="350" cy="380" r="240" fill="#ffffff" opacity=".2"/>
          ${getDecorationMarkup()}
          <g transform="translate(200 150)">
            <g transform="${poseTransform}">
              ${innerSvg}
            </g>
          </g>
          <!-- Holo Card Header & Footer -->
          <rect x="40" y="40" width="620" height="42" rx="10" fill="#ffffff" opacity="0.85"/>
          <text x="60" y="68" font-family="Arial, sans-serif" font-size="20" font-weight="900" fill="#581c87">★ ${safeName.toUpperCase()}</text>
          <text x="635" y="67" text-anchor="end" font-family="Arial, sans-serif" font-size="13" font-weight="900" fill="#be185d">ULTRA RARE ★★★</text>
          
          <rect x="40" y="780" width="620" height="55" rx="12" fill="#ffffff" opacity="0.85"/>
          <text x="350" y="814" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="800" fill="#4a154b">GLAMORA LEGENDARY STYLE COLLECTION</text>
        </svg>`;
            } else {
                fullSvg = `
        <svg xmlns="http://www.w3.org/2000/svg" width="700" height="850" viewBox="0 0 700 850">
          <defs>
            <linearGradient id="studioBackground" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="${background.color}"/>
              <stop offset="100%" stop-color="${background.accent}"/>
            </linearGradient>
          </defs>
          <rect width="700" height="850" fill="url(#studioBackground)"/>
          <circle cx="350" cy="365" r="245" fill="#ffffff" opacity=".18"/>
          ${getDecorationMarkup()}
          <g transform="translate(200 145)">
            <g transform="${poseTransform}">
              ${innerSvg}
            </g>
          </g>
          <text x="350" y="745" text-anchor="middle" font-family="Arial, sans-serif" font-size="34" font-weight="700" fill="${backgroundTextColor}">${safeName}</text>
          <text x="350" y="785" text-anchor="middle" font-family="Arial, sans-serif" font-size="18" fill="${backgroundTextColor}">GLAMORA • PHOTO STUDIO</text>
        </svg>`;
            }

            const blob = new Blob([fullSvg], {
                type: "image/svg+xml;charset=utf-8",
            });
            const objectUrl = URL.createObjectURL(blob);
            const link = document.createElement("a");

            link.href = objectUrl;
            link.download = `${(characterName || "character")
                .trim()
                .replace(/\s+/g, "-")
                .toLowerCase()}-glamora-${frame.toLowerCase()}.svg`;

            document.body.appendChild(link);
            link.click();
            link.remove();
            window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
        } catch (error) {
            setDownloadError(
                error instanceof Error ? error.message : "Unable to export the photoshoot."
            );
        }
    };

    return (
       <div
    className={styles.overlay}
    onClick={(event) => event.stopPropagation()}
>
            <section className={styles.panel} aria-label="Photo Studio">
                <header className={styles.header}>
                    <div>
                        <div className={styles.eyebrow}>
                            <Camera size={15} /> GLAMORA CREATIVE SPACE
                        </div>
                        <h2>Photo Studio</h2>
                        <p className={styles.subheading}>
                            Create a photoshoot for {characterName}.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        className={styles.closeButton}
                        aria-label="Close Photo Studio"
                    >
                        <X size={21} />
                    </button>
                </header>

                <div className={styles.content}>
                    <div className={styles.previewColumn}>
                        <div
                            className={`${styles.photoFrame} ${pose === "Wave"
                                ? styles.pose_wave
                                : pose === "Model Pose"
                                    ? styles.pose_model
                                    : styles.pose_idle
                                } ${
                                    frame === "Magazine"
                                        ? styles.frame_magazine
                                        : frame === "Polaroid"
                                            ? styles.frame_polaroid
                                            : frame === "HoloCard"
                                                ? styles.frame_holocard
                                                : ""
                                }`}
                            style={{
                                background: `linear-gradient(145deg, ${background.color}, ${background.accent})`,
                            }}
                        >
                            {frame === "Magazine" && (
                                <div className={styles.magazineOverlay}>
                                    <div>
                                        <h1 className={styles.magazineTitle}>GLAMORA</h1>
                                        <div className={styles.magazineIssue}>INTERNATIONAL ISSUE • FASHION EDITION</div>
                                    </div>
                                    <div className={styles.magazineHeadlines}>
                                        <div className={styles.magazineTagline}>STYLE ICON</div>
                                        <div className={styles.magazineSubline}>THE NEW FACE OF GLAMOUR & MAGIC</div>
                                    </div>
                                </div>
                            )}

                            {frame === "Polaroid" && (
                                <div className={styles.polaroidHandwritten}>
                                    {characterName} • Glamora Moments ♡
                                </div>
                            )}

                            {frame === "HoloCard" && (
                                <div className={styles.holoBadge}>
                                    ★ ULTRA RARE STYLE CARD ★
                                </div>
                            )}

                            <div className={styles.sceneLabel}>{background.name}</div>

                            {["Sparkles", "Hearts", "Flowers"].includes(effect) &&
                                Array.from({ length: 5 }, (_, index) => (
                                    <span
                                        key={`${effect}-${index}`}
                                        className={`${styles.decoration} ${styles[`decoration${index}`]}`}
                                        aria-hidden="true"
                                    >
                                        {effect === "Sparkles"
                                            ? "✦"
                                            : effect === "Hearts"
                                                ? "♡"
                                                : "✿"}
                                    </span>
                                ))}

                            <div className={styles.character}>
                                {characterMarkup ? (
                                    <div
                                        className={styles.characterSvg}
                                        role="img"
                                        aria-label={`${characterName}'s current makeover`}
                                        dangerouslySetInnerHTML={{ __html: characterMarkup }}
                                    />
                                ) : (
                                    <div className={styles.characterFallback} aria-label="Character preview loading">
                                        ✨
                                    </div>
                                )}
                            </div>

                            <div className={styles.photoCaption}>
                                <span>✧</span>
                                <strong>{characterName}</strong>
                                <small>GLAMORA PHOTO STUDIO</small>
                            </div>
                        </div>

                        <div className={styles.photoActions}>
                            <button type="button" className={styles.resetButton} onClick={() => {
                                setBackgroundId("pink");
                                setEffect("Sparkles");
                                setPose("Natural");
                            }}>
                                <X size={16} /> Reset
                            </button>
                            <button type="button" className={styles.captureButton} onClick={handleDownload} disabled={!characterMarkup}>
                                <Download size={17} /> Capture Photoshoot
                            </button>
                        </div>
                        <p className={styles.downloadHint}>Capture your styled character with the selected scene and effects.</p>
                        <p className={styles.outfitSummary}>{outfitSummary}</p>
                    </div>

                    <div className={styles.controls}>
                        <div>
                            <h3>Choose a background</h3>
                            <div className={styles.sceneGrid}>
                                {BACKGROUNDS.map((item) => (
                                    <button
                                        type="button"
                                        key={item.id}
                                        onClick={() => setBackgroundId(item.id)}
                                        className={`${styles.sceneOption} ${backgroundId === item.id ? styles.selected : ""
                                            }`}
                                        style={{
                                            background: `linear-gradient(135deg, ${item.color}, ${item.accent})`,
                                        }}
                                        aria-pressed={backgroundId === item.id}
                                    >
                                        <span
                                            className={styles.sceneSwatch}
                                            style={{ background: `linear-gradient(135deg, ${item.color}, ${item.accent})` }}
                                            aria-hidden="true"
                                        >
                                            {backgroundId === item.id ? "✓" : "✧"}
                                        </span>
                                        <span>{item.name}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div>
                            <h3>Choose a pose</h3>
                            <div className={styles.poseGrid}>
                                {POSES.map((item) => (
                                    <button
                                        type="button"
                                        key={item}
                                        onClick={() => setPose(item)}
                                        className={`${styles.poseOption} ${pose === item ? styles.selected : ""
                                            }`}
                                        aria-pressed={pose === item}
                                    >
                                        <span aria-hidden="true">{item === "Natural" ? "🧍" : item === "Wave" ? "👋" : "💃"}</span>

                                        {item}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div>
                            <h3>Choose an effect</h3>
                            <div className={styles.effectGrid}>

                                {EFFECTS.map((item) => (
                                    <button
                                        type="button"
                                        key={item}
                                        onClick={() => setEffect(item)}
                                        className={`${styles.effectOption} ${effect === item ? styles.selected : ""
                                            }`}
                                        aria-pressed={effect === item}
                                    >
                                        <span aria-hidden="true">
                                            {item === "None"
                                                ? "○"
                                                : item === "Sparkles"
                                                    ? "✨"
                                                    : item === "Hearts"
                                                        ? "♡"
                                                        : "✿"}
                                        </span>
                                        {item}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div>
                            <h3>Choose frame style</h3>
                            <div className={styles.frameGrid}>
                                {FRAMES.map((item) => (
                                    <button
                                        type="button"
                                        key={item.id}
                                        onClick={() => {
                                            setFrame(item.id);
                                            sounds.playPop();
                                        }}
                                        className={`${styles.frameOption} ${frame === item.id ? styles.selected : ""}`}
                                        aria-pressed={frame === item.id}
                                    >
                                        <span aria-hidden="true">{item.icon}</span>
                                        <span>{item.name}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {downloadError && (
                            <p role="alert" className={styles.error}>
                                {downloadError}
                            </p>
                        )}
                    </div>
                </div>
            </section>
        </div>
    );
}

function escapeXml(value: string): string {
    return value.replace(/[<>&'"]/g, (character) => {
        const entities: Record<string, string> = {
            "<": "&lt;",
            ">": "&gt;",
            "&": "&amp;",
            "'": "&apos;",
            '"': "&quot;",
        };

        return entities[character];
    });
}
