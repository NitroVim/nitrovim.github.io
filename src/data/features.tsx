import type { IconType } from "react-icons";
import {
  FaBolt,
  FaBug,
  FaCode,
  FaCompass,
  FaDesktop,
  FaGitAlt,
  FaMagic,
  FaPalette,
  FaSearch,
} from "react-icons/fa";

interface IFeature {
  title: string;
  description: string;
  icon: IconType;
  href: string;
}

export const features: IFeature[] = [
  {
    title: "Native LSP & Mason",
    description:
      "Native vim.lsp with Mason-managed servers, Lspsaga hover and code actions, inline diagnostics, and an auto-installed server list.",
    icon: FaCode,
    href: "/docs/first-steps#managing-lsps",
  },
  {
    title: "Smart Completion",
    description:
      "nvim-cmp combines LSP, LuaSnip, buffer, path, and cmdline sources with ghost text and a bordered documentation window.",
    icon: FaMagic,
    href: "/docs/popular-plugins#completion-snippets",
  },
  {
    title: "Fuzzy Finding",
    description:
      "Telescope finds files, greps live across the project, lists open buffers, and searches help tags from leader shortcuts.",
    icon: FaSearch,
    href: "/docs/keybindings#telescope",
  },
  {
    title: "File Explorer",
    description:
      "nvim-tree with icons, git status, and diagnostics. Toggle, focus, refresh, or move the tree left, right, or center.",
    icon: FaCompass,
    href: "/docs/keybindings#file-explorer",
  },
  {
    title: "Git Integration",
    description:
      "Gitsigns with inline blame and hunk navigation plus a floating LazyGit terminal that opens with a single leader shortcut.",
    icon: FaGitAlt,
    href: "/docs/keybindings#terminal-tools",
  },
  {
    title: "Debugging (DAP)",
    description:
      "nvim-dap and nvim-dap-ui provide breakpoints, stepping, REPL, and auto-opening debug panels across supported languages.",
    icon: FaBug,
    href: "/docs/keybindings#debugging-dap",
  },
  {
    title: "24 Theme Variants",
    description:
      "Nine theme families in one live-preview Telescope picker, saved to theme.json for the next launch.",
    icon: FaPalette,
    href: "/docs/themes",
  },
  {
    title: "Transparent UI",
    description:
      "Toggle transparency for editor highlights, floats, Telescope, NvimTree, terminals, and statusline groups - persisted between sessions.",
    icon: FaDesktop,
    href: "/docs/themes#transparency-mode",
  },
  {
    title: "Fast Lazy-Loaded Startup",
    description:
      "lazy.nvim imports one-file plugin specs per category, caches startup, resets packpath, and disables unused Vim built-ins.",
    icon: FaBolt,
    href: "/docs/performance",
  },
];
