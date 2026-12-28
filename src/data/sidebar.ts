import {
  FaDownload,
  FaCog,
  FaPlay,
  FaLayerGroup,
  FaPuzzlePiece,
  FaPlusSquare,
  FaKeyboard,
  FaPalette,
  FaTachometerAlt,
  FaWrench,
  FaBookOpen,
} from "react-icons/fa";
import type { NavSection } from "@nitrobrain/ui";

export const docsSidebarSections: NavSection[] = [
  {
    title: "Getting Started",
    items: [
      { id: "introduction", label: "Introduction", href: "/docs/introduction", icon: FaBookOpen },
      { id: "installation", label: "Installation", href: "/docs/installation", icon: FaDownload },
      { id: "configuration", label: "Configuration", href: "/docs/configuration", icon: FaCog },
      { id: "first-steps", label: "First Steps", href: "/docs/first-steps", icon: FaPlay },
    ],
  },
  {
    title: "Plugins",
    items: [
      {
        id: "plugin-manager",
        label: "Plugin Manager",
        href: "/docs/plugin-manager",
        icon: FaLayerGroup,
      },
      {
        id: "popular-plugins",
        label: "Popular Plugins",
        href: "/docs/popular-plugins",
        icon: FaPuzzlePiece,
      },
      {
        id: "custom-plugins",
        label: "Custom Plugins",
        href: "/docs/custom-plugins",
        icon: FaPlusSquare,
      },
    ],
  },
  {
    title: "Guides",
    items: [
      { id: "keybindings", label: "Keybindings", href: "/docs/keybindings", icon: FaKeyboard },
      { id: "themes", label: "Themes", href: "/docs/themes", icon: FaPalette },
      {
        id: "performance",
        label: "Performance",
        href: "/docs/performance",
        icon: FaTachometerAlt,
      },
      {
        id: "troubleshooting",
        label: "Troubleshooting",
        href: "/docs/troubleshooting",
        icon: FaWrench,
      },
    ],
  },
];

