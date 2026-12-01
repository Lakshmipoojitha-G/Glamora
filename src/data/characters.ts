import type { Character } from "../types/character.types";
export const characters: Character[] = [
    // Princesses
    { id: 1, name: "Aurora", category: "Princess", emoji: "👸🏻", description: "A graceful princess who loves elegant gowns and magical evenings.", personality: "Royal & graceful", colors: "pink" },
    { id: 2, name: "Isabella", category: "Princess", emoji: "👸🏽", description: "A confident princess with a passion for beautiful royal styles.", personality: "Confident & elegant", colors: "lavender" },
    { id: 3, name: "Rosalie", category: "Princess", emoji: "👸🏼", description: "A cheerful dreamer who loves sparkling dresses and flowers.", personality: "Sweet & dreamy", colors: "peach" },
    { id: 4, name: "Arabella", category: "Princess", emoji: "👸🏾", description: "A bold royal fashion lover who enjoys making a statement.", personality: "Bold & creative", colors: "blue" },

    // Anime
    { id: 5, name: "Hana", category: "Anime", emoji: "👧🏻", description: "A cheerful anime girl who loves colorful outfits.", personality: "Happy & playful", colors: "pink" },
    { id: 6, name: "Akira", category: "Anime", emoji: "👩🏻", description: "A stylish anime character with a cool and confident look.", personality: "Cool & confident", colors: "blue" },
    { id: 7, name: "Yuki", category: "Anime", emoji: "👧🏼", description: "A gentle soul who loves soft colors and cozy fashion.", personality: "Gentle & calm", colors: "lavender" },
    { id: 8, name: "Mika", category: "Anime", emoji: "👩🏽", description: "An energetic trendsetter who enjoys experimenting with styles.", personality: "Energetic & trendy", colors: "peach" },

    // Cartoon
    { id: 9, name: "Bella", category: "Cartoon", emoji: "👧🏽", description: "A fun-loving character who makes every outfit an adventure.", personality: "Fun & friendly", colors: "peach" },
    { id: 10, name: "Mia", category: "Cartoon", emoji: "👧🏼", description: "A creative little artist who loves mixing colors and patterns.", personality: "Creative & curious", colors: "pink" },
    { id: 11, name: "Zoe", category: "Cartoon", emoji: "👩🏾", description: "A bubbly character who loves trying something new.", personality: "Bubbly & adventurous", colors: "blue" },
    { id: 12, name: "Coco", category: "Cartoon", emoji: "👧🏻", description: "A cheerful character with a big imagination.", personality: "Cheerful & imaginative", colors: "lavender" },

    // Fairies
    { id: 13, name: "Luna", category: "Fairy", emoji: "🧚🏻‍♀️", description: "A moonlight fairy who loves glittering wings and starlight.", personality: "Magical & peaceful", colors: "lavender" },
    { id: 14, name: "Flora", category: "Fairy", emoji: "🧚🏼‍♀️", description: "A nature fairy who brings flowers and colors wherever she goes.", personality: "Nature-loving", colors: "pink" },
    { id: 15, name: "Stella", category: "Fairy", emoji: "🧚🏽‍♀️", description: "A star fairy who shines bright with every new look.", personality: "Sparkling & bright", colors: "blue" },
    { id: 16, name: "Iris", category: "Fairy", emoji: "🧚🏾‍♀️", description: "A rainbow fairy who loves magical transformations.", personality: "Colorful & lively", colors: "peach" },

    // Mermaids
    { id: 17, name: "Marina", category: "Mermaid", emoji: "🧜🏻‍♀️", description: "An ocean dreamer who loves shimmering underwater fashion.", personality: "Dreamy & kind", colors: "blue" },
    { id: 18, name: "Coral", category: "Mermaid", emoji: "🧜🏼‍♀️", description: "A playful mermaid who loves exploring colorful coral reefs.", personality: "Playful & curious", colors: "peach" },
    { id: 19, name: "Pearl", category: "Mermaid", emoji: "🧜🏽‍♀️", description: "A graceful mermaid with a love for elegant ocean looks.", personality: "Graceful & gentle", colors: "lavender" },
    { id: 20, name: "Aqua", category: "Mermaid", emoji: "🧜🏾‍♀️", description: "A fearless ocean explorer with a bold sense of style.", personality: "Brave & adventurous", colors: "pink" },

    // Fashion
    { id: 21, name: "Chloe", category: "Fashion", emoji: "💃🏻", description: "A fashion enthusiast who loves chic everyday outfits.", personality: "Chic & modern", colors: "pink" },
    { id: 22, name: "Sofia", category: "Fashion", emoji: "💃🏽", description: "A runway dreamer who enjoys glamorous fashion.", personality: "Glamorous & bold", colors: "lavender" },
    { id: 23, name: "Emma", category: "Fashion", emoji: "👩🏼", description: "A casual-style lover who makes simple outfits look amazing.", personality: "Relaxed & stylish", colors: "blue" },
    { id: 24, name: "Kiara", category: "Fashion", emoji: "👩🏾", description: "A trend explorer who loves creating unique combinations.", personality: "Creative & trendy", colors: "peach" },
];

export const categories = [
    "All",
    "Princess",
    "Anime",
    "Cartoon",
    "Fairy",
    "Mermaid",
    "Fashion",
] as const;
export type CharacterFilter = (typeof categories)[number];

