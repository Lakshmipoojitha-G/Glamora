
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
    X,
    Trash2,
    Sparkles,
    Shirt,
    Pencil,
    Check,
    Heart,
    CalendarDays,
    WandSparkles,
} from "lucide-react";
import styles from "./SavedLooksGallery.module.css";
import { useAuth } from "../../auth/useAuth";

export type SavedLook = {
    id?: string;
    characterName: string;
    fashionMode: "dress" | "separates";
    outfit: string;
    outfitStyle: string;
    top: string;
    topColor: string;
    bottom: string;
    bottomColor: string;
    outerwear: string;
    outerwearColor: string;
    hair: string;
    hairColor: string;
    shoes: string;
    accessories: string[];
    makeup: {
        eyes: Record<string, string>;
        lips: Record<string, string>;
        cheeks: Record<string, string>;
    };
    date: string;
    name?: string;
};

type StoredLook = SavedLook & { id: string };

type SavedLooksGalleryProps = {
    onClose: () => void;
    onLoad: (look: SavedLook) => void;
};

const STORAGE_KEY = "glamora-saved-looks";

function createId() {
    return globalThis.crypto?.randomUUID?.() ??
        `look-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function readSavedLooks(): StoredLook[] {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);

        if (!stored) return [];

        const parsed: unknown = JSON.parse(stored);

        if (!Array.isArray(parsed)) return [];

        return parsed
            .filter(
                (item): item is SavedLook =>
                    item !== null &&
                    typeof item === "object" &&
                    typeof item.characterName === "string" &&
                    typeof item.date === "string"
            )
            .map((item) => ({
                ...item,
                id: item.id || createId(),
            }));
    } catch (error) {
        console.error("Could not read saved looks:", error);
        return [];
    }
}

function formatDate(date: string) {
    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
        return "Date unavailable";
    }

    return parsedDate.toLocaleDateString(undefined, {
        day: "numeric",
        month: "short",
        year: "numeric",
    });
}

function getLookTitle(look: SavedLook, index: number) {
    return look.name?.trim() || `${look.characterName}'s Look ${index + 1}`;
}

function getOutfitDescription(look: SavedLook) {
    if (look.fashionMode === "separates") {
        return [
            look.top,
            look.bottom,
            look.outerwear !== "None" ? look.outerwear : "",
        ]
            .filter(Boolean)
            .join(" · ");
    }

    return look.outfitStyle || "Custom dress";
}

export default function SavedLooksGallery({
    onClose,
    onLoad,
}: SavedLooksGalleryProps) {
    const [looks, setLooks] = useState<StoredLook[]>(() => readSavedLooks());
    const { token } = useAuth();
    const [editingId, setEditingId] = useState<string | null>(null);
    const [editingName, setEditingName] = useState("");
    const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(
        null
    );

    useEffect(() => {
        const local = readSavedLooks();
        if (token) fetch(`${import.meta.env.VITE_API_URL || "http://localhost:4000/api"}/looks`, { headers: { Authorization: `Bearer ${token}` } })
            .then(r => r.ok ? r.json() : Promise.reject(new Error("Could not load cloud wardrobe")))
            .then(data => { const remote = Array.isArray(data.looks) ? data.looks as StoredLook[] : []; if (remote.length) { setLooks(remote); localStorage.setItem(STORAGE_KEY, JSON.stringify(remote)); } else if (local.length) { fetch(`${import.meta.env.VITE_API_URL || "http://localhost:4000/api"}/looks/sync`, { method: "PUT", headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` }, body: JSON.stringify({ looks: local }) }).catch(console.error); } })
            .catch(error => console.warn("Cloud wardrobe unavailable; using this browser's saved looks.", error));
    }, [token]);

    const persistLooks = (updatedLooks: StoredLook[]) => {
        try {
            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(updatedLooks)
            );

            setLooks(updatedLooks);
            if (token) fetch(`${import.meta.env.VITE_API_URL || "http://localhost:4000/api"}/looks/sync`, { method: "PUT", headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` }, body: JSON.stringify({ looks: updatedLooks }) }).then(r => { if (!r.ok) throw new Error("Cloud save failed"); }).catch(error => console.warn("Could not sync wardrobe to account:", error));
            return true;
        } catch (error) {
            console.error("Could not update saved looks:", error);
            window.alert(
                "Unable to update your wardrobe. Please check your browser storage."
            );
            return false;
        }
    };

    const startRename = (look: StoredLook, index: number) => {
        setEditingId(look.id);
        setEditingName(getLookTitle(look, index));
        setConfirmDeleteId(null);
    };

    const saveRename = (id: string) => {
        const trimmedName = editingName.trim();

        if (!trimmedName) return;

        const updatedLooks = looks.map((look) =>
            look.id === id
                ? { ...look, name: trimmedName }
                : look
        );

        if (persistLooks(updatedLooks)) {
            setEditingId(null);
            setEditingName("");
        }
    };

    const deleteLook = (id: string) => {
        const updatedLooks = looks.filter(
            (look) => look.id !== id
        );

        if (updatedLooks.length === looks.length) {
            console.error("Saved look not found:", id);
            return;
        }

        if (persistLooks(updatedLooks)) {
            setConfirmDeleteId(null);
            setEditingId(null);
            setEditingName("");
        }
    };

    const handleLoad = (look: StoredLook) => {
        onLoad(look);
    };

    return (
        <motion.div
            className={styles.overlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(event) => {
                event.stopPropagation();
                onClose();
            }}
        >
            <motion.section
                className={styles.gallery}
                initial={{ opacity: 0, y: 24, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 18, scale: 0.98 }}
                transition={{ duration: 0.22 }}
                onClick={(event) => event.stopPropagation()}
                role="dialog"
                aria-modal="true"
                aria-labelledby="wardrobe-title"
            >
                <header className={styles.header}>
                    <div className={styles.heading}>
                        <span className={styles.eyebrow}>
                            <Sparkles size={14} />
                            YOUR PERSONAL COLLECTION
                        </span>

                        <h2 id="wardrobe-title">My Wardrobe</h2>

                        <p>
                            Your favourite styles, saved in one magical place.
                        </p>
                    </div>

                    <button
                        type="button"
                        className={styles.closeButton}
                        onClick={onClose}
                        aria-label="Close My Wardrobe"
                    >
                        <X size={21} />
                    </button>
                </header>

                <div className={styles.collectionBar}>
                    <div className={styles.collectionCount}>
                        <Heart size={17} />
                        <span>
                            <strong>{looks.length}</strong>{" "}
                            {looks.length === 1 ? "saved look" : "saved looks"}
                        </span>
                    </div>

                    <span className={styles.collectionHint}>
                        Keep creating your signature style!
                    </span>
                </div>

                {looks.length === 0 ? (
                    <div className={styles.emptyState}>
                        <div className={styles.emptyIcon}>
                            <Shirt size={42} strokeWidth={1.4} />
                            <Sparkles
                                className={styles.emptySparkle}
                                size={19}
                            />
                        </div>

                        <h3>Your wardrobe is waiting!</h3>

                        <p>
                            You haven't saved any looks yet. Create an outfit
                            in the makeover studio and tap{" "}
                            <strong>Save My Look</strong> to add your first
                            design here.
                        </p>

                        <button
                            type="button"
                            className={styles.emptyButton}
                            onClick={onClose}
                        >
                            <WandSparkles size={17} />
                            Create a look
                        </button>
                    </div>
                ) : (
                    <div className={styles.lookGrid}>
                        <AnimatePresence mode="popLayout">
                            {looks.map((look, index) => (
                                <motion.article
                                    className={styles.lookCard}
                                    key={look.id}
                                    layout
                                    initial={{ opacity: 0, y: 12 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.92 }}
                                    transition={{ duration: 0.18 }}
                                >
                                    <div className={styles.cardPreview}>
                                        <span className={styles.previewSparkle}>
                                            ✦
                                        </span>
                                        <span
                                            className={
                                                styles.previewSparkleTwo
                                            }
                                        >
                                            ✧
                                        </span>

                                        <div className={styles.previewAvatar}>
                                            <span
                                                className={styles.avatarHair}
                                            >
                                                ●
                                            </span>
                                            <span
                                                className={styles.avatarFace}
                                            >
                                                ☺
                                            </span>
                                            <span
                                                className={styles.avatarOutfit}
                                                style={{
                                                    backgroundColor:
                                                        look.fashionMode ===
                                                            "separates"
                                                            ? look.topColor ||
                                                            "#ed91c4"
                                                            : look.outfit ||
                                                            "#ed91c4",
                                                }}
                                            />
                                            <span
                                                className={styles.avatarBottom}
                                                style={{
                                                    backgroundColor:
                                                        look.fashionMode ===
                                                            "separates"
                                                            ? look.bottomColor ||
                                                            "#628dc7"
                                                            : "#f0c3dc",
                                                }}
                                            />
                                        </div>

                                        <span
                                            className={styles.previewCharacter}
                                        >
                                            {look.characterName}
                                        </span>
                                    </div>

                                    <div className={styles.cardBody}>
                                        {editingId === look.id ? (
                                            <div className={styles.renameForm}>
                                                <input
                                                    type="text"
                                                    value={editingName}
                                                    onChange={(event) =>
                                                        setEditingName(
                                                            event.target.value
                                                        )
                                                    }
                                                    onKeyDown={(event) => {
                                                        if (
                                                            event.key ===
                                                            "Enter"
                                                        ) {
                                                            saveRename(look.id);
                                                        }

                                                        if (
                                                            event.key ===
                                                            "Escape"
                                                        ) {
                                                            setEditingId(null);
                                                            setEditingName("");
                                                        }
                                                    }}
                                                    maxLength={40}
                                                    autoFocus
                                                    aria-label="New saved look name"
                                                />

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        saveRename(look.id)
                                                    }
                                                    disabled={
                                                        !editingName.trim()
                                                    }
                                                    aria-label="Save new name"
                                                    title="Save name"
                                                >
                                                    <Check size={16} />
                                                </button>
                                            </div>
                                        ) : (
                                            <h3
                                                title={getLookTitle(
                                                    look,
                                                    index
                                                )}
                                            >
                                                {getLookTitle(look, index)}
                                            </h3>
                                        )}

                                        <p
                                            className={
                                                styles.outfitDescription
                                            }
                                        >
                                            {getOutfitDescription(look)}
                                        </p>

                                        <div className={styles.cardMeta}>
                                            <span>
                                                <CalendarDays size={13} />
                                                {formatDate(look.date)}
                                            </span>
                                        </div>

                                        <div className={styles.cardActions}>
                                            <button
                                                type="button"
                                                className={styles.loadButton}
                                                onClick={() =>
                                                    handleLoad(look)
                                                }
                                            >
                                                <WandSparkles size={15} />
                                                Wear this look
                                            </button>

                                            <button
                                                type="button"
                                                className={styles.iconButton}
                                                onClick={() =>
                                                    startRename(look, index)
                                                }
                                                aria-label={`Rename ${getLookTitle(
                                                    look,
                                                    index
                                                )}`}
                                                title="Rename look"
                                            >
                                                <Pencil size={15} />
                                            </button>

                                            <button
                                                type="button"
                                                className={`${styles.iconButton} ${styles.deleteButton}`}
                                                onClick={() => deleteLook(look.id)}
                                                aria-label={`Delete ${getLookTitle(
                                                    look,
                                                    index
                                                )}`}
                                                title="Delete look"
                                            >
                                                <Trash2 size={15} />
                                            </button>
                                        </div>

                                        {confirmDeleteId === look.id && (
                                            <div
                                                className={
                                                    styles.deleteConfirmation
                                                }
                                            >
                                                <p>
                                                    Delete this saved look?
                                                </p>

                                                <div>
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            setConfirmDeleteId(
                                                                null
                                                            )
                                                        }
                                                    >
                                                        Keep it
                                                    </button>

                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            deleteLook(look.id)
                                                        }
                                                    >
                                                        Delete
                                                    </button>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </motion.article>
                            ))}
                        </AnimatePresence>
                    </div>
                )}

                <footer className={styles.footer}>
                    <span>✨ Every look tells your story.</span>

                    <button type="button" onClick={onClose}>
                        Back to makeover
                    </button>
                </footer>
            </motion.section>
        </motion.div>
    );
}
