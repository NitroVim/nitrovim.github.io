export interface DocHeading {
  id: string;
  text: string;
  level: number;
}

export interface DocPage {
  slug: string;
  title: string;
  section: string;
  description: string;
  lastUpdated: string;
  headings: DocHeading[];
  prev?: { title: string; href: string };
  next?: { title: string; href: string };
}

export const docsVersion = "v2.0.0";

export const docsData: Record<string, DocPage> = {
  introduction: {
    slug: "introduction",
    title: "Introduction",
    section: "Getting Started",
    description:
      "Welcome to NitroVim - a modern, blazing-fast Neovim distribution that comes pre-configured with LSP, completion, fuzzy finding, git integration, 9 theme families with 24 variants, and transparency.",
    lastUpdated: "March 2026",
    headings: [
      { id: "what-is-nitrovim", text: "What is NitroVim?", level: 2 },
      { id: "key-features", text: "Key Features", level: 2 },
      { id: "architecture-stack", text: "Architecture & Stack", level: 2 },
      { id: "comparison", text: "NitroVim vs Vanilla Neovim", level: 2 },
      { id: "next-steps", text: "Next Steps", level: 2 },
    ],
    next: { title: "Installation", href: "/docs/installation" },
  },
  installation: {
    slug: "installation",
    title: "Installation",
    section: "Getting Started",
    description:
      "Install NitroVim on Linux, macOS, or Windows, install optional Lazygit, and verify your setup with :checkhealth.",
    lastUpdated: "March 2026",
    headings: [
      { id: "prerequisites", text: "Prerequisites", level: 2 },
      { id: "manual-install", text: "Manual Installation", level: 2 },
      { id: "installing-lazygit", text: "Installing Lazygit", level: 2 },
      { id: "backup-config", text: "Back Up an Existing Config", level: 2 },
      { id: "verification", text: "Verify the Installation", level: 2 },
    ],
    prev: { title: "Introduction", href: "/docs/introduction" },
    next: { title: "Configuration", href: "/docs/configuration" },
  },
  configuration: {
    slug: "configuration",
    title: "Configuration",
    section: "Getting Started",
    description:
      "Understand the lua/nitro/ module layout, change editor options, use custom commands, and configure themes, auto-save, and formatting.",
    lastUpdated: "March 2026",
    headings: [
      { id: "directory-structure", text: "Directory Structure", level: 2 },
      { id: "core-modules", text: "Core Modules", level: 2 },
      { id: "options-settings", text: "Editor Options", level: 2 },
      { id: "custom-commands", text: "Custom Commands", level: 2 },
      { id: "appearance-theme", text: "Appearance & Theme Persistence", level: 2 },
      { id: "auto-save-config", text: "Auto-Save & Formatting", level: 2 },
    ],
    prev: { title: "Installation", href: "/docs/installation" },
    next: { title: "First Steps", href: "/docs/first-steps" },
  },
  "first-steps": {
    slug: "first-steps",
    title: "First Steps",
    section: "Getting Started",
    description:
      "Your first walkthrough after installing NitroVim: bootstrap plugins, open the dashboard, run health checks, and manage LSP servers with Mason.",
    lastUpdated: "March 2026",
    headings: [
      { id: "first-launch", text: "First Launch", level: 2 },
      { id: "dashboard-nitrolearn", text: "Dashboard & NitroLearn", level: 2 },
      { id: "running-checkhealth", text: "Health Check", level: 2 },
      { id: "managing-lsps", text: "Managing LSPs with Mason", level: 2 },
      { id: "treesitter-parsers", text: "Treesitter Parsers", level: 2 },
      { id: "projects-sessions", text: "Projects, Sessions & Auto-Save", level: 2 },
    ],
    prev: { title: "Configuration", href: "/docs/configuration" },
    next: { title: "Plugin Manager", href: "/docs/plugin-manager" },
  },
  "plugin-manager": {
    slug: "plugin-manager",
    title: "Plugin Manager (Lazy.nvim)",
    section: "Plugins",
    description:
      "Master lazy.nvim - the plugin manager that keeps NitroVim's startup fast with event, command, and keymap based lazy loading.",
    lastUpdated: "March 2026",
    headings: [
      { id: "about-lazy", text: "Why Lazy.nvim?", level: 2 },
      { id: "essential-commands", text: "Essential Commands", level: 2 },
      { id: "lazy-loading-triggers", text: "Lazy Loading Triggers", level: 2 },
      { id: "lockfile-management", text: "Lockfile Management", level: 2 },
      { id: "profiling-plugins", text: "Profiling Startup", level: 2 },
    ],
    prev: { title: "First Steps", href: "/docs/first-steps" },
    next: { title: "Popular Plugins", href: "/docs/popular-plugins" },
  },
  "popular-plugins": {
    slug: "popular-plugins",
    title: "Popular Pre-Installed Plugins",
    section: "Plugins",
    description:
      "Explore the plugins that ship with NitroVim, grouped by category, with representative configurations and a complete catalog.",
    lastUpdated: "March 2026",
    headings: [
      { id: "lsp-intelligence", text: "LSP & Diagnostics", level: 2 },
      { id: "completion-snippets", text: "Completion & Snippets", level: 2 },
      { id: "navigation-editing", text: "Navigation & Editing", level: 2 },
      { id: "ui-visuals", text: "UI & Appearance", level: 2 },
      { id: "debugging-languages", text: "Debugging, Treesitter & Languages", level: 2 },
      { id: "full-plugin-list", text: "Complete Plugin Catalog", level: 2 },
    ],
    prev: { title: "Plugin Manager", href: "/docs/plugin-manager" },
    next: { title: "Custom Plugins", href: "/docs/custom-plugins" },
  },
  "custom-plugins": {
    slug: "custom-plugins",
    title: "Custom Plugins & Extensions",
    section: "Plugins",
    description:
      "Add, override, and remove plugins and custom snippets in NitroVim's modular lua/nitro/plugin layout.",
    lastUpdated: "March 2026",
    headings: [
      { id: "adding-plugins", text: "Adding Plugins", level: 2 },
      { id: "plugin-spec-format", text: "Plugin Specification", level: 2 },
      { id: "overriding-defaults", text: "Overriding Defaults", level: 2 },
      { id: "custom-snippets", text: "Custom Snippets", level: 2 },
      { id: "language-servers", text: "Language Servers", level: 2 },
      { id: "example-recipes", text: "Example Recipes", level: 2 },
    ],
    prev: { title: "Popular Plugins", href: "/docs/popular-plugins" },
    next: { title: "Keybindings", href: "/docs/keybindings" },
  },
  keybindings: {
    slug: "keybindings",
    title: "Keybindings & Cheat Sheet",
    section: "Guides",
    description:
      "Complete reference for NitroVim's default keyboard shortcuts: navigation, files, telescope, terminal, LSP, DAP, diagnostics, and specialized tools.",
    lastUpdated: "March 2026",
    headings: [
      { id: "leader-key", text: "The Leader Key", level: 2 },
      { id: "general-navigation", text: "General & Navigation", level: 2 },
      { id: "file-explorer", text: "File Explorer (NvimTree)", level: 2 },
      { id: "telescope", text: "Fuzzy Finder (Telescope)", level: 2 },
      { id: "terminal-tools", text: "Terminal & LazyGit", level: 2 },
      { id: "lsp", text: "LSP & Code Intelligence", level: 2 },
      { id: "debugging-dap", text: "Debugging (DAP)", level: 2 },
      { id: "trouble-lists", text: "Diagnostics & Lists (Trouble)", level: 2 },
      { id: "specialized-tools", text: "Specialized Tools", level: 2 },
      { id: "snippets-completion", text: "Snippets & Completion", level: 2 },
    ],
    prev: { title: "Custom Plugins", href: "/docs/custom-plugins" },
    next: { title: "Themes", href: "/docs/themes" },
  },
  themes: {
    slug: "themes",
    title: "Themes & Visuals",
    section: "Guides",
    description:
      "Explore the 9 built-in theme families with 24 variants, switch them live with :ThemeSwitch, and control transparency and UI modules.",
    lastUpdated: "March 2026",
    headings: [
      { id: "builtin-themes", text: "Built-in Themes", level: 2 },
      { id: "theme-switch", text: "Interactive Switcher", level: 2 },
      { id: "transparency-mode", text: "Transparency Mode", level: 2 },
      { id: "ui-components", text: "Dashboard, Statusline & Bufferline", level: 2 },
      { id: "theme-json", text: "Persistent Theme", level: 2 },
    ],
    prev: { title: "Keybindings", href: "/docs/keybindings" },
    next: { title: "Performance", href: "/docs/performance" },
  },
  performance: {
    slug: "performance",
    title: "Performance & Optimization",
    section: "Guides",
    description:
      "Learn how NitroVim stays fast with lazy-loaded plugins, a preconfigured lazy.nvim cache, and disabled built-in Vim plugins.",
    lastUpdated: "March 2026",
    headings: [
      { id: "startup-benchmarks", text: "Startup Benchmarks", level: 2 },
      { id: "lazy-cache", text: "Lazy.nvim Cache & Runtime Path", level: 2 },
      { id: "disabled-builtins", text: "Disabled Vim Built-ins", level: 2 },
      { id: "lazy-profile", text: "Profiling with :Lazy profile", level: 2 },
      { id: "memory-footprint", text: "Memory Footprint & Optimization Tips", level: 2 },
    ],
    prev: { title: "Themes", href: "/docs/themes" },
    next: { title: "Troubleshooting", href: "/docs/troubleshooting" },
  },
  troubleshooting: {
    slug: "troubleshooting",
    title: "Troubleshooting & FAQ",
    section: "Guides",
    description:
      "Solutions to common issues: missing icons, LSP/Mason setup, Lazygit, startup profiling, manual formatting, and reporting bugs.",
    lastUpdated: "March 2026",
    headings: [
      { id: "common-issues", text: "Common Issues", level: 2 },
      { id: "health-checks", text: "Health Checks & Updates", level: 2 },
      { id: "lazygit-integration", text: "Lazygit Not Found", level: 2 },
      { id: "lsp-mason", text: "LSP Not Attaching / Mason", level: 2 },
      { id: "formatting-autosave", text: "Formatting & Auto-Save", level: 2 },
      { id: "clean-reinstall", text: "Clean Reinstall", level: 2 },
      { id: "reporting-issues", text: "Reporting Issues", level: 2 },
    ],
    prev: { title: "Performance", href: "/docs/performance" },
  },
};

export const docsOrder = Object.keys(docsData);
