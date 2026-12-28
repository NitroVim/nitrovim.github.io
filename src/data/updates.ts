interface IUpdate {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  current?: boolean;
  currentLabel?: string;
  tags: string[];
}

export const updates: IUpdate[] = [
  {
    id: "v2.0.0",
    title: "v2.0.0 - NitroVim v2.0.0 release",
    description:
      "Restructured NitroVim into modular core, ui, lsp, plugins, modules, and snippets directories, added Mason-managed LSP setup with per-language configurations, revamped diagnostics and dashboard, and published the first complete documentation set.",
    timestamp: "Mar 15, 2026",
    current: true,
    currentLabel: "Latest release",
    tags: ["release", "architecture", "docs"],
  },
  {
    id: "v1.9.5",
    title: "v1.9.5 - Updates & Improvements",
    description:
      "Added the VTerm command, renamed DeleteAllBuffers to CloseAllBuffers, improved Telescope ignore patterns, fixed Noice macro display, and polished theme and Treesitter behavior.",
    timestamp: "Nov 16, 2025",
    tags: ["commands", "ui", "fixes"],
  },
  {
    id: "v1.9.4",
    title: "v1.9.4 - Transparency & UI Fixes",
    description:
      "Persisted transparent.nvim state across sessions and fixed transparency for terminal backgrounds, lualine mode colors, and bufferline tabs.",
    timestamp: "Oct 10, 2025",
    tags: ["transparency", "ui"],
  },
  {
    id: "v1.9.3",
    title: "v1.9.3 - Enhanced NvimTree, Dashboard & Sessions",
    description:
      "Enhanced the file explorer, refreshed the dashboard ASCII art, added project.nvim and auto-session, and improved completion with ghost text.",
    timestamp: "Oct 7, 2025",
    tags: ["editor", "projects", "sessions"],
  },
  {
    id: "v1.8.3",
    title: "v1.8.3 - Theme Persistence & More",
    description:
      "Added theme saving plus venn.nvim for drawing ASCII diagrams, streamlined the statusline, and updated LSP setup for Neovim 0.11+.",
    timestamp: "Oct 2, 2025",
    tags: ["themes", "plugins", "fixes"],
  },
];
