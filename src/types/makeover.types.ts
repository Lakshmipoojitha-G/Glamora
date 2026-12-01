
export type Tab =
  | "Dresses"
  | "Tops"
  | "Bottoms"
  | "Outerwear"
  | "Hairstyles"
  | "Shoes"
  | "Makeup"
  | "Accessories";

export type MakeupArea = "eyes" | "lips" | "cheeks";

export type CharacterAction = "idle" | "wave" | "dance" | "pose";

export type StyleOption = {
  name: string;
  icon: string;
  color: string;
};

export type MakeupTool = {
  name: string;
  icon: string;
  area: MakeupArea;
  defaultColor: string;
  colors: string[];
};

export type PhotoshootStudioProps = {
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
};
