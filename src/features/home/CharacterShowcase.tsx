import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, Sparkles, Heart, WandSparkles } from "lucide-react";
import styles from "./CharacterShowcase.module.css";
import CharacterMakeover from "../characters/CharacterMakeover";
import { characters, categories } from "../../data/characters";
import type { CharacterFilter } from "../../data/characters";
import type { Character } from "../../types/character.types";
import { useAuth } from "../../auth/useAuth";
import { useLocation } from "react-router-dom";

type StudioTab = "Dresses" | "Hairstyles" | "Makeup" | "Accessories" | "Photoshoot";

export default function CharacterShowcase({ requestedFeature }: { requestedFeature?: { name: string; nonce: number } }) {
    const { user, openAuth } = useAuth();
    const location = useLocation();
    const [showMakeover, setShowMakeover] = useState(false);
    const [makeoverTab, setMakeoverTab] = useState<StudioTab>("Dresses");
    const pendingMakeover = useRef(false);
    const pendingTab = useRef<StudioTab>("Dresses");
    useEffect(() => {
        if (user && pendingMakeover.current) {
            pendingMakeover.current = false;
            setMakeoverTab(pendingTab.current);
            setShowMakeover(true);
        }
    }, [user]);

    const startMakeover = (tab: StudioTab = "Dresses") => {
        setMakeoverTab(tab);
        if (user) setShowMakeover(true);
        else {
            pendingMakeover.current = true;
            pendingTab.current = tab;
            openAuth("register");
        }
    };

    useEffect(() => {
        if (!requestedFeature) return;
        const featureTabs: Record<string, StudioTab> = {
            "Character Studio": "Dresses",
            "Makeup Studio": "Makeup",
            "Hair Salon": "Hairstyles",
            "Fashion Closet": "Dresses",
            "Fashion Designer": "Dresses",
            "Photoshoot Studio": "Photoshoot",
        };
        startMakeover(featureTabs[requestedFeature.name] ?? "Dresses");
        // requestedFeature is an event-like prop; the parent sends a new value per click.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [requestedFeature]);
    const [activeCategory, setActiveCategory] = useState<CharacterFilter>("All");
    const [search, setSearch] = useState("");
    const [selectedCharacter, setSelectedCharacter] = useState<Character>(() => {
        const id = Number(new URLSearchParams(location.search).get("character"));
        return characters.find((item) => item.id === id) ?? characters[0];
    });
    const [favoriteIds, setFavoriteIds] = useState<number[]>(() => { try { return JSON.parse(localStorage.getItem("glamora-liked-characters") || "[]") as number[]; } catch { return []; } });
    const [showLikedOnly, setShowLikedOnly] = useState(false);
    const [message, setMessage] = useState("");
    useEffect(() => { localStorage.setItem("glamora-liked-characters", JSON.stringify(favoriteIds)); }, [favoriteIds]);

    const [mysteryItem, setMysteryItem] = useState<string | null>(() => {
        return new URLSearchParams(location.search).get("mysteryItem");
    });

    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const item = params.get("mysteryItem");
        if (item) setMysteryItem(item);
        const id = Number(params.get("character"));
        const character = characters.find((item) => item.id === id);
        if (character) setSelectedCharacter(character);
        const studio = params.get("studio");
        if (studio) {
            const featureTabs: Record<string, StudioTab> = {
                "Character Studio": "Dresses", "Makeup Studio": "Makeup", "Hair Salon": "Hairstyles",
                "Fashion Closet": "Dresses", "Fashion Designer": "Dresses", "Photoshoot Studio": "Photoshoot"
            };
            startMakeover(featureTabs[studio] ?? "Dresses");
        }
        // URL parameters are treated as one-time navigation actions.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [location.search]);

    const filteredCharacters = useMemo(() => {
        const searchTerm = search.toLowerCase().trim();
        return characters.filter((character) => {
            const matchesCategory = activeCategory === "All" || character.category === activeCategory;
            const matchesSearch = character.name.toLowerCase().includes(searchTerm) || character.category.toLowerCase().includes(searchTerm);
            return matchesCategory && matchesSearch && (!showLikedOnly || favoriteIds.includes(character.id));
        });
    }, [activeCategory, search, showLikedOnly, favoriteIds]);

    const toggleFavorite = (id: number) => {
        setFavoriteIds((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
    };

    const selectCharacter = (character: Character) => {
        setSelectedCharacter(character);
        setMessage("");
    };

    return (
        <section className={styles.showcase} id="character-showcase">
            <div className={styles.sectionHeading}>
                <span className={styles.eyebrow}><Sparkles size={15} /> YOUR MAGICAL STYLE WORLD</span>
                <h2>Meet Your <span>Characters</span></h2>
                <p>Choose your favorite character and create a style that tells your story.</p>
            </div>

            <div className={styles.collectionLayout}>
                <div className={styles.previewPanel}>
                    <div className={styles.previewTop}>
                        <span className={styles.previewLabel}><Sparkles size={14} /> YOUR SELECTED CHARACTER</span>
                        <span className={styles.characterCount}>{characters.length} CHARACTERS</span>
                    </div>
                    <AnimatePresence mode="wait">
                        <motion.div key={selectedCharacter.id} className={`${styles.characterPreview} ${styles[selectedCharacter.colors]}`}
                            initial={{ opacity: 0, scale: 0.85, y: 15 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: -10 }} transition={{ duration: 0.3 }}>
                            <div className={styles.previewSparkle}>✦</div>
                            <div className={styles.previewSparkleTwo}>✧</div>
                            <div className={styles.previewCircle}>
                                <motion.span className={styles.bigAvatar} animate={{ y: [0, -10, 0], rotate: [0, 2, 0, -2, 0] }} transition={{ duration: 4, repeat: Infinity }}>{selectedCharacter.emoji}</motion.span>
                            </div>
                            <span className={styles.previewCategory}>{selectedCharacter.category}</span>
                        </motion.div>
                    </AnimatePresence>
                    <div className={styles.previewDetails}>
                        <div>
                            <span className={styles.personality}>{selectedCharacter.personality}</span>
                            <h3>{selectedCharacter.name}</h3>
                            <p>{selectedCharacter.description}</p>
                        </div>
                        <button className={styles.makeoverButton} onClick={() => startMakeover("Dresses")} type="button">
                            <WandSparkles size={17} /> {user ? "Start Makeover" : "Create account to start"}
                        </button>
                        {message && <motion.p className={styles.successMessage} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }}>{message}</motion.p>}
                    </div>
                </div>

                <div className={styles.collectionPanel}>
                    <div className={styles.collectionHeader}>
                        <div><h3>Explore Characters</h3><p>Pick a character to see her style world.</p></div>
                        <span className={styles.resultCount}>{filteredCharacters.length} found</span>
                    </div>
                    <div className={styles.searchBox}>
                        <Search size={17} />
                        <input type="text" placeholder="Search characters..." value={search} onChange={(event) => setSearch(event.target.value)} aria-label="Search characters" />
                        {search && <button type="button" onClick={() => setSearch("")} aria-label="Clear search">×</button>}
                    </div>
                    <div className={styles.categoryFilters}>
                        <button type="button" className={showLikedOnly ? styles.activeFilter : ""} onClick={() => setShowLikedOnly(value => !value)}>♥ Liked ({favoriteIds.length})</button>
                        {categories.map((category) => <button type="button" key={category} className={activeCategory === category ? styles.activeFilter : ""} onClick={() => setActiveCategory(category)}>{category === "All" ? "All" : `${category}s`}</button>)}
                    </div>
                    <div className={styles.characterGrid}>
                        {filteredCharacters.map((character) => {
                            const isSelected = selectedCharacter.id === character.id;
                            const isFavorite = favoriteIds.includes(character.id);
                            return (
                                <motion.button type="button" key={character.id} className={`${styles.characterCard} ${isSelected ? styles.selectedCard : ""}`} onClick={() => selectCharacter(character)} whileHover={{ y: -5, scale: 1.025 }} whileTap={{ scale: 0.96 }} aria-pressed={isSelected}>
                                    <span className={`${styles.cardAvatar} ${styles[character.colors]}`}><span>{character.emoji}</span></span>
                                    <span className={styles.cardName}>{character.name}</span>
                                    <span className={styles.cardCategory}>{character.category}</span>
                                    <span role="button" tabIndex={0} className={`${styles.favoriteButton} ${isFavorite ? styles.favorited : ""}`} aria-label={isFavorite ? `Remove ${character.name} from favorites` : `Add ${character.name} to favorites`}
                                        onClick={(event) => { event.stopPropagation(); toggleFavorite(character.id); }}
                                        onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); event.stopPropagation(); toggleFavorite(character.id); } }}>
                                        <Heart size={14} fill={isFavorite ? "currentColor" : "none"} />
                                    </span>
                                    {isSelected && <span className={styles.selectedBadge}>SELECTED</span>}
                                </motion.button>
                            );
                        })}
                        {filteredCharacters.length === 0 && <div className={styles.emptyState}>
                            <span>🔎</span><h4>No characters found</h4><p>Try another name or choose a different category.</p>
                            <button type="button" onClick={() => { setSearch(""); setActiveCategory("All"); setShowLikedOnly(false); }}>Show all characters</button>
                        </div>}
                    </div>
                </div>
            </div>
            <p className={styles.bottomMessage}>✨ Every character has a story. Make yours magical! ✨</p>
            <AnimatePresence>
                {showMakeover && <CharacterMakeover key={selectedCharacter.id} characterName={selectedCharacter.name} characterEmoji={selectedCharacter.emoji} characterCategory={selectedCharacter.category} initialTab={makeoverTab} initialMysteryItem={mysteryItem} onClose={() => setShowMakeover(false)} />}
            </AnimatePresence>
        </section>
    );
}
