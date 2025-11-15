// interfaces/index.ts
export interface PillProps {
  title: string;
}

export interface CardProps {
  title: string;
  location: string;
  price: string;
  pills: string[];
}

export interface ButtonProps {
  title: string;
  size?: "small" | "medium" | "large";
  shape?: "rounded-sm" | "rounded-md" | "rounded-full";
}
