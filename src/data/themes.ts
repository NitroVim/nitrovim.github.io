interface ITheme {
  family: string;
  colorscheme: string;
  variants: string[];
  note: string;
}

export const themes: ITheme[] = [
  {
    family: "OneDark",
    colorscheme: "onedark",
    variants: ["darker", "cool", "warm"],
    note: "Default theme, applied with the darker variant when no theme.json exists.",
  },
  {
    family: "Monokai",
    colorscheme: "monokai",
    variants: ["soda", "pro", "ristretto"],
    note: "Classic Monokai palette with three styles.",
  },
  {
    family: "TokyoNight",
    colorscheme: "tokyonight",
    variants: ["night", "storm", "day", "moon"],
    note: "Four TokyoNight styles ranging from dark to light.",
  },
  {
    family: "Gruvbox",
    colorscheme: "gruvbox",
    variants: ["dark", "light"],
    note: "Warm retro palette in dark and light contrast modes.",
  },
  {
    family: "Catppuccin",
    colorscheme: "catppuccin",
    variants: ["latte", "frappe", "macchiato", "mocha"],
    note: "All four Catppuccin flavours.",
  },
  {
    family: "Dracula",
    colorscheme: "dracula",
    variants: ["default"],
    note: "The classic Dracula theme.",
  },
  {
    family: "Nord",
    colorscheme: "nord",
    variants: ["default"],
    note: "Arctic, bluish palette.",
  },
  {
    family: "Everforest",
    colorscheme: "everforest",
    variants: ["soft", "medium", "hard"],
    note: "Forest-inspired palette in three background intensities.",
  },
  {
    family: "Rose Pine",
    colorscheme: "rose-pine",
    variants: ["main", "moon", "dawn"],
    note: "Main, moon, and dawn variants.",
  },
];
