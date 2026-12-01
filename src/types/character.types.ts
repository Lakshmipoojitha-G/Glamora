
export type CharacterCategory =
  | "Princess"
  | "Anime"
  | "Cartoon"
  | "Fairy"
  | "Mermaid"
  | "Fashion";

export interface Character {
  id: number;
  name: string;
  category: CharacterCategory;
  emoji: string;
  description: string;
  personality: string;
  colors: string;
}

export type CharacterAction = "idle" | "wave" | "dance" | "pose";

export type MakeupArea = "eyes" | "lips" | "cheeks";
