
import type {
    Tab,
    MakeupArea,
    StyleOption,
    MakeupTool,
} from "../types/makeover.types";

export const options: Record<Exclude<Tab, "Makeup">, StyleOption[]> = {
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

export const makeupTools: MakeupTool[] = [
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

export const tabs: Tab[] = [
    "Dresses",
    "Tops",
    "Bottoms",
    "Outerwear",
    "Hairstyles",
    "Shoes",
    "Makeup",
    "Accessories",
];

export const fashionColors: string[] = [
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

export const createEmptyMakeup = (): Record<
    MakeupArea,
    Record<string, string>
> => ({
    eyes: {},
    lips: {},
    cheeks: {},
});
