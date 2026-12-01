import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
    Heart,
    RotateCcw,
    Sparkles,
    Check,
    Camera,
    Download,
} from "lucide-react";

import DressArtwork from "./DressArtwork";
import MixMatchArtwork from "./MixMatchArtwork";
import SavedLooksGallery, { type SavedLook } from "./SavedLooksGallery";
import { characters } from "../../data/characters";
import styles from "./CharacterMakeover.module.css";
import FashionRunwayModal from "./FashionRunwayModal";
import { sounds } from "../../utils/soundEffects";

type Tab =
    | "Dresses"
    | "Tops"
    | "Bottoms"
    | "Outerwear"
    | "Hairstyles"
    | "Shoes"
    | "Makeup"
    | "Accessories";

type MakeupArea = "eyes" | "lips" | "cheeks";
type CharacterAction = "idle" | "wave" | "dance" | "pose";

type StyleOption = {
    name: string;
    icon: string;
    color: string;
};

type MakeupTool = {
    name: string;
    icon: string;
    area: MakeupArea;
    defaultColor: string;
    colors: string[];
};

const options: Record<Exclude<Tab, "Makeup">, StyleOption[]> = {
    Dresses: [
        { name: "Princess Ball Gown", icon: "👸", color: "#ed91c4" },
        { name: "Classic A-Line Dress", icon: "👗", color: "#a77be5" },
        { name: "Mermaid Gown", icon: "🧜‍♀️", color: "#78bde9" },
        { name: "Party Dress", icon: "💃", color: "#e8798d" },
        { name: "Casual T-Shirt and Jeans", icon: "👖", color: "#78cbb1" },
        { name: "Cute Skirt Outfit", icon: "🎀", color: "#c0a0e8" },
        { name: "Fantasy Fairy Dress", icon: "🧚‍♀️", color: "#f3c75e" },
        { name: "Royal Evening Gown", icon: "✨", color: "#bd6caa" },
    ],

    Tops: [
        { name: "T-Shirt", icon: "👕", color: "#ed91c4" },
        { name: "Blouse", icon: "👚", color: "#a77be5" },
        { name: "Crop Top", icon: "🎀", color: "#e8798d" },
        { name: "Sleeveless Top", icon: "🌸", color: "#78bde9" },
        { name: "Fancy Top", icon: "✨", color: "#f3c75e" },
    ],

    Bottoms: [
        { name: "Jeans", icon: "👖", color: "#628dc7" },
        { name: "Wide Leg Pants", icon: "👖", color: "#9875c7" },
        { name: "Mini Skirt", icon: "🩷", color: "#ed91c4" },
        { name: "Pleated Skirt", icon: "🎀", color: "#a77be5" },
        { name: "Shorts", icon: "🩳", color: "#78bde9" },
    ],

    Outerwear: [
        { name: "None", icon: "❌", color: "#eeeeee" },
        { name: "Jacket", icon: "🧥", color: "#9875c7" },
        { name: "Cardigan", icon: "🧶", color: "#e8798d" },
    ],

    Hairstyles: [
        { name: "Long", icon: "💇‍♀️", color: "#75462f" },
        { name: "Curly", icon: "👩‍🦱", color: "#98603a" },
        { name: "Short", icon: "💇", color: "#49312c" },
        { name: "Braided", icon: "👧", color: "#b17a42" },
        { name: "Ponytail", icon: "👱‍♀️", color: "#d3a052" },
        { name: "Wavy", icon: "👩", color: "#754a36" },
        { name: "Golden Blonde", icon: "✨", color: "#d5a64b" },
        { name: "Raven Black", icon: "🖤", color: "#302735" },
    ],

    Shoes: [
        { name: "Rose Flats", icon: "🥿", color: "#d978a5" },
        { name: "Princess Heels", icon: "👠", color: "#bd6caa" },
        { name: "White Sneakers", icon: "👟", color: "#f4eff5" },
        { name: "Golden Shoes", icon: "✨", color: "#d6ad52" },
        { name: "Purple Boots", icon: "👢", color: "#9875c7" },
        { name: "Blue Shoes", icon: "🩵", color: "#77b9df" },
        { name: "Rainbow Sneakers", icon: "🌈", color: "#d88ac1" },
        { name: "Glitter Ballet Flats", icon: "🩰", color: "#e8a5c8" },
        { name: "Cozy Ankle Boots", icon: "🥾", color: "#b58a72" },
        { name: "Silver Party Shoes", icon: "✨", color: "#c7c9e8" },
        { name: "Flower Sandals", icon: "🌼", color: "#e9bd75" },
        { name: "Star Sneakers", icon: "⭐", color: "#8bbbe8" },
    ],

    Accessories: [
        { name: "Crown", icon: "👑", color: "#f5cf62" },
        { name: "Earrings", icon: "💎", color: "#8bd4e8" },
        { name: "Necklace", icon: "📿", color: "#e6c5e4" },
        { name: "Glasses", icon: "👓", color: "#654b75" },
        { name: "Flower", icon: "🌺", color: "#ed8fb8" },
        { name: "Wings", icon: "🦋", color: "#a99be9" },
        { name: "Hair Bow", icon: "🎀", color: "#e98bb9" },
        { name: "Magic Wand", icon: "🪄", color: "#c0a0e8" },
        { name: "Star Hair Clips", icon: "⭐", color: "#f5cf62" },
        { name: "Pearl Bracelet", icon: "📿", color: "#e8d8ee" },
        { name: "Heart Handbag", icon: "👜", color: "#e98bb9" },
        { name: "Butterfly Hairband", icon: "🦋", color: "#a99be9" },
        { name: "Tiara", icon: "💫", color: "#d8b45d" },
        { name: "Cute Backpack", icon: "🎒", color: "#8bbbe8" },
        { name: "Flower Anklet", icon: "🌸", color: "#ed8fb8" },
    ],
};

const makeupTools: MakeupTool[] = [
    {
        name: "Eyeliner",
        icon: "🖊️",
        area: "eyes",
        defaultColor: "#34223c",
        colors: ["#34223c", "#171717", "#513b64", "#59413c", "#754b55"],
    },
    {
        name: "Eyeshadow",
        icon: "🎨",
        area: "eyes",
        defaultColor: "#bd83d4",
        colors: [
            "#bd83d4", "#e9a5ce", "#8e72c7", "#a7c7e7",
            "#e9bd75", "#d98b9e", "#a7c99c", "#6d597a",
            "#c084fc", "#e6b8a2", "#795548", "#d4af37",
        ],
    },
    {
        name: "Mascara",
        icon: "🖌️",
        area: "eyes",
        defaultColor: "#30213b",
        colors: ["#30213b", "#171717", "#59413c"],
    },
    {
        name: "Lipstick",
        icon: "💄",
        area: "lips",
        defaultColor: "#e65387",
        colors: [
            "#e65387", "#c2185b", "#8b1e3f", "#e75480",
            "#f08080", "#b56576", "#9b2226", "#d62828",
            "#a4133c", "#d88ca0", "#bd6caa", "#8e4585",
        ],
    },
    {
        name: "Blush",
        icon: "🌸",
        area: "cheeks",
        defaultColor: "#ef7d9e",
        colors: [
            "#ef7d9e", "#f4a6a6", "#e88d9a",
            "#d96c8a", "#f2b5c4", "#c96b75",
        ],
    },
    {
        name: "Highlighter",
        icon: "✨",
        area: "cheeks",
        defaultColor: "#fff0c9",
        colors: ["#fff0c9", "#f4d7a1", "#f5c9dc", "#f7e7ef", "#e8d5ff"],
    },
];

const tabs: Tab[] = [
    "Dresses",
    "Tops",
    "Bottoms",
    "Outerwear",
    "Hairstyles",
    "Shoes",
    "Makeup",
    "Accessories",
];

const fashionColors = [
    "#ed91c4",
    "#e8798d",
    "#a77be5",
    "#78bde9",
    "#78cbb1",
    "#f3c75e",
    "#f4eff5",
    "#49312c",
    "#302735",
    "#ffffff",
];

const createEmptyMakeup = (): Record<MakeupArea, Record<string, string>> => ({
    eyes: {},
    lips: {},
    cheeks: {},
});


type PhotoshootStudioProps = {
    characterName: string;
    characterEmoji: string;
    outfitStyle: string;
    fashionMode: "dress" | "separates";
    top: string;
    bottom: string;
    outerwear: string;
    hair: string;
    shoes: string;
    accessories: string[];
    onClose: () => void;
    onSaveLook: () => void;
};

function PhotoshootStudio({
    characterName, characterEmoji, outfitStyle, fashionMode, top, bottom,
    outerwear, hair, shoes, accessories, onClose, onSaveLook,
}: PhotoshootStudioProps) {
    const [scene, setScene] = useState(0);
    const [pose, setPose] = useState("Model Pose");
    const [effects, setEffects] = useState<string[]>(["✨"]);
    const [svgMarkup, setSvgMarkup] = useState("");

    const backgrounds = [
        { name: "Pink Studio", start: "#ffe1ee", end: "#f7b9d7", text: "#75445f" },
        { name: "Flower Garden", start: "#dff5df", end: "#b8e4c5", text: "#41694c" },
        { name: "Royal Palace", start: "#f8e9bd", end: "#e8c5a0", text: "#75532c" },
        { name: "Dreamy Beach", start: "#c9eff5", end: "#f9e6c9", text: "#376b79" },
        { name: "Starry Night", start: "#302b59", end: "#8b70a9", text: "#ffffff" },
        { name: "Lavender Dream", start: "#eee2ff", end: "#d8c5f4", text: "#674b88" },
    ];
    const selectedScene = backgrounds[scene];

    const captureCharacter = () => {
        const source = document.querySelector<SVGSVGElement>("#glamora-character-preview");
        if (!source) return "";
        const clone = source.cloneNode(true) as SVGSVGElement;
        clone.removeAttribute("id");
        clone.removeAttribute("class");
        clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
        clone.setAttribute("width", "300");
        clone.setAttribute("height", "500");
        clone.querySelectorAll('[role="button"]').forEach((node) => node.remove());
        return clone.outerHTML;
    };

    // Keep the photoshoot preview synchronized with the current makeover.
    useEffect(() => {
        const frame = requestAnimationFrame(() => setSvgMarkup(captureCharacter()));
        return () => cancelAnimationFrame(frame);
    }, []);

    const toggleEffect = (effect: string) => {
        setEffects((current) => current.includes(effect)
            ? current.filter((item) => item !== effect)
            : [...current, effect]);
    };

    const downloadSnapshot = () => {
        const currentSvg = captureCharacter() || svgMarkup;
        if (!currentSvg) return;
        const decorations = effects.map((effect, index) => {
            const spots = [[65, 125], [530, 155], [75, 390], [520, 420], [95, 265], [485, 285]];
            const [x, y] = spots[index % spots.length];
            return `<text x="${x}" y="${y}" font-size="32" text-anchor="middle">${effect}</text>`;
        }).join("");
        const title = characterName.replace(/[<>&"]/g, "");
        const artwork = currentSvg.replace(/<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "");
        const output = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="700" viewBox="0 0 600 700"><defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${selectedScene.start}"/><stop offset="100%" stop-color="${selectedScene.end}"/></linearGradient></defs><rect width="600" height="700" rx="30" fill="url(#bg)"/><circle cx="300" cy="315" r="215" fill="#fff" opacity=".2"/>${decorations}<g transform="translate(150 85)">${artwork}</g><text x="300" y="635" text-anchor="middle" font-family="Arial,sans-serif" font-size="28" font-weight="bold" fill="${selectedScene.text}">${title}</text><text x="300" y="666" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" letter-spacing="2" fill="${selectedScene.text}">GLAMORA • YOUR STYLE, YOUR MOMENT</text></svg>`;
        const blob = new Blob([output], { type: "image/svg+xml;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `glamora-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-photoshoot.svg`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(url);
    };

    const outfitDescription = fashionMode === "dress"
        ? outfitStyle
        : `${top} + ${bottom}${outerwear !== "None" ? ` + ${outerwear}` : ""}`;

    const panelStyle: React.CSSProperties = {
        position: "fixed", inset: 0, zIndex: 1300, background: "rgba(35,22,39,.76)",
        backdropFilter: "blur(10px)", display: "grid", placeItems: "center", padding: 16,
    };
    const cardStyle: React.CSSProperties = {
        width: "min(1050px, 100%)", maxHeight: "94vh", overflowY: "auto",
        background: "#fffafd", borderRadius: 22, padding: 22, boxShadow: "0 24px 80px #160b1e66",
    };
    const controlStyle: React.CSSProperties = {
        border: "1px solid #ead8e8", borderRadius: 11, padding: "9px 12px",
        background: "white", color: "#684b68", cursor: "pointer", fontWeight: 600,
    };
    const selectedStyle: React.CSSProperties = { ...controlStyle, border: "2px solid #d47bab", background: "#fff0f7", color: "#a34f83" };

    return (
        <motion.div style={panelStyle} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
            <motion.section style={cardStyle} initial={{ y: 20, scale: .98 }} animate={{ y: 0, scale: 1 }} exit={{ y: 15 }} onClick={(event) => event.stopPropagation()} role="dialog" aria-modal="true" aria-label="Photoshoot Studio">
                <style>{`@keyframes glamoraDance { 0%, 100% { transform: rotate(-5deg) translateY(0); } 50% { transform: rotate(5deg) translateY(-8px); } }`}</style>
                <header style={{ display: "flex", justifyContent: "space-between", gap: 16, alignItems: "flex-start", marginBottom: 20 }}>
                    <div><span style={{ color: "#b45b91", fontSize: 11, fontWeight: 800, letterSpacing: 1.5 }}>📸 GLAMORA PHOTOSHOOT STUDIO</span><h2 style={{ color: "#432b43", margin: "8px 0 4px" }}>It's Photoshoot Time!</h2><p style={{ color: "#927b90", margin: 0 }}>Choose a scene, strike a pose and capture your style.</p></div>
                    <button type="button" onClick={onClose} aria-label="Close photoshoot" style={{ ...controlStyle, borderRadius: "50%", width: 40, height: 40, padding: 0, fontSize: 20 }}>×</button>
                </header>
                <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1.05fr) minmax(280px,.95fr)", gap: 22 }}>
                    <div>
                        <div style={{ position: "relative", minHeight: 530, border: "7px solid white", borderRadius: 20, overflow: "hidden", background: `linear-gradient(145deg, ${selectedScene.start}, ${selectedScene.end})`, display: "flex", justifyContent: "center", alignItems: "center", boxShadow: "0 10px 30px #75496920" }}>
                            <span style={{ position: "absolute", top: 14, left: 14, padding: "7px 12px", borderRadius: 20, background: "#ffffff99", color: "#694b68", fontSize: 12, fontWeight: 700 }}>{selectedScene.name}</span>
                            {effects.map((effect, index) => <span key={effect} style={{ position: "absolute", fontSize: 28, top: `${18 + index * 13}%`, right: index % 2 ? "12%" : undefined, left: index % 2 ? undefined : "12%" }}>{effect}</span>)}
                            <div style={{ position: "absolute", inset: "45px 8% 48px", display: "flex", justifyContent: "center", alignItems: "center", transform: pose === "Model Pose" ? "rotate(3deg)" : pose === "Wave" ? "rotate(-3deg)" : pose === "Dance" ? "rotate(5deg)" : "none", animation: pose === "Dance" ? "glamoraDance 1.2s ease-in-out infinite" : "none" }}>
                                {svgMarkup ? <div style={{ width: "100%", height: "100%" }} dangerouslySetInnerHTML={{ __html: svgMarkup }} /> : <span style={{ fontSize: 130 }}>{characterEmoji}</span>}
                            </div>
                            <div style={{ position: "absolute", bottom: 12, display: "flex", flexDirection: "column", alignItems: "center", color: selectedScene.text }}><span style={{ fontSize: 22 }}>{characterEmoji}</span><strong style={{ fontSize: 20 }}>{characterName}</strong><small style={{ letterSpacing: 2, fontSize: 9 }}>GLAMORA FASHION EDITION</small></div>
                        </div>
                        <button type="button" onClick={downloadSnapshot} style={{ ...selectedStyle, width: "100%", marginTop: 12, padding: 13, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, background: "linear-gradient(135deg,#d875a8,#a879d3)", color: "white" }}><Download size={17} /> Download Snapshot (SVG)</button>
                        <button type="button" onClick={() => { onSaveLook(); }} style={{ ...selectedStyle, width: "100%", marginTop: 8, padding: 13 }}>💗 Save this styled look to My Wardrobe</button>
                        <p style={{ textAlign: "center", color: "#9b8797", fontSize: 11 }}>Your snapshot is downloaded as an SVG image.</p>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                        <div><h3 style={{ color: "#543c55", margin: "0 0 10px" }}>✨ Choose Your Background</h3><div style={{ display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: 8 }}>{backgrounds.map((item, index) => <button type="button" key={item.name} onClick={() => setScene(index)} style={scene === index ? selectedStyle : controlStyle}>{item.name}</button>)}</div></div>
                        <div><h3 style={{ color: "#543c55", margin: "0 0 10px" }}>📸 Strike a Pose</h3><div style={{ display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: 8 }}>{["Natural", "Wave", "Dance", "Model Pose"].map((item) => <button type="button" key={item} onClick={() => setPose(item)} style={pose === item ? selectedStyle : controlStyle}>{item}</button>)}</div></div>
                        <div><h3 style={{ color: "#543c55", margin: "0 0 10px" }}>💗 Add Some Magic</h3><div style={{ display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: 8 }}>{["✨", "💗", "🦋", "🌸"].map((item) => <button type="button" key={item} onClick={() => toggleEffect(item)} style={effects.includes(item) ? selectedStyle : controlStyle}>{item} {item === "✨" ? "Sparkles" : item === "💗" ? "Hearts" : item === "🦋" ? "Butterflies" : "Flowers"}</button>)}</div></div>
                        <div style={{ padding: 15, borderRadius: 14, background: "linear-gradient(135deg,#fff3f8,#f7f0ff)", color: "#806b80" }}><h3 style={{ color: "#543c55", margin: "0 0 9px" }}>👗 Your Styled Look</h3><p style={{ margin: "5px 0", fontSize: 13 }}><b>Outfit:</b> {outfitDescription}</p><p style={{ margin: "5px 0", fontSize: 13 }}><b>Hairstyle:</b> {hair}</p><p style={{ margin: "5px 0", fontSize: 13 }}><b>Shoes:</b> {shoes}</p><p style={{ margin: "5px 0", fontSize: 13 }}><b>Accessories:</b> {accessories.length ? accessories.join(", ") : "None"}</p></div>
                    </div>
                </div>
            </motion.section>
        </motion.div>
    );
}

export default function CharacterMakeover({
    characterName: propCharacterName,
    characterEmoji: propCharacterEmoji,
    characterCategory: propCharacterCategory,
    initialTab = "Dresses",
    initialMysteryItem,
    onClose,
}: {
    characterName: string;
    characterEmoji: string;
    characterCategory: string;
    initialTab?: Tab | "Photoshoot";
    initialMysteryItem?: string | null;
    onClose: () => void;
}) {
    const [selectedChar, setSelectedChar] = useState(() => {
        return characters.find(c => c.name === propCharacterName) ?? {
            id: 0,
            name: propCharacterName,
            emoji: propCharacterEmoji,
            category: propCharacterCategory,
            description: "",
            personality: "",
            colors: "pink" as const
        };
    });

    const characterName = selectedChar.name;
    const characterEmoji = selectedChar.emoji;
    const characterCategory = selectedChar.category;
    const skinTones: Record<string, [string, string]> = {
        "🏻": ["#f8d9c4", "#e5b49a"],
        "🏼": ["#f2c9a8", "#d99f7e"],
        "🏽": ["#dba47d", "#b97855"],
        "🏾": ["#b9825f", "#89563d"],
        "🏿": ["#8c5a42", "#633c2c"],
    };
    const skinModifier = Array.from(characterEmoji).find((part) => skinTones[part]);
    const [skinLight, skinDark] = skinTones[skinModifier ?? "🏼"];
    
const skinTonesMap: Record<string, [string, string]> = {
    "🏻": ["#f8d9c4", "#e5b49a"],
    "🏼": ["#f2c9a8", "#d99f7e"],
    "🏽": ["#dba47d", "#b97855"],
    "🏾": ["#b9825f", "#89563d"],
    "🏿": ["#8c5a42", "#633c2c"],
};

const categoryHairMap: Record<string, string> = {
    Princess: "#75462f", Anime: "#302735", Cartoon: "#8a5638",
    Fairy: "#9a6547", Mermaid: "#285f70", Fashion: "#49312c",
};

function getCharacterDefaults(name: string, category: string, emoji: string) {
    const skinModifier = Array.from(emoji).find((part) => skinTonesMap[part]);
    const [skinLight, skinDark] = skinTonesMap[skinModifier ?? "🏼"] || ["#f2c9a8", "#d99f7e"];
    
    let hair = "Long";
    let hairColor = categoryHairMap[category] ?? "#75462f";
    let outfitStyle = "Princess Ball Gown";
    let outfit = "#ed91c4";
    let fashionMode: "dress" | "separates" = "dress";
    let top = "T-Shirt";
    let topColor = "#ed91c4";
    let bottom = "Jeans";
    let bottomColor = "#628dc7";
    let shoes = "#d978a5";
    let accessories: string[] = ["Crown"];

    if (category === "Princess") {
        if (name === "Isabella") {
            outfitStyle = "Princess Ball Gown";
            outfit = "#c39bd3";
            shoes = "#9b59b6";
            accessories = ["Tiara"];
            hair = "Wavy";
            hairColor = "#3d2314";
        } else if (name === "Rosalie") {
            outfitStyle = "Ruffle Party Dress";
            outfit = "#f8c471";
            shoes = "#e67e22";
            accessories = ["Flower", "Pearl Bracelet"];
            hair = "Long";
            hairColor = "#935116";
        } else if (name === "Arabella") {
            outfitStyle = "Mermaid Evening Gown";
            outfit = "#5dade2";
            shoes = "#2980b9";
            accessories = ["Crown", "Necklace"];
            hair = "Curly";
            hairColor = "#17202a";
        } else {
            // Aurora
            outfitStyle = "Princess Ball Gown";
            outfit = "#f48fb1";
            shoes = "#ad1457";
            accessories = ["Crown"];
            hair = "Long";
            hairColor = "#784212";
        }
    } else if (category === "Anime") {
        fashionMode = "separates";
        hair = "Short";
        hairColor = "#2c3e50";
        if (name === "Akira") {
            top = "Blouse";
            topColor = "#5dade2";
            bottom = "Jeans";
            bottomColor = "#34495e";
            shoes = "#2c3e50";
            accessories = ["Glasses"];
        } else if (name === "Yuki") {
            top = "Hoodie";
            topColor = "#d7bde2";
            bottom = "Pleated Skirt";
            bottomColor = "#a569bd";
            shoes = "#8e44ad";
            accessories = ["Star Hair Clips"];
        } else if (name === "Mika") {
            top = "Crop Top";
            topColor = "#f5b041";
            bottom = "Shorts";
            bottomColor = "#eb984e";
            shoes = "#d35400";
            accessories = ["Heart Handbag"];
        } else {
            // Hana
            top = "T-Shirt";
            topColor = "#ff80ab";
            bottom = "Pleated Skirt";
            bottomColor = "#ff4081";
            shoes = "#c2185b";
            accessories = ["Hair Bow"];
        }
    } else if (category === "Mermaid") {
        outfitStyle = "Mermaid Evening Gown";
        hair = "Wavy";
        hairColor = "#117864";
        if (name === "Marina") {
            outfit = "#48c9b0";
            shoes = "#16a085";
            accessories = ["Tiara", "Pearl Bracelet"];
        } else if (name === "Coral") {
            outfit = "#f1948a";
            shoes = "#e74c3c";
            accessories = ["Flower", "Flower Anklet"];
            hairColor = "#a93226";
        } else if (name === "Pearl") {
            outfit = "#bb8fce";
            shoes = "#8e44ad";
            accessories = ["Pearl Bracelet", "Earrings"];
            hairColor = "#512e5f";
        } else {
            // Aqua
            outfit = "#5dade2";
            shoes = "#2980b9";
            accessories = ["Wings", "Flower Anklet"];
            hairColor = "#1a5276";
        }
    } else if (category === "Fairy") {
        outfitStyle = "Floral Fairy Dress";
        hair = "Curly";
        hairColor = "#6e2c00";
        if (name === "Luna") {
            outfit = "#bb8fce";
            shoes = "#8e44ad";
            accessories = ["Wings", "Tiara"];
            hairColor = "#4a235a";
        } else if (name === "Flora") {
            outfit = "#f7dc6f";
            shoes = "#f39c12";
            accessories = ["Wings", "Flower"];
            hairColor = "#7d6608";
        } else if (name === "Stella") {
            outfit = "#f9e79f";
            shoes = "#f1c40f";
            accessories = ["Wings", "Magic Wand", "Star Hair Clips"];
            hairColor = "#b7950b";
        } else {
            // Iris
            outfit = "#a3e4d7";
            shoes = "#1abc9c";
            accessories = ["Wings", "Butterfly Hairband"];
            hairColor = "#0e6251";
        }
    } else if (category === "Cartoon") {
        fashionMode = "separates";
        hair = "Braided";
        hairColor = "#784212";
        if (name === "Bella") {
            top = "T-Shirt";
            topColor = "#f8c471";
            bottom = "Overalls";
            bottomColor = "#5dade2";
            shoes = "#e67e22";
            accessories = ["Cute Backpack"];
        } else if (name === "Mia") {
            top = "Hoodie";
            topColor = "#f1948a";
            bottom = "Pleated Skirt";
            bottomColor = "#f5b7b1";
            shoes = "#c0392b";
            accessories = ["Star Hair Clips", "Hair Bow"];
        } else if (name === "Zoe") {
            top = "Crop Top";
            topColor = "#58d68d";
            bottom = "Jeans";
            bottomColor = "#2e4053";
            shoes = "#27ae60";
            accessories = ["Cute Backpack", "Glasses"];
        } else {
            // Coco
            top = "T-Shirt";
            topColor = "#d7bde2";
            bottom = "Shorts";
            bottomColor = "#bb8fce";
            shoes = "#8e44ad";
            accessories = ["Butterfly Hairband"];
        }
    } else {
        // Fashion
        fashionMode = "dress";
        hair = "Ponytail";
        hairColor = "#4a235a";
        if (name === "Sofia") {
            outfitStyle = "Cocktail Party Dress";
            outfit = "#bb8fce";
            shoes = "#6c3483";
            accessories = ["Heart Handbag", "Earrings"];
        } else if (name === "Emma") {
            fashionMode = "separates";
            top = "Blouse";
            topColor = "#aed6f1";
            bottom = "Jeans";
            bottomColor = "#34495e";
            shoes = "#2c3e50";
            accessories = ["Cute Backpack", "Glasses"];
        } else if (name === "Kiara") {
            outfitStyle = "Boho Maxi Dress";
            outfit = "#f5b041";
            shoes = "#ba4a00";
            accessories = ["Pearl Bracelet", "Flower Anklet"];
        } else {
            // Chloe
            outfitStyle = "Cocktail Party Dress";
            outfit = "#f06292";
            shoes = "#ad1457";
            accessories = ["Heart Handbag", "Earrings"];
        }
    }

    return {
        skinLight,
        skinDark,
        hair,
        hairColor,
        outfitStyle,
        outfit,
        fashionMode,
        top,
        topColor,
        bottom,
        bottomColor,
        shoes,
        accessories,
    };
}

const categoryHair: Record<string, string> = {
        Princess: "#75462f", Anime: "#302735", Cartoon: "#8a5638",
        Fairy: "#9a6547", Mermaid: "#285f70", Fashion: "#49312c",
    };
    const characterHair = categoryHair[characterCategory] ?? "#75462f";
    const [activeTab, setActiveTab] = useState<Tab>(initialTab === "Photoshoot" ? "Dresses" : initialTab);

    const initDefaults = getCharacterDefaults(characterName, characterCategory, characterEmoji);

    // Complete dress mode
    const [outfit, setOutfit] = useState(initDefaults.outfit);
    const [outfitStyle, setOutfitStyle] = useState(initDefaults.outfitStyle);

    // Mix-and-match mode
    const [fashionMode, setFashionMode] = useState<"dress" | "separates">(initDefaults.fashionMode);

    const [top, setTop] = useState(initDefaults.top);
    const [topColor, setTopColor] = useState(initDefaults.topColor);

    const [bottom, setBottom] = useState(initDefaults.bottom);
    const [bottomColor, setBottomColor] = useState(initDefaults.bottomColor);

    const [outerwear, setOuterwear] = useState("None");
    const [outerwearColor, setOuterwearColor] = useState("#9875c7");

    // Other character styling
    const [hair, setHair] = useState(initDefaults.hair);
    const [hairColor, setHairColor] = useState(initDefaults.hairColor);
    const [shoes, setShoes] = useState(initDefaults.shoes);
    const [accessories, setAccessories] = useState<string[]>(initDefaults.accessories);

    // Switch character handler
    const handleSwitchCharacter = (targetChar: typeof characters[0]) => {
        setSelectedChar(targetChar);
        const defs = getCharacterDefaults(targetChar.name, targetChar.category, targetChar.emoji);
        setHair(defs.hair);
        setHairColor(defs.hairColor);
        setOutfitStyle(defs.outfitStyle);
        setOutfit(defs.outfit);
        setFashionMode(defs.fashionMode);
        setTop(defs.top);
        setTopColor(defs.topColor);
        setBottom(defs.bottom);
        setBottomColor(defs.bottomColor);
        setShoes(defs.shoes);
        setAccessories(defs.accessories);
        setSaved(false);
    };

    // Equip mystery item if unlocked or passed
    useEffect(() => {
        let activeMystery = initialMysteryItem;
        if (!activeMystery) {
            try {
                const stored = localStorage.getItem("glamora-active-mystery-item");
                if (stored) {
                    const parsed = JSON.parse(stored);
                    activeMystery = parsed.name;
                }
            } catch (e) {}
        }
        if (activeMystery) {
            if (activeMystery === "Moonlight Princess Crown") {
                setAccessories(curr => Array.from(new Set([...curr, "Moonlight Princess Crown"])));
            } else if (activeMystery === "Butterfly Fairy Wings") {
                setAccessories(curr => Array.from(new Set([...curr, "Wings"])));
            } else if (activeMystery === "Petal Power Accessory Set") {
                setAccessories(curr => Array.from(new Set([...curr, "Flower", "Pearl Bracelet"])));
            } else if (activeMystery === "Starry Night Hair Kit") {
                setAccessories(curr => Array.from(new Set([...curr, "Star Hair Clips"])));
            } else if (activeMystery === "Rainbow Star Sneakers") {
                setShoes("#ff70a6");
            } else if (activeMystery === "Golden Glitter Boots") {
                setShoes("#ffd700");
            } else if (activeMystery === "Cupcake Party Outfit") {
                setFashionMode("dress");
                setOutfitStyle("Cocktail Party Dress");
                setOutfit("#ffb3c6");
            } else if (activeMystery === "Unicorn Dream Dress") {
                setFashionMode("dress");
                setOutfitStyle("Princess Ball Gown");
                setOutfit("#c8b6ff");
            }
        }
    }, [initialMysteryItem]);

    // Fashion Runway & Audio & Interactive Quote States
    const [showRunway, setShowRunway] = useState(false);
    const [muted, setMuted] = useState(() => sounds.muted);
    const [characterQuote, setCharacterQuote] = useState<string>("Ready for my makeover! ✨");
    const quoteTimer = React.useRef<number | null>(null);

    const triggerReaction = (quote: string) => {
        setCharacterQuote(quote);
        if (quoteTimer.current) window.clearTimeout(quoteTimer.current);
        quoteTimer.current = window.setTimeout(() => {
            setCharacterQuote("");
        }, 3500);
    };

    const captureCharacterSvg = () => {
        const source = document.querySelector<SVGSVGElement>("#glamora-character-preview");
        if (!source) return "";
        const clone = source.cloneNode(true) as SVGSVGElement;
        clone.removeAttribute("id");
        clone.removeAttribute("class");
        clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
        clone.setAttribute("width", "300");
        clone.setAttribute("height", "500");
        clone.querySelectorAll('[role="button"]').forEach((node) => node.remove());
        return clone.outerHTML;
    };

    // Makeup
    const [selectedTool, setSelectedTool] = useState<MakeupTool | null>(null);
    const [selectedColor, setSelectedColor] = useState("#e65387");
    const [makeup, setMakeup] = useState(createEmptyMakeup);

    const [saved, setSaved] = useState(false);
    const [showWardrobe, setShowWardrobe] = useState(false);
    const [showPhotoshoot, setShowPhotoshoot] = useState(initialTab === "Photoshoot");
    const [characterAction, setCharacterAction] =
        useState<CharacterAction>("idle");

    const selectedMakeupCount = Object.values(makeup).reduce(
        (total, area) => total + Object.keys(area).length,
        0
    );

    const toggleAccessory = (name: string) => {
        sounds.playSparkle();
        setAccessories((current) => {
            const isRemoving = current.includes(name);
            if (!isRemoving) {
                if (name === "Crown" || name === "Tiara" || name === "Moonlight Princess Crown") triggerReaction("Fit for royalty! 👑");
                else if (name === "Wings" || name === "Butterfly Fairy Wings") triggerReaction("I can fly into magical skies! 🦋");
                else if (name === "Magic Wand") triggerReaction("Casting a sprinkle of starlight! ✨");
                else if (name === "Glasses") triggerReaction("Smart, stylish and chic! 👓");
                else if (name === "Cute Backpack" || name === "Heart Handbag") triggerReaction("Ready to hit the town! 👜");
                else triggerReaction(`I love this ${name}! 💖`);
            } else {
                triggerReaction("Swapping my accessory! ✨");
            }
            return isRemoving
                ? current.filter((item) => item !== name)
                : [...current, name];
        });
        setSaved(false);
    };

    const chooseTool = (tool: MakeupTool) => {
        setSelectedTool(tool);
        setSelectedColor(tool.defaultColor);
    };

    const applyMakeup = (area: MakeupArea) => {
        if (!selectedTool || selectedTool.area !== area) return;

        setMakeup((current) => ({
            ...current,
            [area]: {
                ...current[area],
                [selectedTool.name]: selectedColor,
            },
        }));

        setSelectedTool(null);
        setSaved(false);
    };

    const reset = () => {
        setOutfit("#ed91c4");
        setOutfitStyle("Princess Ball Gown");
        setFashionMode("dress");

        setTop("T-Shirt");
        setTopColor("#ed91c4");
        setBottom("Jeans");
        setBottomColor("#628dc7");
        setOuterwear("None");
        setOuterwearColor("#9875c7");

        setHair("Long");
        setHairColor(characterHair);
        setShoes("#d978a5");
        setAccessories([]);

        setMakeup(createEmptyMakeup());
        setSelectedTool(null);
        setSaved(false);
    };

    const save = () => {
        try {
            const look = {
                characterName,
                name: `My Look ${new Date().toLocaleString()}`,
                fashionMode,
                outfit,
                outfitStyle,
                top,
                topColor,
                bottom,
                bottomColor,
                outerwear,
                outerwearColor,
                hair,
                hairColor,
                shoes,
                accessories,
                makeup,
                date: new Date().toISOString(),
            };

            const existing = JSON.parse(
                localStorage.getItem("glamora-saved-looks") || "[]"
            );

            if (!Array.isArray(existing)) {
                throw new Error("Saved looks data is invalid.");
            }

            localStorage.setItem(
                "glamora-saved-looks",
                JSON.stringify([...existing, look])
            );

            setSaved(true);
        } catch (error) {
            console.error("Could not save look:", error);
            setSaved(false);
        }
    };

    const loadSavedLook = (look: SavedLook) => {
        setFashionMode(look.fashionMode || "dress");
        setOutfit(look.outfit || "#ed91c4");
        setOutfitStyle(look.outfitStyle || "Princess Ball Gown");
        setTop(look.top || "T-Shirt");
        setTopColor(look.topColor || "#ed91c4");
        setBottom(look.bottom || "Jeans");
        setBottomColor(look.bottomColor || "#628dc7");
        setOuterwear(look.outerwear || "None");
        setOuterwearColor(look.outerwearColor || "#9875c7");
        setHair(look.hair || "Long");
        setHairColor(look.hairColor || "#75462f");
        setShoes(look.shoes || "#d978a5");
        setAccessories(look.accessories || []);
        setMakeup(look.makeup || createEmptyMakeup());
        setSelectedTool(null);
        setActiveTab("Dresses");
        setSaved(false);
        setShowWardrobe(false);
    };

    const currentOptions =
        activeTab === "Makeup" ? [] : options[activeTab];

    const eyeshadow = makeup.eyes.Eyeshadow;
    const eyeliner = makeup.eyes.Eyeliner;
    const mascara = makeup.eyes.Mascara;
    const blush = makeup.cheeks.Blush;
    const highlighter = makeup.cheeks.Highlighter;
    const lipstick = makeup.lips.Lipstick;

    const isOptionSelected = (option: StyleOption) => {
        switch (activeTab) {
            case "Dresses":
                return fashionMode === "dress" && outfitStyle === option.name;
            case "Tops":
                return top === option.name;
            case "Bottoms":
                return bottom === option.name;
            case "Outerwear":
                return outerwear === option.name;
            case "Hairstyles":
                return (
                    hair ===
                    (option.name === "Golden Blonde" || option.name === "Raven Black"
                        ? "Long"
                        : option.name) && hairColor === option.color
                );
            case "Shoes":
                return shoes === option.color;
            case "Accessories":
                return accessories.includes(option.name);
            default:
                return false;
        }
    };

    const selectOption = (option: StyleOption) => {
        sounds.playSparkle();
        switch (activeTab) {
            case "Dresses":
                setFashionMode("dress");
                setOutfit(option.color);
                setOutfitStyle(option.name);
                triggerReaction(`This ${option.name} is simply stunning! 👗`);
                break;
            case "Tops":
                setFashionMode("separates");
                setTop(option.name);
                setTopColor(option.color);
                triggerReaction(`Love this ${option.name}! ✨`);
                break;
            case "Bottoms":
                setFashionMode("separates");
                setBottom(option.name);
                setBottomColor(option.color);
                triggerReaction(`Fabulous style! 👖`);
                break;
            case "Outerwear":
                setFashionMode("separates");
                setOuterwear(option.name);
                setOuterwearColor(option.color);
                triggerReaction(`Cozy and chic! 🧥`);
                break;
            case "Hairstyles":
                setHair(
                    option.name === "Golden Blonde" || option.name === "Raven Black"
                        ? "Long"
                        : option.name
                );
                setHairColor(option.color);
                triggerReaction(`This hairstyle is gorgeous! 💇‍♀️`);
                break;
            case "Shoes":
                setShoes(option.color);
                triggerReaction(`Ready to step out in style! 👠`);
                break;
            case "Accessories":
                toggleAccessory(option.name);
                break;
        }
        setSaved(false);
    };

    const getActiveFashionColor = () => {
        if (activeTab === "Tops") return topColor;
        if (activeTab === "Bottoms") return bottomColor;
        if (activeTab === "Outerwear") return outerwearColor;
        return outfit;
    };

    const changeFashionColor = (color: string) => {
        if (activeTab === "Tops") setTopColor(color);
        if (activeTab === "Bottoms") setBottomColor(color);
        if (activeTab === "Outerwear") setOuterwearColor(color);
        if (activeTab === "Dresses") setOutfit(color);
        setSaved(false);
    };

    const canChangeFashionColor =
        activeTab === "Dresses" ||
        activeTab === "Tops" ||
        activeTab === "Bottoms" ||
        activeTab === "Outerwear";

    return (
        <motion.div
            className={styles.overlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
        >
            <motion.div
                className={styles.studio}
                initial={{ opacity: 0, y: 25, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20 }}
                onClick={(event) => event.stopPropagation()}
                role="dialog"
                aria-modal="true"
                aria-label={`${characterName} makeover studio`}
            >
                <header className={styles.header}>
                    <div>
                        <span className={styles.eyebrow}>
                            <Sparkles size={14} />
                            GLAMORA FASHION STUDIO
                        </span>
                        <h2>Make Your Own Style!</h2>
                        <p>Style every detail of {characterName}'s look.</p>
                    </div>
                    <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                        <button
                            type="button"
                            onClick={() => {
                                const newMuted = sounds.toggleMute();
                                setMuted(newMuted);
                            }}
                            className={styles.closeButton}
                            style={{ width: "auto", padding: "0 12px", borderRadius: "18px", fontSize: "12px", fontWeight: "700" }}
                            title={muted ? "Unmute audio" : "Mute audio"}
                        >
                            {muted ? "🔇 Muted" : "🔊 Sound"}
                        </button>
                        <button
                            className={styles.closeButton}
                            onClick={onClose}
                            type="button"
                            aria-label="Back to characters"
                            title="Back to characters"
                        >
                            <span style={{ fontSize: 13, fontWeight: 800 }}>← Back</span>
                        </button>
                    </div>
                </header>

                {/* Quick Character Switcher Bar */}
                <div style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    overflowX: "auto",
                    padding: "10px 14px",
                    background: "rgba(255, 255, 255, 0.7)",
                    borderRadius: "16px",
                    marginBottom: "16px",
                    border: "1px solid rgba(224, 102, 163, 0.2)",
                    scrollbarWidth: "thin"
                }}>
                    <span style={{ fontSize: "11px", fontWeight: "700", color: "#8a5875", textTransform: "uppercase", letterSpacing: "0.5px", whiteSpace: "nowrap" }}>
                        ✨ Switch Character:
                    </span>
                    {characters.map((c) => {
                        const isCurrent = c.name === characterName;
                        return (
                            <button
                                key={c.id}
                                type="button"
                                onClick={() => handleSwitchCharacter(c)}
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "6px",
                                    padding: "6px 12px",
                                    borderRadius: "12px",
                                    border: isCurrent ? "2px solid #e066a3" : "1px solid #ffd6e8",
                                    background: isCurrent ? "linear-gradient(135deg, #ffeef6, #ffd6e8)" : "#ffffff",
                                    cursor: "pointer",
                                    whiteSpace: "nowrap",
                                    boxShadow: isCurrent ? "0 2px 8px rgba(224, 102, 163, 0.3)" : "none",
                                    transition: "all 0.2s ease"
                                }}
                            >
                                <span style={{ fontSize: "16px" }}>{c.emoji}</span>
                                <span style={{ fontSize: "12px", fontWeight: isCurrent ? "700" : "500", color: isCurrent ? "#c2185b" : "#444" }}>
                                    {c.name}
                                </span>
                            </button>
                        );
                    })}
                </div>

                <div className={styles.content}>
                    {/* CHARACTER PREVIEW */}
                    <section className={styles.characterPanel}>
                        <div className={styles.previewHeader}>
                            <strong>YOUR CHARACTER</strong>
                            <span>
                                <span className={styles.liveDot} />
                                LIVE PREVIEW
                            </span>
                        </div>

                        <div className={styles.characterStage}>
                            <div className={styles.stageSparkle}>✦</div>
                            <div className={styles.stageSparkleTwo}>✧</div>

                            {/* Interactive Character Speech Bubble */}
                            <AnimatePresence>
                                {characterQuote && (
                                    <motion.div
                                        key={characterQuote}
                                        initial={{ opacity: 0, y: 12, scale: 0.85 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: -8, scale: 0.9 }}
                                        style={{
                                            position: "absolute",
                                            top: "12px",
                                            zIndex: 10,
                                            background: "rgba(255, 255, 255, 0.95)",
                                            backdropFilter: "blur(6px)",
                                            border: "2px solid #f6b3d4",
                                            borderRadius: "16px",
                                            padding: "6px 12px",
                                            boxShadow: "0 4px 15px rgba(220, 80, 150, 0.2)",
                                            fontSize: "12px",
                                            fontWeight: "700",
                                            color: "#7e3c66",
                                            display: "flex",
                                            alignItems: "center",
                                            gap: "6px",
                                            pointerEvents: "none",
                                            maxWidth: "85%",
                                            textAlign: "center"
                                        }}
                                    >
                                        <span>💬</span>
                                        <span>{characterQuote}</span>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <motion.svg
                                id="glamora-character-preview"
                                className={styles.characterSvg}
                                viewBox="0 0 300 500"
                                role="img"
                                aria-label={`${characterName} makeover preview`}
                            >
                                <defs>
                                    <linearGradient id="glamoraSkin" x1="0" y1="0" x2="1" y2="1">
                                        <stop offset="0%" stopColor={skinLight} />
                                        <stop offset="100%" stopColor={skinDark} />
                                    </linearGradient>
                                </defs>

                                {/* Hair behind character */}
                                <g fill={hairColor}>
                                    {hair === "Long" && (
                                        <path d="M91 104 Q72 24 150 24 Q228 24 209 104 L218 268 Q199 291 188 204 L112 204 Q101 291 82 268Z" />
                                    )}
                                    {hair === "Curly" && (
                                        <path d="M91 112 Q65 30 126 25 Q190 2 213 79 Q240 130 207 205 L190 125 L110 125 L93 205Z" />
                                    )}
                                    {hair === "Short" && (
                                        <path d="M91 105 Q76 25 150 25 Q224 25 209 105 L200 160 L100 160Z" />
                                    )}
                                    {hair === "Braided" && (
                                        <>
                                            <path d="M91 105 Q75 25 150 25 Q225 25 209 105 L207 240 L188 212 L185 120 L115 120 L112 212 L93 240Z" />
                                            <path d="M198 145 Q226 178 204 228" fill="none" stroke={hairColor} strokeWidth="13" strokeLinecap="round" />
                                        </>
                                    )}
                                    {hair === "Ponytail" && (
                                        <>
                                            <path d="M91 105 Q75 25 150 25 Q225 25 209 105 L200 160 L100 160Z" />
                                            <path d="M202 72 Q255 60 231 145 Q224 173 208 179 Q223 119 190 105Z" fill={hairColor} />
                                        </>
                                    )}
                                    {hair === "Wavy" && (
                                        <path d="M91 105 Q70 25 150 25 Q230 25 209 105 Q233 165 210 260 Q185 240 188 130 L112 130 Q115 240 90 260Z" />
                                    )}
                                </g>

                                {/* Neck and legs */}
                                <rect x="132" y="165" width="36" height="48" rx="13" fill="url(#glamoraSkin)" />

                                {/* Full Torso & Pelvis Body Anatomy */}
                                <path
                                    d="M106 205 Q100 240 114 275 Q110 320 119 350 L181 350 Q190 320 186 275 Q200 240 194 205 Q175 195 150 195 Q125 195 106 205Z"
                                    fill="url(#glamoraSkin)"
                                />

                                {/* Subtle midriff detail & navel */}
                                <circle cx="150" cy="300" r="2.2" fill={skinDark} opacity="0.38" />
                                <path d="M138 214 Q150 220 162 214" fill="none" stroke={skinDark} strokeWidth="1.5" opacity="0.25" strokeLinecap="round" />

                                <path d="M119 350 L116 447 Q116 459 139 459 L150 350Z" fill="url(#glamoraSkin)" />
                                <path d="M150 350 L161 459 Q184 459 184 447 L181 350Z" fill="url(#glamoraSkin)" />

                                {/* Shoes */}
                                <path d="M116 442 Q101 444 99 462 Q99 470 108 470 L148 470 L146 452Z" fill={shoes} />
                                <path d="M154 452 L152 470 L192 470 Q201 470 201 462 Q199 444 184 442Z" fill={shoes} />
                                <path d="M108 462 L145 462 M155 462 L192 462" stroke="#ffffff88" strokeWidth="2" />

                                {/* Arms */}
                                <motion.path
                                    d="M105 205 Q78 210 78 260 L64 314 Q65 328 80 320 L108 263 L132 224Z"
                                    fill="url(#glamoraSkin)"
                                    animate={
                                        characterAction === "dance"
                                            ? { rotate: [0, 25, -18, 25, 0] }
                                            : characterAction === "wave"
                                                ? { rotate: [0, 0, 0, 0] }
                                                : { rotate: 0 }
                                    }
                                    transition={{ duration: 1, repeat: characterAction === "dance" ? Infinity : 0 }}
                                    style={{ transformBox: "view-box", transformOrigin: "105px 210px" }}
                                />

                                <motion.path
                                    d="M195 205 Q222 210 222 260 L236 314 Q235 328 220 320 L192 263 L168 224Z"
                                    fill="url(#glamoraSkin)"
                                    animate={
                                        characterAction === "wave"
                                            ? { rotate: [0, -45, -15, -45, 0] }
                                            : characterAction === "dance"
                                                ? { rotate: [0, -25, 18, -25, 0] }
                                                : { rotate: 0 }
                                    }
                                    transition={{ duration: 0.8, repeat: characterAction === "wave" || characterAction === "dance" ? Infinity : 0 }}
                                    style={{ transformBox: "view-box", transformOrigin: "195px 210px" }}
                                />

                                {/* Clothing */}
                                {fashionMode === "dress" ? (
                                    <DressArtwork style={outfitStyle} color={outfit} />
                                ) : (
                                    <MixMatchArtwork
                                        top={top}
                                        topColor={topColor}
                                        bottom={bottom}
                                        bottomColor={bottomColor}
                                        outerwear={outerwear}
                                        outerwearColor={outerwearColor}
                                    />
                                )}

                                {/* Face */}
                                <ellipse cx="150" cy="119" rx="55" ry="69" fill="url(#glamoraSkin)" />
                                <ellipse cx="95" cy="125" rx="9" ry="15" fill={skinDark} />
                                <ellipse cx="205" cy="125" rx="9" ry="15" fill={skinDark} />

                                {/* Eyeshadow */}
                                {eyeshadow && (
                                    <g fill={eyeshadow} opacity=".72">
                                        <ellipse cx="130" cy="111" rx="13" ry="7" />
                                        <ellipse cx="170" cy="111" rx="13" ry="7" />
                                    </g>
                                )}

                                {/* Eyes */}
                                <motion.g
                                    animate={{ scaleY: [1, 1, 0.08, 1, 1] }}
                                    transition={{ duration: 3.5, repeat: Infinity, repeatDelay: 0.5 }}
                                    style={{ transformBox: "fill-box", transformOrigin: "center" }}
                                >
                                    <ellipse cx="130" cy="119" rx="7" ry="5" fill="#443044" />
                                    <ellipse cx="170" cy="119" rx="7" ry="5" fill="#443044" />
                                    <circle cx="132" cy="117" r="2" fill="white" />
                                    <circle cx="172" cy="117" r="2" fill="white" />
                                </motion.g>

                                {/* Eyeliner */}
                                {eyeliner && (
                                    <g fill="none" stroke={eyeliner} strokeWidth="3" strokeLinecap="round">
                                        <path d="M116 119 Q130 108 144 119 L148 114" />
                                        <path d="M156 119 Q170 108 184 119 L188 114" />
                                    </g>
                                )}

                                {/* Mascara */}
                                {mascara && (
                                    <g stroke={mascara} strokeWidth="2.2" strokeLinecap="round">
                                        <path d="M122 113 L118 106 M130 111 L130 103 M138 113 L142 106" />
                                        <path d="M162 113 L158 106 M170 111 L170 103 M178 113 L182 106" />
                                    </g>
                                )}

                                {/* Blush */}
                                {blush && (
                                    <g fill={blush} opacity=".55">
                                        <ellipse cx="116" cy="147" rx="14" ry="8" />
                                        <ellipse cx="184" cy="147" rx="14" ry="8" />
                                    </g>
                                )}

                                {/* Highlighter */}
                                {highlighter && (
                                    <g fill={highlighter} opacity=".8">
                                        <ellipse cx="113" cy="137" rx="7" ry="3" />
                                        <ellipse cx="187" cy="137" rx="7" ry="3" />
                                    </g>
                                )}

                                {/* Lips */}
                                <path d="M139 158 Q150 151 161 158 Q150 172 139 158Z" fill={lipstick || "#a75c67"} stroke="#a75c67" strokeWidth="1" />

                                {/* Front hair */}
                                <path d="M96 99 Q104 39 150 42 Q196 39 204 99 Q180 83 150 88 Q120 83 96 99Z" fill={hairColor} />

                                {/* --- ACCESSORIES RENDERING (ALL 15 + MYSTERY ITEMS) --- */}
                                {/* 1. Crown */}
                                {accessories.includes("Crown") && (
                                    <g fill="#f5cf62" stroke="#c39b38" strokeWidth="2">
                                        <path d="M111 56 L115 29 L135 47 L150 18 L165 47 L185 29 L189 56Z" />
                                    </g>
                                )}

                                {/* Moonlight Princess Crown (Mystery Box Item) */}
                                {accessories.includes("Moonlight Princess Crown") && (
                                    <g fill="#b3e5fc" stroke="#0288d1" strokeWidth="2">
                                        <path d="M111 56 L115 29 L135 47 L150 18 L165 47 L185 29 L189 56Z" />
                                        <circle cx="150" cy="18" r="5" fill="#fff" />
                                        <text x="142" y="16" fontSize="14">🌙</text>
                                    </g>
                                )}

                                {/* 2. Earrings */}
                                {accessories.includes("Earrings") && (
                                    <g fill="#8bd4e8" stroke="#ffffff" strokeWidth="2">
                                        <circle cx="95" cy="139" r="6" />
                                        <circle cx="205" cy="139" r="6" />
                                    </g>
                                )}

                                {/* 3. Necklace */}
                                {accessories.includes("Necklace") && (
                                    <path d="M125 197 Q150 237 175 197" fill="none" stroke="#e4c36b" strokeWidth="5" />
                                )}

                                {/* 4. Glasses */}
                                {accessories.includes("Glasses") && (
                                    <g fill="none" stroke="#654b75" strokeWidth="3">
                                        <circle cx="130" cy="119" r="16" />
                                        <circle cx="170" cy="119" r="16" />
                                        <path d="M146 119 L154 119" />
                                    </g>
                                )}

                                {/* 5. Flower */}
                                {accessories.includes("Flower") && <text x="185" y="72" fontSize="28">🌺</text>}

                                {/* 6. Wings */}
                                {(accessories.includes("Wings") || accessories.includes("Butterfly Fairy Wings")) && (
                                    <g fill="#b6a4f4" opacity=".75">
                                        <path d="M105 230 Q15 165 35 275 Q70 305 105 265Z" />
                                        <path d="M195 230 Q285 165 265 275 Q230 305 195 265Z" />
                                        <circle cx="55" cy="225" r="5" fill="#fff" opacity=".8" />
                                        <circle cx="245" cy="225" r="5" fill="#fff" opacity=".8" />
                                    </g>
                                )}

                                {/* 7. Hair Bow */}
                                {accessories.includes("Hair Bow") && <text x="190" y="75" fontSize="28">🎀</text>}

                                {/* 8. Magic Wand */}
                                {accessories.includes("Magic Wand") && (
                                    <g transform="translate(220 250) rotate(-25)">
                                        <path d="M0 0 L0 65" stroke="#b18bd8" strokeWidth="5" strokeLinecap="round" />
                                        <path d="M0 -13 L4 -3 L14 0 L4 4 L0 14 L-4 4 L-14 0 L-4 -3Z" fill="#f3cc63" />
                                    </g>
                                )}

                                {/* 9. Star Hair Clips */}
                                {(accessories.includes("Star Hair Clips") || accessories.includes("Starry Night Hair Kit")) && (
                                    <g>
                                        <text x="98" y="75" fontSize="22">⭐</text>
                                        <text x="178" y="75" fontSize="22">⭐</text>
                                    </g>
                                )}

                                {/* 10. Pearl Bracelet */}
                                {accessories.includes("Pearl Bracelet") && (
                                    <g>
                                        <ellipse cx="225" cy="315" rx="14" ry="7" fill="none" stroke="#e8d8ee" strokeWidth="3" />
                                        <circle cx="215" cy="315" r="3.5" fill="#ffffff" stroke="#d5c8e8" strokeWidth="1" />
                                        <circle cx="222" cy="318" r="3.5" fill="#ffffff" stroke="#d5c8e8" strokeWidth="1" />
                                        <circle cx="230" cy="317" r="3.5" fill="#ffffff" stroke="#d5c8e8" strokeWidth="1" />
                                        <circle cx="236" cy="313" r="3.5" fill="#ffffff" stroke="#d5c8e8" strokeWidth="1" />
                                    </g>
                                )}

                                {/* 11. Heart Handbag */}
                                {accessories.includes("Heart Handbag") && (
                                    <g transform="translate(48 290)">
                                        <path d="M22 10 Q22 -15 35 -15 Q48 -15 48 10" fill="none" stroke="#d87093" strokeWidth="2.5" />
                                        <path d="M35 15 C20 0 5 15 15 32 C22 42 35 52 35 52 C35 52 48 42 55 32 C65 15 50 0 35 15 Z" fill="#ff69b4" stroke="#c71585" strokeWidth="2" />
                                        <circle cx="35" cy="28" r="3" fill="#ffffff" />
                                    </g>
                                )}

                                {/* 12. Butterfly Hairband */}
                                {accessories.includes("Butterfly Hairband") && (
                                    <g>
                                        <path d="M100 70 Q150 35 200 70" fill="none" stroke="#9966cc" strokeWidth="3.5" />
                                        <text x="138" y="48" fontSize="24">🦋</text>
                                    </g>
                                )}

                                {/* 13. Tiara */}
                                {accessories.includes("Tiara") && (
                                    <g fill="#ffd700" stroke="#b8860b" strokeWidth="1.5">
                                        <path d="M115 58 Q150 42 185 58 Q175 42 150 32 Q125 42 115 58Z" fill="#ffeb3b" opacity="0.85" />
                                        <circle cx="150" cy="35" r="4" fill="#e0f7fa" stroke="#00bcd4" strokeWidth="1" />
                                        <circle cx="135" cy="45" r="3" fill="#e0f7fa" stroke="#00bcd4" strokeWidth="1" />
                                        <circle cx="165" cy="45" r="3" fill="#e0f7fa" stroke="#00bcd4" strokeWidth="1" />
                                    </g>
                                )}

                                {/* 14. Cute Backpack */}
                                {accessories.includes("Cute Backpack") && (
                                    <g transform="translate(68 210)">
                                        <rect x="0" y="10" width="32" height="42" rx="8" fill="#ff8da1" stroke="#d65d77" strokeWidth="2" />
                                        <path d="M6 10 Q16 0 26 10" fill="none" stroke="#d65d77" strokeWidth="2.5" />
                                        <rect x="5" y="24" width="22" height="18" rx="4" fill="#ffaec0" stroke="#d65d77" strokeWidth="1.5" />
                                        <text x="10" y="38" fontSize="12">🎒</text>
                                    </g>
                                )}

                                {/* 15. Flower Anklet */}
                                {(accessories.includes("Flower Anklet") || accessories.includes("Petal Power Accessory Set")) && (
                                    <g>
                                        <ellipse cx="128" cy="445" rx="16" ry="5" fill="none" stroke="#ff69b4" strokeWidth="2.5" />
                                        <text x="120" y="448" fontSize="16">🌸</text>
                                    </g>
                                )}

                                {/* Makeup click targets */}
                                {selectedTool?.area === "eyes" && (
                                    <g
                                        className={styles.makeupTarget}
                                        onClick={() => applyMakeup("eyes")}
                                        role="button"
                                        aria-label="Apply eye makeup"
                                        tabIndex={0}
                                    >
                                        <rect x="108" y="101" width="84" height="32" rx="12" />
                                        <text x="150" y="96" textAnchor="middle">TAP EYES</text>
                                    </g>
                                )}

                                {selectedTool?.area === "cheeks" && (
                                    <g
                                        className={styles.makeupTarget}
                                        onClick={() => applyMakeup("cheeks")}
                                        role="button"
                                        aria-label="Apply cheek makeup"
                                        tabIndex={0}
                                    >
                                        <ellipse cx="116" cy="145" rx="22" ry="15" />
                                        <ellipse cx="184" cy="145" rx="22" ry="15" />
                                        <text x="150" y="174" textAnchor="middle">TAP CHEEKS</text>
                                    </g>
                                )}

                                {selectedTool?.area === "lips" && (
                                    <g
                                        className={styles.makeupTarget}
                                        onClick={() => applyMakeup("lips")}
                                        role="button"
                                        aria-label="Apply lipstick"
                                        tabIndex={0}
                                    >
                                        <ellipse cx="150" cy="160" rx="20" ry="12" />
                                        <text x="150" y="185" textAnchor="middle">TAP LIPS</text>
                                    </g>
                                )}
                            </motion.svg>

                            <span className={styles.characterLabel}>
                                {characterEmoji} {characterName}
                            </span>
                        </div>

                        {/* Action buttons outside character preview stage */}
                        <div className={styles.actionButtonBar}>
                            {([
                                { id: "idle", label: "✨ Idle" },
                                { id: "wave", label: "👋 Wave" },
                                { id: "dance", label: "💃 Dance" },
                                { id: "pose", label: "📸 Pose" },
                            ] as const).map((action) => (
                                <button
                                    key={action.id}
                                    type="button"
                                    className={`${styles.actionChip} ${characterAction === action.id ? styles.actionChipActive : ""}`}
                                    onClick={() => setCharacterAction(action.id)}
                                    aria-pressed={characterAction === action.id}
                                >
                                    {action.label}
                                </button>
                            ))}
                        </div>

                        <p className={styles.instruction}>
                            {activeTab === "Makeup"
                                ? selectedTool
                                    ? `Choose a shade, then tap the ${selectedTool.area} area on your character.`
                                    : "Choose a makeup product to get started."
                                : fashionMode === "separates"
                                    ? "Your top, bottom and outerwear can be styled independently."
                                    : "Your changes appear on your character as you style."}
                        </p>

                        <div className={styles.lookSummary}>
                            <span>Accessories: {accessories.length}</span>
                            <span>Makeup applied: {selectedMakeupCount}</span>
                        </div>
                    </section>
                    {/* CUSTOMIZATION PANEL */}
                    <section className={styles.editorPanel}>
                        <h3>Customize Your Character</h3>
                        <p className={styles.subtitle}>
                            Mix, match and create your own look.
                        </p>

                        <div className={styles.tabs}>
                            {tabs.map((tab) => (
                                <button
                                    key={tab}
                                    type="button"
                                    className={activeTab === tab ? styles.activeTab : ""}
                                    onClick={() => {
                                        setActiveTab(tab);
                                        setSelectedTool(null);
                                    }}
                                >
                                    {tab}
                                </button>
                            ))}
                        </div>

                        {activeTab === "Makeup" ? (
                            <>
                                <p className={styles.sectionLabel}>1. CHOOSE YOUR MAKEUP</p>

                                <div className={styles.optionGrid}>
                                    {makeupTools.map((tool) => (
                                        <button
                                            key={tool.name}
                                            type="button"
                                            className={`${styles.optionCard} ${selectedTool?.name === tool.name ? styles.selected : ""}`}
                                            onClick={() => chooseTool(tool)}
                                        >
                                            <span className={styles.optionIcon}>
                                                {tool.icon}
                                            </span>
                                            <span>{tool.name}</span>
                                            <small>{tool.area}</small>
                                            {selectedTool?.name === tool.name && <Check size={14} />}
                                        </button>
                                    ))}
                                </div>

                                {selectedTool && (
                                    <div className={styles.paletteSection}>
                                        <p className={styles.sectionLabel}>
                                            2. CHOOSE A COLOUR
                                        </p>

                                        <div className={styles.colorPalette}>
                                            {selectedTool.colors.map((color) => (
                                                <button
                                                    key={color}
                                                    type="button"
                                                    className={`${styles.colorSwatch} ${selectedColor === color ? styles.activeSwatch : ""}`}
                                                    style={{ backgroundColor: color }}
                                                    onClick={() => setSelectedColor(color)}
                                                    aria-label={`Select colour ${color}`}
                                                    title={color}
                                                >
                                                    {selectedColor === color && <Check size={15} />}
                                                </button>
                                            ))}
                                        </div>

                                        <p className={styles.paletteHint}>
                                            3. Tap the highlighted {selectedTool.area} area on your character.
                                        </p>
                                    </div>
                                )}

                                <div className={styles.appliedMakeup}>
                                    <strong>Applied makeup</strong>
                                    <p>Eyes: {Object.keys(makeup.eyes).join(", ") || "None"}</p>
                                    <p>Lips: {Object.keys(makeup.lips).join(", ") || "None"}</p>
                                    <p>Cheeks: {Object.keys(makeup.cheeks).join(", ") || "None"}</p>

                                    <button
                                        type="button"
                                        onClick={() => {
                                            setMakeup(createEmptyMakeup());
                                            setSelectedTool(null);
                                            setSaved(false);
                                        }}
                                    >
                                        Clear makeup
                                    </button>
                                </div>
                            </>
                        ) : (
                            <>
                                <p className={styles.sectionLabel}>
                                    {activeTab === "Accessories"
                                        ? "SELECT MULTIPLE ACCESSORIES"
                                        : activeTab === "Dresses"
                                            ? "CHOOSE A COMPLETE OUTFIT"
                                            : `CHOOSE ${activeTab.toUpperCase()}`}
                                </p>

                                {activeTab === "Dresses" && (
                                    <p className={styles.paletteHint}>
                                        Choose a complete dress, or create your own outfit using Tops, Bottoms and Outerwear.
                                    </p>
                                )}

                                <div className={styles.optionGrid}>
                                    {currentOptions.map((option) => {
                                        const isSelected = isOptionSelected(option);

                                        return (
                                            <button
                                                type="button"
                                                key={option.name}
                                                className={`${styles.optionCard} ${isSelected ? styles.selected : ""}`}
                                                onClick={() => selectOption(option)}
                                            >
                                                <span
                                                    className={styles.optionIcon}
                                                    style={{ backgroundColor: option.color }}
                                                >
                                                    {option.icon}
                                                </span>
                                                <span>{option.name}</span>
                                                {isSelected && <Check size={14} />}
                                            </button>
                                        );
                                    })}
                                </div>

                                {canChangeFashionColor && (
                                    <div className={styles.paletteSection}>
                                        <p className={styles.sectionLabel}>
                                            CHANGE {activeTab === "Dresses"
                                                ? "DRESS"
                                                : activeTab === "Tops"
                                                    ? "TOP"
                                                    : activeTab === "Bottoms"
                                                        ? "BOTTOM"
                                                        : "OUTERWEAR"} COLOUR
                                        </p>

                                        <div className={styles.colorPalette}>
                                            {fashionColors.map((color) => (
                                                <button
                                                    key={color}
                                                    type="button"
                                                    className={`${styles.colorSwatch} ${getActiveFashionColor() === color ? styles.activeSwatch : ""}`}
                                                    style={{ backgroundColor: color }}
                                                    onClick={() => changeFashionColor(color)}
                                                    aria-label={`Choose clothing colour ${color}`}
                                                    title={color}
                                                >
                                                    {getActiveFashionColor() === color && <Check size={15} />}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {activeTab === "Accessories" && (
                                    <p className={styles.paletteHint}>
                                        You can select several accessories together. Tap an item again to remove it.
                                    </p>
                                )}
                            </>
                        )}

                        {/* MY WARDROBE */}
                        <button
                            type="button"
                            className={styles.saveButton}
                            onClick={() => setShowWardrobe(true)}
                            style={{ width: "100%", marginBottom: "10px" }}
                        >
                            👗 My Wardrobe
                        </button>

                        {/* FASHION RUNWAY CONTEST */}
                        <button
                            type="button"
                            className={styles.saveButton}
                            onClick={() => {
                                sounds.playSparkle();
                                setShowRunway(true);
                            }}
                            style={{
                                width: "100%",
                                marginBottom: "10px",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                gap: "8px",
                                background: "linear-gradient(135deg, #a855f7, #ec4899)",
                                color: "#ffffff",
                                boxShadow: "0 4px 14px rgba(236, 72, 153, 0.35)"
                            }}
                        >
                            <Sparkles size={16} />
                            🌟 Walk the Fashion Runway!
                        </button>

                        {/* PHOTOSHOOT STUDIO */}
                        <button
                            type="button"
                            className={styles.saveButton}
                            onClick={() => setShowPhotoshoot(true)}
                            style={{ width: "100%", marginBottom: "10px", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}
                        >
                            <Camera size={16} />
                            Open Photoshoot Studio
                        </button>

                        {/* ACTION BUTTONS */}
                        <div className={styles.editorActions}>
                            <button
                                type="button"
                                className={styles.resetButton}
                                onClick={reset}
                            >
                                <RotateCcw size={15} />
                                Reset Look
                            </button>

                            <button
                                type="button"
                                className={styles.saveButton}
                                onClick={save}
                            >
                                <Heart size={16} />
                                {saved ? "Saved!" : "Save My Look"}
                            </button>
                        </div>

                        <AnimatePresence>
                            {saved && (
                                <motion.p
                                    className={styles.savedMessage}
                                    initial={{ opacity: 0, y: 5 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -5 }}
                                >
                                    ✨ Your new look has been saved!
                                </motion.p>
                            )}
                        </AnimatePresence>
                    </section>
                </div>
            </motion.div >

            {/* WARDROBE GALLERY */}
            <AnimatePresence>
                {
                    showWardrobe && (
                        <SavedLooksGallery
                            onClose={() => setShowWardrobe(false)}
                            onLoad={loadSavedLook}
                        />
                    )
                }
            </AnimatePresence >

            <AnimatePresence>
                {showRunway && (
                    <FashionRunwayModal
                        characterName={characterName}
                        characterEmoji={characterEmoji}
                        characterCategory={characterCategory}
                        svgMarkup={captureCharacterSvg()}
                        accessories={accessories}
                        outfitStyle={fashionMode === "dress" ? outfitStyle : `${top} & ${bottom}`}
                        hair={hair}
                        onClose={() => setShowRunway(false)}
                    />
                )}
            </AnimatePresence>

            <AnimatePresence>
                {showPhotoshoot && (
                    <PhotoshootStudio
                        characterName={characterName}
                        characterEmoji={characterEmoji}
                        outfitStyle={outfitStyle}
                        fashionMode={fashionMode}
                        top={top}
                        bottom={bottom}
                        outerwear={outerwear}
                        hair={hair}
                        shoes={shoes}
                        accessories={accessories}
                        onClose={() => setShowPhotoshoot(false)}
                        onSaveLook={save}
                    />
                )}
            </AnimatePresence>
        </motion.div >
    );
}