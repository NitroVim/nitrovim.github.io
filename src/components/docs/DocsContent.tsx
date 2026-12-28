import type { ReactNode } from "react";
import {
  Accordion,
  Alert,
  Badge,
  Button,
  Card,
  CodeSnippet,
  Kbd,
  KeyValueList,
  NumberTicker,
  SimpleTable,
  Tabs,
} from "@nitrobrain/ui";
import {
  FaBolt,
  FaBook,
  FaCode,
  FaCog,
  FaCompass,
  FaDesktop,
  FaExternalLinkAlt,
  FaFileAlt,
  FaGitAlt,
  FaKeyboard,
  FaMagic,
  FaPalette,
  FaPuzzlePiece,
  FaRocket,
  FaSearch,
  FaTools,
  FaWindows,
  FaLinux,
  FaBug,
  FaInfoCircle,
  FaBoxOpen,
  FaClipboardList,
  FaPlug,
  FaLightbulb,
} from "react-icons/fa";
import type { IconType } from "react-icons";
import { navigateTo } from "../../utils/navigation";

type CodeLanguage = "tsx" | "typescript" | "jsx" | "javascript" | "css" | "html" | "json" | "bash" | "shell" | "markdown" | "rust" | "go" | "java" | "csharp" | "python";

const LUA = "lua" as unknown as CodeLanguage;
const VIM = "vim" as unknown as CodeLanguage;
const POWERSHELL = "powershell" as unknown as CodeLanguage;

function Code({ children }: { children: ReactNode }) {
  return (
    <code className="rounded-md border border-line bg-inset px-1.5 py-0.5 font-mono text-[12px] text-fg-soft">
      {children}
    </code>
  );
}

function K({ k }: { k: string }) {
  return <Kbd keys={k} size="xs" />;
}

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-28 space-y-4">
      <h2 className="text-2xl font-semibold tracking-tight text-fg">{title}</h2>
      <div className="space-y-4 text-sm leading-7 text-fg-muted">{children}</div>
    </section>
  );
}

function FeatureCard({
  title,
  description,
  icon: Icon,
}: {
  title: string;
  description: string;
  icon: IconType;
}) {
  return (
    <Card
      title={title}
      description={description}
      icon={<Icon />}
      variant="outlined"
      size="sm"
      buttonLabel=""
      showArrow={false}
    />
  );
}

function PageIntro({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <Card
      title={title}
      description={description}
      variant="glass"
      icon={<FaBolt />}
      buttonLabel=""
      showArrow={false}
    />
  );
}

const pluginCatalog = [
  { plugin: "lazy.nvim", repo: "folke/lazy.nvim", category: "Core", role: "Plugin manager bootstrapped by init" },
  { plugin: "nvim-lspconfig", repo: "neovim/nvim-lspconfig", category: "LSP", role: "LSP client configurations" },
  { plugin: "mason.nvim", repo: "mason-org/mason.nvim", category: "LSP", role: "Installs LSP, DAP, and lint tools" },
  { plugin: "mason-lspconfig.nvim", repo: "mason-org/mason-lspconfig.nvim", category: "LSP", role: "Bridges Mason with lspconfig" },
  { plugin: "lspsaga.nvim", repo: "nvimdev/lspsaga.nvim", category: "LSP", role: "Hover, peek definition, finder, code actions" },
  { plugin: "lspkind.nvim", repo: "onsails/lspkind.nvim", category: "LSP", role: "Completion kind icons" },
  { plugin: "tiny-inline-diagnostic.nvim", repo: "rachartier/tiny-inline-diagnostic.nvim", category: "LSP", role: "Inline diagnostic messages" },
  { plugin: "nvim-cmp", repo: "hrsh7th/nvim-cmp", category: "Completion", role: "Completion engine" },
  { plugin: "cmp-nvim-lsp", repo: "hrsh7th/cmp-nvim-lsp", category: "Completion", role: "LSP completion source" },
  { plugin: "cmp-buffer", repo: "hrsh7th/cmp-buffer", category: "Completion", role: "Buffer completion source" },
  { plugin: "cmp-path", repo: "hrsh7th/cmp-path", category: "Completion", role: "Filesystem path completion source" },
  { plugin: "cmp-cmdline", repo: "hrsh7th/cmp-cmdline", category: "Completion", role: "Command-line completion source" },
  { plugin: "cmp_luasnip", repo: "saadparwaiz1/cmp_luasnip", category: "Completion", role: "LuaSnip completion source" },
  { plugin: "LuaSnip", repo: "L3MON4D3/LuaSnip", category: "Snippets", role: "Snippet engine" },
  { plugin: "friendly-snippets", repo: "rafamadriz/friendly-snippets", category: "Snippets", role: "Community snippet collection" },
  { plugin: "vim-vsnip", repo: "hrsh7th/vim-vsnip", category: "Snippets", role: "VS Code style snippets" },
  { plugin: "telescope.nvim", repo: "nvim-telescope/telescope.nvim", category: "Navigation", role: "Fuzzy finder" },
  { plugin: "project.nvim", repo: "ahmedkhalf/project.nvim", category: "Navigation", role: "Project detection and switching" },
  { plugin: "nvim-tree.lua", repo: "nvim-tree/nvim-tree.lua", category: "Navigation", role: "File explorer tree" },
  { plugin: "toggleterm.nvim", repo: "akinsho/toggleterm.nvim", category: "Terminal", role: "Floating and horizontal terminals, LazyGit" },
  { plugin: "gitsigns.nvim", repo: "lewis6991/gitsigns.nvim", category: "Git", role: "Git signs, blame, hunk navigation" },
  { plugin: "auto-save.nvim", repo: "pocco81/auto-save.nvim", category: "Editing", role: "Automatic buffer saving" },
  { plugin: "auto-session", repo: "rmagatti/auto-session", category: "Editing", role: "Session save and restore" },
  { plugin: "nvim-autopairs", repo: "windwp/nvim-autopairs", category: "Editing", role: "Automatic bracket and quote pairs" },
  { plugin: "nvim-surround", repo: "kylechui/nvim-surround", category: "Editing", role: "Add, change, and delete surroundings" },
  { plugin: "nvim-ts-autotag", repo: "windwp/nvim-ts-autotag", category: "Editing", role: "Auto close and rename HTML tags" },
  { plugin: "nvim-colorizer.lua", repo: "catgoose/nvim-colorizer.lua", category: "Editing", role: "Inline color preview" },
  { plugin: "todo-comments.nvim", repo: "folke/todo-comments.nvim", category: "Editing", role: "Highlight and search TODO comments" },
  { plugin: "text-case.nvim", repo: "johmsalas/text-case.nvim", category: "Editing", role: "Convert text between cases" },
  { plugin: "trouble.nvim", repo: "folke/trouble.nvim", category: "Diagnostics", role: "Diagnostics, symbols, quickfix and loclist UI" },
  { plugin: "nvim-treesitter", repo: "nvim-treesitter/nvim-treesitter", category: "Syntax", role: "Treesitter highlighting and indentation" },
  { plugin: "render-markdown.nvim", repo: "MeanderingProgrammer/render-markdown.nvim", category: "Languages", role: "Rich markdown rendering" },
  { plugin: "mdx.nvim", repo: "davidmh/mdx.nvim", category: "Languages", role: "MDX filetype support" },
  { plugin: "vim-razor", repo: "jlcrochet/vim-razor", category: "Languages", role: "Razor and CSHTML syntax" },
  { plugin: "easy-dotnet.nvim", repo: "GustavEikaas/easy-dotnet.nvim", category: "Languages", role: ".NET tooling and NuGet support" },
  { plugin: "nvim-dap", repo: "mfussenegger/nvim-dap", category: "Debugging", role: "Debug Adapter Protocol client" },
  { plugin: "nvim-dap-ui", repo: "rcarriga/nvim-dap-ui", category: "Debugging", role: "Debugger UI panels" },
  { plugin: "nvim-nio", repo: "nvim-neotest/nvim-nio", category: "Debugging", role: "Async library used by nvim-dap-ui" },
  { plugin: "bufferline.nvim", repo: "akinsho/bufferline.nvim", category: "UI", role: "Buffer tabs" },
  { plugin: "lualine.nvim", repo: "nvim-lualine/lualine.nvim", category: "UI", role: "Statusline" },
  { plugin: "dashboard-nvim", repo: "nvimdev/dashboard-nvim", category: "UI", role: "Start screen dashboard" },
  { plugin: "noice.nvim", repo: "folke/noice.nvim", category: "UI", role: "Messages, cmdline, and popup UI" },
  { plugin: "nvim-notify", repo: "rcarriga/nvim-notify", category: "UI", role: "Notification manager" },
  { plugin: "transparent.nvim", repo: "xiyaowong/transparent.nvim", category: "UI", role: "Background transparency" },
  { plugin: "cliptree.nvim", repo: "NitroVim/cliptree.nvim", category: "UI", role: "Clipboard history tree" },
  { plugin: "plenary.nvim", repo: "nvim-lua/plenary.nvim", category: "Dependencies", role: "Lua utility library" },
  { plugin: "schemastore.nvim", repo: "b0o/schemastore.nvim", category: "Dependencies", role: "JSON/YAML schema support for LSP" },
  { plugin: "mini.nvim", repo: "nvim-mini/mini.nvim", category: "Dependencies", role: "Utility collection used by render-markdown" },
  { plugin: "nui.nvim", repo: "MunifTanjim/nui.nvim", category: "Dependencies", role: "UI component library" },
  { plugin: "snacks.nvim", repo: "folke/snacks.nvim", category: "Dependencies", role: "Collection of QoL utilities" },
  { plugin: "nvim-web-devicons", repo: "nvim-tree/nvim-web-devicons", category: "Dependencies", role: "File and plugin icons" },
  { plugin: "onedark.nvim", repo: "navarasu/onedark.nvim", category: "Theme", role: "OneDark theme (default)" },
  { plugin: "tokyonight.nvim", repo: "folke/tokyonight.nvim", category: "Theme", role: "TokyoNight theme" },
  { plugin: "catppuccin", repo: "catppuccin/nvim", category: "Theme", role: "Catppuccin theme" },
  { plugin: "gruvbox.nvim", repo: "ellisonleao/gruvbox.nvim", category: "Theme", role: "Gruvbox theme" },
  { plugin: "dracula.nvim", repo: "Mofiqul/dracula.nvim", category: "Theme", role: "Dracula theme" },
  { plugin: "nord.nvim", repo: "shaunsingh/nord.nvim", category: "Theme", role: "Nord theme" },
  { plugin: "everforest", repo: "sainnhe/everforest", category: "Theme", role: "Everforest theme" },
  { plugin: "monokai.nvim", repo: "tanvirtin/monokai.nvim", category: "Theme", role: "Monokai theme" },
  { plugin: "rose-pine", repo: "rose-pine/neovim", category: "Theme", role: "Rose Pine theme" },
];

export function DocsContent({ slug }: { slug: string }) {
  switch (slug) {
    case "introduction":
      return <IntroductionContent />;
    case "installation":
      return <InstallationContent />;
    case "configuration":
      return <ConfigurationContent />;
    case "first-steps":
      return <FirstStepsContent />;
    case "plugin-manager":
      return <PluginManagerContent />;
    case "popular-plugins":
      return <PopularPluginsContent />;
    case "custom-plugins":
      return <CustomPluginsContent />;
    case "keybindings":
      return <KeybindingsContent />;
    case "themes":
      return <ThemesContent />;
    case "performance":
      return <PerformanceContent />;
    case "troubleshooting":
      return <TroubleshootingContent />;
    default:
      return <IntroductionContent />;
  }
}

function IntroductionContent() {
  return (
    <div className="space-y-12">
      <PageIntro
        title="NitroVim v2.0.0 - Just install. Start coding. Done."
        description="A modern, blazing-fast Neovim distribution designed for an exceptional development experience. Fast startup with lazy-loaded plugins, modern UI with 24 theme variants and transparency, built-in LSP, fuzzy finder, git integration, and smart defaults."
      />

      <Section id="what-is-nitrovim" title="What is NitroVim?">
        <p>
          There are many excellent Neovim distributions available, but most require extensive
          configuration to get a smooth, modern development experience. That setup can be
          time-consuming and frustrating, especially for newcomers.
        </p>
        <p>
          <strong className="font-medium text-fg">NitroVim</strong> comes pre-configured with fast
          startup using lazy-loaded plugins, a modern UI with 24 theme variants and transparency support,
          built-in LSP, fuzzy finding, git integration, and smart defaults for keybindings and code
          navigation.
        </p>
        <Alert variant="info" title="Ready-to-use Neovim setup" icon={FaInfoCircle}>
          With NitroVim you get a blazing-fast Neovim configuration without spending hours wiring
          plugins and settings. Just install, and start coding.
        </Alert>
      </Section>

      <Section id="key-features" title="Key Features">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <FeatureCard
            icon={FaCode}
            title="LSP Integration"
            description="Native language server support with Mason-managed servers, Lspsaga UI, and inline diagnostics."
          />
          <FeatureCard
            icon={FaMagic}
            title="Smart Completion"
            description="Context-aware suggestions powered by nvim-cmp with LSP, buffer, path, and snippet sources."
          />
          <FeatureCard
            icon={FaSearch}
            title="Fuzzy Finding"
            description="Quick file, buffer, help tag, and live grep search with telescope.nvim."
          />
          <FeatureCard
            icon={FaCompass}
            title="File Explorer"
            description="Tree-style project navigation with nvim-tree.lua, icons, and configurable placement."
          />
          <FeatureCard
            icon={FaPalette}
            title="24 Theme Variants"
            description="9 theme families with 24 variants, live preview switching, and transparency support."
          />
          <FeatureCard
            icon={FaBolt}
            title="Lazy Loading"
            description="Fast startup times with lazy.nvim loading most plugins only when needed."
          />
          <FeatureCard
            icon={FaGitAlt}
            title="Git Integration"
            description="Gitsigns hunks, inline blame, and a floating LazyGit terminal for git workflows."
          />
          <FeatureCard
            icon={FaPuzzlePiece}
            title="Plugin System"
            description="Modular, file-per-plugin layout under lua/nitro/plugins/ that is imported automatically."
          />
          <FeatureCard
            icon={FaDesktop}
            title="Transparent UI"
            description="Adjustable window and panel opacity for seamless desktop blending."
          />
        </div>
      </Section>

      <Section id="architecture-stack" title="Architecture & Stack">
        <p>
          NitroVim keeps configuration modular under <Code>lua/nitro/</Code>. Plugins are split by
          category, with one plugin specification per file and automatic imports from{" "}
          <Code>lua/nitro/plugins/init.lua</Code>.
        </p>
        <SimpleTable
          columns={[
            { key: "module", header: "Module" },
            { key: "location", header: "Location" },
            { key: "responsibility", header: "Key files & responsibilities" },
          ]}
          rows={[
            { module: "Core", location: <Code>lua/nitro/core/</Code>, responsibility: "options, keymaps, commands, autosave, diagnostics, completion, DAP, treesitter" },
            { module: "LSP & Tooling", location: <Code>lua/nitro/lsp/</Code>, responsibility: "lsp.lua, mason.lua, inline-codelens.lua" },
            { module: "Plugin registry", location: <Code>lua/nitro/plugins/</Code>, responsibility: "ui, themes, editor, lsp, completion, dap, snippets, treesitter, languages, dependencies" },
            { module: "UI & Themes", location: <Code>lua/nitro/ui/</Code>, responsibility: "colorschemes, dashboard, statusline, tabs, nvimtree, notify, transparent" },
            { module: "Snippets", location: <Code>lua/nitro/snippets/</Code>, responsibility: "LuaSnip setup and custom per-filetype snippets" },
            { module: "Learning module", location: <Code>lua/nitro/modules/</Code>, responsibility: "nitrolearn.lua interactive Vim command and keymap reference" },
          ]}
        />
      </Section>

      <Section id="comparison" title="NitroVim vs Vanilla Neovim">
        <SimpleTable
          columns={[
            { key: "area", header: "Area" },
            { key: "vanilla", header: "Vanilla Neovim" },
            { key: "nitrovim", header: "NitroVim" },
          ]}
          rows={[
            { area: "Setup", vanilla: "Manual plugin installation and wiring", nitrovim: "Clone the config and lazy.nvim bootstraps everything" },
            { area: "Language servers", vanilla: "Configure each server yourself", nitrovim: "Mason + nvim-lspconfig with automatic installation" },
            { area: "Completion", vanilla: "Not included by default", nitrovim: "nvim-cmp with LSP, snippet, buffer, path, and cmdline sources" },
            { area: "File navigation", vanilla: "Netrw file browser", nitrovim: "nvim-tree explorer + telescope fuzzy finder" },
            { area: "Appearance", vanilla: "Default colorscheme", nitrovim: "9 theme families / 24 variants + transparency controls" },
            { area: "Keybindings", vanilla: "Vim defaults only", nitrovim: "Leader-based workflows for LSP, files, terminals, and diagnostics" },
          ]}
        />
      </Section>

      <Section id="next-steps" title="Next Steps">
        <div className="grid gap-3 sm:grid-cols-3">
          <Card
            eyebrow="Install"
            title="Installation"
            description="Prerequisites, platform commands, Lazygit setup, and verification."
            href="/docs/installation"
            buttonLabel="Read guide"
          />
          <Card
            eyebrow="Learn"
            title="Keybindings"
            description="Full keymap reference for navigation, LSP, DAP, Git, and more."
            href="/docs/keybindings"
            buttonLabel="Open cheatsheet"
          />
          <Card
            eyebrow="Extend"
            title="Custom Plugins"
            description="Add plugins, override defaults, and write your own snippets."
            href="/docs/custom-plugins"
            buttonLabel="Customize"
          />
        </div>
      </Section>
    </div>
  );
}

function InstallationContent() {
  const lazygitRows = [
    { platform: "Windows (winget)", command: <Code>winget install jesseduffield.lazygit</Code> },
    { platform: "Windows (Chocolatey)", command: <Code>choco install lazygit</Code> },
    { platform: "Windows (Scoop)", command: <Code>scoop install lazygit</Code> },
    { platform: "macOS (Homebrew)", command: <Code>brew install lazygit</Code> },
    { platform: "Linux (snap)", command: <Code>snap install lazygit</Code> },
    { platform: "Linux (pacman)", command: <Code>pacman -S lazygit</Code> },
  ];

  return (
    <div className="space-y-12">
      <PageIntro
        title="Installation Guide"
        description="NitroVim needs Neovim 0.12 or newer. Install Lazygit for the optional floating git UI, clone the repository into your Neovim config directory, and verify with :checkhealth."
      />

      <Section id="prerequisites" title="Prerequisites">
        <SimpleTable
          columns={[
            { key: "requirement", header: "Requirement" },
            { key: "details", header: "Why it is needed" },
          ]}
          rows={[
            { requirement: "Neovim >= 0.12.0", details: "Required for NitroVim's Lua configuration, vim.lsp, and plugins" },
            { requirement: "Git", details: "Cloning NitroVim and installing lazy.nvim plugins" },
            { requirement: "ripgrep (rg)", details: "Live grep in Telescope (<leader>fg)" },
            { requirement: "fd", details: "Fast file finding in Telescope (<leader>ff)" },
            { requirement: "Node.js >= 18 with npm", details: "Required by several LSP servers installed through Mason" },
            { requirement: "C compiler + tree-sitter CLI", details: "Building Treesitter parsers" },
            { requirement: "curl, unzip, tar", details: "Plugin and tool installation scripts" },
            { requirement: "A Nerd Font", details: "Rendering file icons, diagnostics signs, and statusline glyphs" },
            { requirement: "Lazygit (optional)", details: "Used by the floating LazyGit terminal (<leader>lg)" },
          ]}
        />
        <Alert variant="warning" title="Formatting is manual" icon={FaLightbulb}>
          Press <K k="<leader>f" /> to format the current buffer with LSP. NitroVim does not format
          on save or when leaving insert mode. Auto-save only writes modified buffers; it never
          runs a formatter.
        </Alert>
      </Section>

      <Section id="manual-install" title="Manual Installation">
        <Tabs
          className="[&>[role=tabpanel]]:min-w-0"
          items={[
            {
              id: "unix",
              label: "Linux & macOS",
              icon: FaLinux,
              content: (
                <div className="space-y-3">
                  <p>Clone NitroVim into your Neovim config directory:</p>
                  <CodeSnippet
                    language="bash"
                    title="Clone NitroVim on Linux or macOS"
                    code={`git clone https://github.com/NitroVim/NitroVim ~/.config/nvim`}
                  />
                  <p className="text-xs text-fg-subtle">
                    If you already have a config, back it up first (see below). On the first launch,
                    lazy.nvim installs itself and boots the plugin suite automatically.
                  </p>
                </div>
              ),
            },
            {
              id: "windows",
              label: "Windows",
              icon: FaWindows,
              content: (
                <div className="space-y-3">
                  <p>Install Neovim with winget (or Chocolatey):</p>
                  <CodeSnippet
                    language={POWERSHELL}
                    title="Install Neovim on Windows"
                    code={`winget install Neovim.Neovim

# OR with Chocolatey
choco install neovim`}
                  />
                  <p>Then clone NitroVim into your local Neovim config directory:</p>
                  <CodeSnippet
                    language={POWERSHELL}
                    title="Clone NitroVim on Windows"
                    code={`git clone https://github.com/NitroVim/NitroVim "$env:LOCALAPPDATA\\nvim"`}
                  />
                </div>
              ),
            },
          ]}
        />
      </Section>

      <Section id="installing-lazygit" title="Installing Lazygit">
        <p>
          Lazygit is optional, but the <K k="<leader>lg" /> mapping launches it as a floating
          terminal. Pick the command for your platform or download a release from the{" "}
          <Button
            onClick={() => navigateTo("https://github.com/jesseduffield/lazygit/releases", true)}
            size="sm"
            variant="white"
            appearance="outlined"
          >
            Lazygit Releases <FaExternalLinkAlt className="h-3 w-3" />
          </Button>
        </p>
        <SimpleTable
          columns={[
            { key: "platform", header: "Platform / Package manager" },
            { key: "command", header: "Command" },
          ]}
          rows={lazygitRows}
        />
      </Section>

      <Section id="backup-config" title="Back Up an Existing Config">
        <p>
          Before cloning, move any existing Neovim configuration out of the way so it can be
          restored later if needed:
        </p>
        <CodeSnippet
          language="bash"
          title="Backup existing Neovim config"
          code={`mv ~/.config/nvim ~/.config/nvim.bak`}
        />
        <p className="text-xs text-fg-subtle">
          On Windows, move <Code>%LOCALAPPDATA%\nvim</Code> to a backup folder before cloning.
        </p>
      </Section>

      <Section id="verification" title="Verify the Installation">
        <p>Start Neovim and run these commands to confirm everything is healthy:</p>
        <KeyValueList
          items={[
            { key: "Health check", value: <span><Code>:checkhealth</Code> - inspect Neovim and plugin health</span> },
            { key: "Plugins", value: <span><Code>:Lazy</Code> - confirm plugins installed and loaded</span> },
            { key: "LSP servers", value: <span><Code>:Mason</Code> - manage installed LSP, DAP, and lint tools</span> },
            { key: "Learn keymaps", value: <span><Code>:NitroLearn</Code> - interactive Vim command and keymap reference</span> },
            { key: "Dashboard", value: <span><Code>:Dashboard</Code> - open the start screen</span> },
          ]}
        />
        <Alert variant="success" title="First launch note" icon={FaRocket}>
          The very first startup downloads plugins through lazy.nvim and may take a little longer.
          Subsequent startups use the lazy cache and are much faster.
        </Alert>
      </Section>
    </div>
  );
}

function ConfigurationContent() {
  return (
    <div className="space-y-12">
      <PageIntro
        title="Configuration Guide"
        description="NitroVim is organized into small Lua modules under lua/nitro/. Change editor options, keymaps, commands, themes, auto-save, and LSP behavior without touching a single monolithic config."
      />

      <Section id="directory-structure" title="Directory Structure">
        <CodeSnippet
          language="markdown"
          title="lua/nitro layout"
          showLineNumbers={false}
          code={`~/.config/nvim/
├── init.lua
├── theme.json                  # created by :ThemeSwitch
└── lua/nitro/
    ├── core/                   # options, keymaps, commands, autosave, cmp, dap, diagnostics
    ├── lsp/                    # lsp.lua, mason.lua, inline-codelens.lua
    ├── modules/                # nitrolearn.lua
    ├── plugins/                # lazy.nvim specs, one plugin per file
    │   ├── ui/
    │   ├── themes/
    │   ├── editor/
    │   ├── lsp/
    │   ├── completion/
    │   ├── dap/
    │   ├── snippets/
    │   ├── treesitter/
    │   ├── languages/
    │   └── dependencies/
    ├── snippets/               # LuaSnip setup and custom snippets
    └── ui/                     # colorschemes, dashboard, statusline, tabs, nvimtree, transparent`}
        />
      </Section>

      <Section id="core-modules" title="Core Modules">
        <SimpleTable
          columns={[
            { key: "module", header: "Module" },
            { key: "file", header: "File" },
            { key: "responsibility", header: "Responsibility" },
          ]}
          rows={[
            { module: "Options", file: <Code>lua/nitro/core/options.lua</Code>, responsibility: "Core Neovim editor settings and autocmds" },
            { module: "Keymaps", file: <Code>lua/nitro/core/keymaps.lua</Code>, responsibility: "Global leader-based shortcuts" },
            { module: "Commands", file: <Code>lua/nitro/core/commands.lua</Code>, responsibility: ":MkDir, :CloseAllBuffers, :VTerm" },
            { module: "Auto-save", file: <Code>lua/nitro/core/autosave.lua</Code>, responsibility: "Debounced silent writes (500 ms timer)" },
            { module: "Diagnostics", file: <Code>lua/nitro/core/diagnostics.lua</Code>, responsibility: "Virtual text, signs, underline, float config" },
            { module: "Completion", file: <Code>lua/nitro/core/cmp.lua</Code>, responsibility: "nvim-cmp sources, keymaps, formatting, icons" },
            { module: "Treesitter", file: <Code>lua/nitro/core/treesitter.lua</Code>, responsibility: "Treesitter highlight, indent, ensure_installed" },
            { module: "DAP", file: <Code>lua/nitro/core/dap.lua</Code>, responsibility: "Debugger keymaps and dap-ui setup" },
            { module: "LSP", file: <Code>lua/nitro/lsp/lsp.lua</Code>, responsibility: "LspAttach keymaps, capabilities, vim.lsp.enable" },
            { module: "Mason", file: <Code>lua/nitro/lsp/mason.lua</Code>, responsibility: "Mason tools and automatic server installation" },
          ]}
        />
      </Section>

      <Section id="options-settings" title="Editor Options">
        <p>
          Edit <Code>lua/nitro/core/options.lua</Code> to change core defaults. A few important
          values from the current configuration:
        </p>
        <KeyValueList
          items={[
            { key: "Leader key", value: <span><Code>vim.g.mapleader = " "</Code> (Space)</span> },
            { key: "Indentation", value: <span><Code>tabstop = 2</Code>, <Code>shiftwidth = 2</Code>, <Code>expandtab = true</Code></span> },
            { key: "Line numbers", value: <span><Code>number = true</Code>, <Code>relativenumber = false</Code></span> },
            { key: "Clipboard", value: <Code>unnamedplus</Code> },
            { key: "Search", value: <span><Code>ignorecase</Code>, <Code>smartcase</Code>, <Code>incsearch</Code>, <Code>hlsearch</Code></span> },
            { key: "Timing", value: <span><Code>updatetime = 300</Code>, <Code>timeoutlen = 500</Code></span> },
            { key: "Layout", value: <span><Code>showtabline = 2</Code>, <Code>laststatus = 3</Code>, <Code>cursorline = true</Code>, <Code>wrap = false</Code></span> },
          ]}
        />
        <CodeSnippet
          language={LUA}
          title="lua/nitro/core/options.lua"
          code={`vim.g.mapleader = " "
vim.opt.number = true
vim.opt.relativenumber = false
vim.opt.tabstop = 2
vim.opt.shiftwidth = 2
vim.opt.expandtab = true
vim.opt.clipboard = "unnamedplus"
vim.opt.ignorecase = true
vim.opt.smartcase = true`}
        />
        <Tabs
          className="[&>[role=tabpanel]]:min-w-0"
          items={[
            {
              id: "relative",
              label: "Relative numbers",
              icon: FaCog,
              content: (
                <div className="space-y-3">
                  <p>Switch from absolute to relative line numbers:</p>
                  <CodeSnippet
                    language={LUA}
                    title="lua/nitro/core/options.lua"
                    code={`vim.opt.relativenumber = true`}
                  />
                </div>
              ),
            },
            {
              id: "keymap",
              label: "Custom keymap",
              icon: FaKeyboard,
              content: (
                <div className="space-y-3">
                  <p>Add a mapping with a description in <Code>lua/nitro/core/keymaps.lua</Code>:</p>
                  <CodeSnippet
                    language={LUA}
                    title="lua/nitro/core/keymaps.lua"
                    code={`local map = vim.keymap.set

map("n", "<leader>w", ":w<CR>", {
  noremap = true,
  silent = true,
  desc = "Save File",
})`}
                  />
                </div>
              ),
            },
          ]}
        />
      </Section>

      <Section id="custom-commands" title="Custom Commands">
        <p>
          NitroVim registers user commands in <Code>lua/nitro/core/commands.lua</Code> and module
          files, and exposes commands from its plugins:
        </p>
        <SimpleTable
          columns={[
            { key: "command", header: "Command" },
            { key: "description", header: "Description" },
          ]}
          rows={[
            { command: <Code>:NitroLearn</Code>, description: "Opens the learning dashboard for Vim commands and NitroVim keymaps" },
            { command: <Code>:FileExplorer {"{left|right|center}"}</Code>, description: "Opens nvim-tree at the requested position" },
            { command: <Code>:ThemeSwitch</Code>, description: "Telescope picker with live preview for all 24 theme variants" },
            { command: <Code>:MkDir &lt;path&gt;</Code>, description: "Recursively creates the directory at the given path" },
            { command: <Code>:CloseAllBuffers</Code>, description: "Closes every loaded buffer except the current one" },
            { command: <Code>:VTerm &lt;n&gt;</Code>, description: "Opens up to 4 horizontal terminals (size 15)" },
            { command: <Code>:Dashboard</Code>, description: "Opens the start screen dashboard" },
            { command: <Code>:TransparentToggle</Code>, description: "Toggles the transparency effect" },
            { command: <Code>:TransparentEnable</Code>, description: "Enables transparency and persists the setting" },
            { command: <Code>:TransparentDisable</Code>, description: "Disables transparency and persists the setting" },
            { command: <Code>:Lazy</Code>, description: "Opens the lazy.nvim plugin manager dashboard" },
            { command: <Code>:Mason</Code>, description: "Opens Mason to manage LSP, DAP, and lint tools" },
            { command: <Code>:Telescope</Code>, description: "Entry point for fuzzy finding operations" },
            { command: <Code>:Trouble</Code>, description: "Toggles diagnostics, symbols, and quickfix/loclist panels" },
            { command: <Code>:TSUpdate</Code>, description: "Updates installed Treesitter parsers" },
            { command: <Code>:Gitsigns &lt;cmd&gt;</Code>, description: "Gitsigns operations such as blame and refresh" },
          ]}
        />
      </Section>

      <Section id="appearance-theme" title="Appearance & Theme Persistence">
        <p>
          Theme definitions and the interactive switcher live in{" "}
          <Code>lua/nitro/ui/colorschemes.lua</Code>. Your selected theme is saved to{" "}
          <Code>theme.json</Code> when you confirm a choice in <Code>:ThemeSwitch</Code>. If no saved
          theme exists, NitroVim falls back to <Code>onedark</Code> with the <Code>darker</Code>{" "}
          variant.
        </p>
        <p>
          Transparency group lists live in <Code>lua/nitro/ui/transparent.lua</Code> and can be
          toggled with <Code>:TransparentToggle</Code>. See the{" "}
          <Button onClick={() => navigateTo("/docs/themes")} size="sm" variant="white" appearance="outlined">
            Themes guide
          </Button>{" "}
          for the full theme list and transparency details.
        </p>
      </Section>

      <Section id="auto-save-config" title="Auto-Save & Formatting">
        <p>
          NitroVim uses two complementary auto-save mechanisms. <Code>lua/nitro/core/autosave.lua</Code>{" "}
          schedules a debounced silent write 500 ms after <Code>InsertLeave</Code>, <Code>TextChanged</Code>,
          or <Code>FocusLost</Code> when the buffer is modified, has a filetype, and is a normal buffer.
          The <Code>auto-save.nvim</Code> plugin also saves on <Code>InsertLeave</Code> and{" "}
          <Code>TextChanged</Code> with its own 135 ms debounce and optional status message.
        </p>
        <CodeSnippet
          language={LUA}
          title="lua/nitro/plugins/editor/auto-save.lua"
          code={`require("auto-save").setup({
  enabled = true,
  trigger_events = { "InsertLeave", "TextChanged" },
  conditions = {
    exists = true,
    modifiable = true,
  },
  write_all_buffers = false,
  debounce_delay = 135,
})`}
        />
        <Alert variant="warning" title="Saving never formats" icon={FaLightbulb}>
          Formatting is a separate, manual action. Press <K k="<leader>f" /> to call{" "}
          <Code>vim.lsp.buf.format()</Code> on the current buffer. There is no format-on-save or
          format-on-leave autocmd.
        </Alert>
      </Section>
    </div>
  );
}

function FirstStepsContent() {
  return (
    <div className="space-y-12">
      <PageIntro
        title="First Steps"
        description="After installing, let lazy.nvim bootstrap your plugins, explore the dashboard and NitroLearn, verify health, and install the language servers and Treesitter parsers you need."
      />

      <Section id="first-launch" title="First Launch">
        <p>
          <Code>init.lua</Code> loads core modules, plugins, UI modules, and NitroLearn. The first
          time Neovim starts, <Code>lua/nitro/plugins/init.lua</Code> clones lazy.nvim into{" "}
          <Code>stdpath("data") .. "/lazy/lazy.nvim"</Code> if missing and then imports each plugin
          category:
        </p>
        <CodeSnippet
          language={LUA}
          title="lua/nitro/plugins/init.lua (category imports)"
          code={`require("lazy").setup({
  { import = "nitro.plugins.ui" },
  { import = "nitro.plugins.themes" },
  { import = "nitro.plugins.editor" },
  { import = "nitro.plugins.lsp" },
  { import = "nitro.plugins.completion" },
  { import = "nitro.plugins.dap" },
  { import = "nitro.plugins.snippets" },
  { import = "nitro.plugins.treesitter" },
  { import = "nitro.plugins.languages" },
  { import = "nitro.plugins.dependencies" },
})`}
        />
        <p>
          Wait for the initial plugin download to finish, then restart Neovim if any plugin asks
          for it.
        </p>
      </Section>

      <Section id="dashboard-nitrolearn" title="Dashboard & NitroLearn">
        <KeyValueList
          items={[
            { key: ":Dashboard", value: "Opens the dashboard start screen (Doom theme with the NitroVim header and quick actions)." },
            { key: ":NitroLearn", value: "Opens a Telescope picker with Vim commands and motions; press Enter to echo the selected entry into the message area." },
            { key: "Dashboard keys", value: <span><K k="n" /> New File, <K k="r" /> Recent Files, <K k="f" /> Find File, <K k="p" /> Projects, <K k="l" /> Restore Session, <K k="b" /> File Browser, <K k="s" /> Settings, <K k="h" /> Health Check, <K k="t" /> Transparency, <K k="x" /> Scratchpad, <K k="u" /> Update Plugins, <K k="U" /> Update NitroVim, <K k="q" /> Quit</span> },
          ]}
        />
        <Alert variant="info" title="Learn while you edit" icon={FaBook}>
          NitroLearn is a fast reference for core Vim commands, motions, and keymaps without
          leaving Neovim. Run <Code>:NitroLearn</Code> at any time.
        </Alert>
      </Section>

      <Section id="running-checkhealth" title="Health Check">
        <p>Run Neovim health checks to inspect providers, LSP, and plugin status:</p>
        <CodeSnippet
          language={VIM}
          title="Health check"
          code={`:checkhealth`}
        />
      </Section>

      <Section id="managing-lsps" title="Managing LSPs with Mason">
        <p>
          Mason manages LSP servers, DAP adapters, and linters. <Code>lua/nitro/lsp/mason.lua</Code>{" "}
          enables automatic installation and installs a default set of servers, including{" "}
          <Code>lua_ls</Code>, <Code>ts_ls</Code>, <Code>eslint</Code>, <Code>html</Code>,{" "}
          <Code>cssls</Code>, <Code>tailwindcss</Code>, <Code>emmet_language_server</Code>,{" "}
          <Code>jsonls</Code>, <Code>pyright</Code>, <Code>rust_analyzer</Code>,{" "}
          <Code>clangd</Code>, and <Code>fsautocomplete</Code>.
        </p>
        <CodeSnippet
          language={LUA}
          title="lua/nitro/lsp/lsp.lua"
          code={`vim.lsp.enable({
  "lua_ls",
  "ts_ls",
  "eslint",
  "html",
  "cssls",
  "tailwindcss",
  "emmet_language_server",
  "jsonls",
  "pyright",
  "rust_analyzer",
  "clangd",
})`}
        />
        <p>
          Open <Code>:Mason</Code> to install or remove servers. To enable a new server, add its
          name to both <Code>ensure_installed</Code> in <Code>lua/nitro/lsp/mason.lua</Code> and{" "}
          <Code>vim.lsp.enable</Code> in <Code>lua/nitro/lsp/lsp.lua</Code>.
        </p>
      </Section>

      <Section id="treesitter-parsers" title="Treesitter Parsers">
        <p>
          <Code>lua/nitro/core/treesitter.lua</Code> installs a default parser set on first setup
          and enables Treesitter highlighting and indentation. The configured parsers are{" "}
          <Code>c</Code>, <Code>cpp</Code>, <Code>javascript</Code>, <Code>typescript</Code>,{" "}
          <Code>tsx</Code>, <Code>html</Code>, <Code>xml</Code>, <Code>css</Code>,{" "}
          <Code>json</Code>, <Code>c_sharp</Code>, <Code>vue</Code>, <Code>astro</Code>,{" "}
          <Code>markdown</Code>, <Code>markdown_inline</Code>, <Code>python</Code>, and{" "}
          <Code>fsharp</Code>.
        </p>
        <CodeSnippet
          language={VIM}
          title="Update or install Treesitter parsers"
          code={`:TSUpdate
:TSInstall <parser>`}
        />
      </Section>

      <Section id="projects-sessions" title="Projects, Sessions & Auto-Save">
        <SimpleTable
          columns={[
            { key: "feature", header: "Feature" },
            { key: "plugin", header: "Plugin / file" },
            { key: "behavior", header: "Behavior" },
          ]}
          rows={[
            { feature: "File explorer", plugin: "nvim-tree.lua", behavior: "Toggle with <leader>e; refresh with <leader>r; :FileExplorer left|right|center" },
            { feature: "Fuzzy finder", plugin: "telescope.nvim", behavior: "Find files <leader>ff, live grep <leader>fg, buffers <leader>fb, help tags <leader>fh" },
            { feature: "Projects", plugin: "project.nvim", behavior: "Manual project switching via Telescope projects; detects .git, package.json, Makefile, pyproject.toml, and more" },
            { feature: "Sessions", plugin: "auto-session", behavior: "Saves sessions on exit; restore with :SessionRestore or dashboard 'Restore Session'; :SessionDelete removes saved sessions" },
            { feature: "Auto-save", plugin: "auto-save.nvim + core/autosave.lua", behavior: "Writes modified buffers after InsertLeave/TextChanged; debounce is 135 ms in the plugin and 500 ms in core" },
          ]}
        />
        <p>
          Auto-session does not restore sessions automatically (<Code>auto_restore_enabled = false</Code>)
          and suppresses the home directory. Use <Code>:SessionSave</Code>,{" "}
          <Code>:SessionRestore</Code>, and <Code>:SessionDelete</Code> to manage sessions.
        </p>
      </Section>
    </div>
  );
}

function PluginManagerContent() {
  return (
    <div className="space-y-12">
      <PageIntro
        title="Plugin Manager (Lazy.nvim)"
        description="NitroVim is powered by lazy.nvim, which bootstraps itself, imports each plugin category, and keeps startup fast by loading most plugins on demand."
      />

      <Section id="about-lazy" title="Why Lazy.nvim?">
        <p>
          <Code>lua/nitro/plugins/init.lua</Code> checks for lazy.nvim at{" "}
          <Code>stdpath("data") .. "/lazy/lazy.nvim"</Code> and clones it from GitHub when absent.
          It then imports every category under <Code>lua/nitro/plugins/</Code> with{" "}
          <Code>require("lazy").setup</Code>. Plugins are split into one file per plugin, making it
          easy to add, remove, or override a plugin.
        </p>
        <p>
          Lazy loading is why NitroVim starts in around 60 ms and reports roughly 80% of plugins
          loaded lazily.
        </p>
      </Section>

      <Section id="essential-commands" title="Essential Commands">
        <SimpleTable
          columns={[
            { key: "command", header: "Command" },
            { key: "description", header: "Description" },
          ]}
          rows={[
            { command: <Code>:Lazy</Code>, description: "Open the lazy.nvim plugin dashboard" },
            { command: <Code>:Lazy sync</Code>, description: "Install, update, and clean plugins" },
            { command: <Code>:Lazy install</Code>, description: "Install missing plugins" },
            { command: <Code>:Lazy update</Code>, description: "Update installed plugins" },
            { command: <Code>:Lazy clean</Code>, description: "Remove unused plugins" },
            { command: <Code>:Lazy profile</Code>, description: "Show plugin startup profiling information" },
            { command: <Code>:Lazy health</Code>, description: "Run lazy.nvim health checks" },
            { command: <Code>:Lazy restore</Code>, description: "Restore plugins to the versions in lazy-lock.json" },
          ]}
        />
      </Section>

      <Section id="lazy-loading-triggers" title="Lazy Loading Triggers">
        <SimpleTable
          columns={[
            { key: "trigger", header: "Field" },
            { key: "description", header: "When the plugin loads" },
          ]}
          rows={[
            { trigger: <Code>event</Code>, description: "On an editor event such as BufReadPre, BufNewFile, InsertEnter, or VeryLazy" },
            { trigger: <Code>cmd</Code>, description: "When a user command is invoked, e.g. Telescope or ToggleTerm" },
            { trigger: <Code>keys</Code>, description: "When a mapped key is pressed, e.g. <leader>lg or <F5>" },
            { trigger: <Code>ft</Code>, description: "When a filetype is opened, e.g. cs/fs/vb or markdown" },
            { trigger: <Code>lazy = true</Code>, description: "Loads only when another plugin requires it" },
          ]}
        />
        <CodeSnippet
          language={LUA}
          title="lua/nitro/plugins/editor/telescope.lua (abridged)"
          code={`return {
  "nvim-telescope/telescope.nvim",
  cmd = "Telescope",
  keys = {
    { "<leader>ff", "<cmd>Telescope find_files<CR>", desc = "Telescope find files" },
    { "<leader>fg", "<cmd>Telescope live_grep<CR>", desc = "Telescope live grep" },
    { "<leader>fb", "<cmd>Telescope buffers<CR>", desc = "Telescope buffers" },
    { "<leader>fh", "<cmd>Telescope help_tags<CR>", desc = "Telescope help tags" },
  },
  dependencies = {
    "nvim-lua/plenary.nvim",
    "ahmedkhalf/project.nvim",
  },
  config = function()
    require("nitro.core.telescope")
  end,
}`}
        />
      </Section>

      <Section id="lockfile-management" title="Lockfile Management">
        <p>
          lazy.nvim records exact plugin revisions in <Code>lazy-lock.json</Code> at the config
          root. Keep this file in version control so everyone gets reproducible plugin versions.
        </p>
        <KeyValueList
          items={[
            { key: "Update plugins", value: <Code>:Lazy update</Code> },
            { key: "Restore lockfile", value: <Code>:Lazy restore</Code> },
            { key: "Remove a plugin", value: "Delete its file under lua/nitro/plugins/ and remove obsolete entries from lazy-lock.json when no longer needed." },
          ]}
        />
      </Section>

      <Section id="profiling-plugins" title="Profiling Startup">
        <p>
          Open <Code>:Lazy profile</Code> to see which plugins contribute to startup time and
          whether they loaded eagerly or lazily. The dashboard footer also displays the current
          startup time and loaded plugin count after a restart.
        </p>
        <CodeSnippet
          language={VIM}
          title="Inspect startup performance"
          code={`:Lazy profile
:Lazy health`}
        />
      </Section>
    </div>
  );
}

function PopularPluginsContent() {
  const allRows = pluginCatalog.map((item) => ({
    plugin: item.plugin,
    repo: <Code>{item.repo}</Code>,
    category: <Badge variant="neutral" size="sm">{item.category}</Badge>,
    role: item.role,
  }));

  return (
    <div className="space-y-12">
      <PageIntro
        title="Popular Pre-Installed Plugins"
        description="NitroVim ships with a focused set of plugins managed by lazy.nvim. Each plugin lives in its own file under lua/nitro/plugins/, grouped by purpose."
      />

      <Section id="lsp-intelligence" title="LSP & Diagnostics">
        <div className="grid gap-3 sm:grid-cols-2">
          <FeatureCard icon={FaCode} title="nvim-lspconfig + Mason" description="Mason installs servers automatically and nvim-lspconfig configures them. vim.lsp.enable activates the default server list." />
          <FeatureCard icon={FaInfoCircle} title="Lspsaga" description="Hover docs (K), peek definition (gd), finder (gr), and code actions (F / <leader>ca)." />
          <FeatureCard icon={FaBug} title="Tiny Inline Diagnostic" description="Compact inline diagnostic messages paired with configured virtual text, signs, underlines, and float borders." />
          <FeatureCard icon={FaLightbulb} title="lspkind.nvim" description="Adds kind icons to completion items and works with nvim-cmp's formatting." />
        </div>
        <Alert variant="warning" title="Formatting is manual" icon={FaLightbulb}>
          Press <K k="<leader>f" /> to format with the attached LSP. NitroVim does not run formatters
          automatically on save.
        </Alert>
        <p className="text-xs text-fg-subtle">
          Note: <Code>tiny-inline-diagnostic.nvim</Code> displays diagnostics inline and disables
          Neovim&apos;s default virtual text once an LSP attaches. Signs, underline, and floating
          diagnostic settings come from <Code>lua/nitro/core/diagnostics.lua</Code>.
        </p>
      </Section>

      <Section id="completion-snippets" title="Completion & Snippets">
        <div className="grid gap-3 sm:grid-cols-2">
          <FeatureCard icon={FaMagic} title="nvim-cmp" description="Completion menu with LSP (priority 900), LuaSnip (800), buffer (700), and path (600) sources plus ghost text." />
          <FeatureCard icon={FaCode} title="LuaSnip + friendly-snippets" description="Snippet engine with custom NitroVim snippets for React, Python, C#, HTML, CSS, JavaScript, and Django templates." />
          <FeatureCard icon={FaKeyboard} title="Completion keys" description="Tab / Shift-Tab cycle or jump snippets, Ctrl+Space completes, Ctrl+E aborts, Enter confirms." />
          <FeatureCard icon={FaPlug} title="vim-vsnip" description="VS Code style snippet support available alongside LuaSnip." />
        </div>
      </Section>

      <Section id="navigation-editing" title="Navigation & Editing">
        <SimpleTable
          columns={[
            { key: "plugin", header: "Plugin" },
            { key: "role", header: "Role in NitroVim" },
          ]}
          rows={[
            { plugin: "telescope.nvim", role: "Find files, live grep, buffers, help tags, and project switching" },
            { plugin: "nvim-tree.lua", role: "File explorer with custom positioning via :FileExplorer" },
            { plugin: "project.nvim", role: "Detects project roots via .git, package.json, pyproject.toml, Makefile, and other patterns" },
            { plugin: "toggleterm.nvim", role: "Floating terminal, horizontal terminals, and floating LazyGit" },
            { plugin: "gitsigns.nvim", role: "Git signs, inline blame, hunk navigation ([h / ]h), and actions" },
            { plugin: "trouble.nvim", role: "Diagnostics, symbols, LSP references, location list, and quickfix toggles" },
            { plugin: "auto-save.nvim", role: "Saves buffers on InsertLeave and TextChanged with a 135 ms debounce" },
            { plugin: "auto-session", role: "Manual session save/restore with commands and dashboard action" },
            { plugin: "nvim-autopairs, nvim-surround, ts-autotag", role: "Editing helpers for pairs, surroundings, and HTML tags" },
            { plugin: "text-case.nvim, todo-comments.nvim, colorizer", role: "Case conversion, TODO highlighting, and color previews" },
          ]}
        />
      </Section>

      <Section id="ui-visuals" title="UI & Appearance">
        <div className="grid gap-3 sm:grid-cols-2">
          <FeatureCard icon={FaDesktop} title="Dashboard + lualine + bufferline" description="Start screen, statusline, and buffer tabs, each configured in lua/nitro/ui/." />
          <FeatureCard icon={FaClipboardList} title="Noice + Notify" description="Enhanced message/cmdline UI with nvim-notify notifications." />
          <FeatureCard icon={FaPalette} title="Transparent.nvim" description="Configurable transparent groups for editor, floating windows, Telescope, NvimTree, ToggleTerm, and lualine." />
          <FeatureCard icon={FaBoxOpen} title="Cliptree.nvim" description="Clipboard history tree maintained by NitroVim." />
        </div>
      </Section>

      <Section id="debugging-languages" title="Debugging, Treesitter & Languages">
        <div className="grid gap-3 sm:grid-cols-2">
          <FeatureCard icon={FaBug} title="nvim-dap + nvim-dap-ui" description="Debugger with breakpoints, stepping, REPL, and an auto-opening UI panel. Keys start with F5 / F10 / F11 / F12 and <leader>d*." />
          <FeatureCard icon={FaCode} title="nvim-treesitter" description="Syntax highlighting and indentation with a default parser list for web, system, C#, F#, and Astro files." />
          <FeatureCard icon={FaFileAlt} title="render-markdown + mdx" description="Rich markdown rendering and MDX filetype support." />
          <FeatureCard icon={FaTools} title="easy-dotnet + vim-razor" description=".NET tooling/NuGet support for C#, F#, and VB, plus Razor/CSHTML syntax." />
        </div>
      </Section>

      <Section id="full-plugin-list" title="Complete Plugin Catalog">
        <p>
          All plugin specs in this release ({pluginCatalog.length} entries across UI, themes,
          editor, LSP, completion, DAP, snippets, treesitter, languages, and dependencies):
        </p>
        <SimpleTable
          columns={[
            { key: "plugin", header: "Plugin" },
            { key: "repo", header: "Repository" },
            { key: "category", header: "Category" },
            { key: "role", header: "Role" },
          ]}
          rows={allRows}
        />
      </Section>
    </div>
  );
}

function CustomPluginsContent() {
  return (
    <div className="space-y-12">
      <PageIntro
        title="Custom Plugins & Extensions"
        description="Extend NitroVim by dropping a new lazy.nvim spec into the right category folder, overriding an existing plugin file, or adding LuaSnip snippets."
      />

      <Section id="adding-plugins" title="Adding Plugins">
        <p>
          Plugins are grouped by category under <Code>lua/nitro/plugins/</Code> with one plugin per
          file. Files are imported automatically by <Code>lua/nitro/plugins/init.lua</Code>, so no
          manual registration is needed.
        </p>
        <CodeSnippet
          language={LUA}
          title="lua/nitro/plugins/editor/which-key.lua"
          code={`return {
  "folke/which-key.nvim",
  event = "VeryLazy",
  opts = {},
}`}
        />
        <SimpleTable
          columns={[
            { key: "category", header: "Category folder" },
            { key: "purpose", header: "Put plugins here when they…" },
          ]}
          rows={[
            { category: <Code>ui/</Code>, purpose: "Change bufferline, lualine, dashboard, nvim-tree, noice, notify, or transparency" },
            { category: <Code>themes/</Code>, purpose: "Add colorscheme plugins" },
            { category: <Code>editor/</Code>, purpose: "Improve editing, navigation, git, sessions, or terminals" },
            { category: <Code>lsp/</Code>, purpose: "Extend language server UI, diagnostics, or Mason tooling" },
            { category: <Code>completion/</Code>, purpose: "Add nvim-cmp sources or completion integrations" },
            { category: <Code>dap/</Code>, purpose: "Add debugger adapters or DAP UI extensions" },
            { category: <Code>snippets/</Code>, purpose: "Add snippet engines or collections" },
            { category: <Code>treesitter/</Code>, purpose: "Extend Treesitter parsing or queries" },
            { category: <Code>languages/</Code>, purpose: "Add language-specific tooling and filetype support" },
            { category: <Code>dependencies/</Code>, purpose: "Add shared Lua dependencies" },
          ]}
        />
        <p>
          To remove a plugin, delete its file and remove its entry from <Code>lazy-lock.json</Code>{" "}
          if it is no longer needed.
        </p>
      </Section>

      <Section id="plugin-spec-format" title="Plugin Specification">
        <p>A lazy.nvim spec is a Lua table returned from the plugin file:</p>
        <CodeSnippet
          language={LUA}
          title="Common lazy.nvim spec fields"
          code={`return {
  "owner/repo",
  event = { "BufReadPre", "BufNewFile" },
  cmd = { "MyCommand" },
  keys = {
    { "<leader>mp", "<cmd>MyCommand<CR>", desc = "Run MyCommand" },
  },
  ft = { "markdown" },
  dependencies = { "nvim-lua/plenary.nvim" },
  opts = {},
  config = function()
    require("my-plugin").setup({})
  end,
}`}
        />
        <SimpleTable
          columns={[
            { key: "field", header: "Field" },
            { key: "purpose", header: "Purpose" },
          ]}
          rows={[
            { field: <Code>event / cmd / keys / ft</Code>, purpose: "Lazy-load triggers" },
            { field: <Code>dependencies</Code>, purpose: "Other plugins that must load first" },
            { field: <Code>opts</Code>, purpose: "Options passed to setup automatically" },
            { field: <Code>config</Code>, purpose: "Custom setup function" },
            { field: <Code>build</Code>, purpose: "Command run after install/update, e.g. :TSUpdate" },
            { field: <Code>lazy = true</Code>, purpose: "Load only on demand" },
          ]}
        />
      </Section>

      <Section id="overriding-defaults" title="Overriding Defaults">
        <p>
          Since each plugin has its own file, the simplest way to customize a default plugin is to
          edit its spec in place. For example, increase the toggleterm size in{" "}
          <Code>lua/nitro/plugins/editor/toggleterm.lua</Code>:
        </p>
        <CodeSnippet
          language={LUA}
          title="lua/nitro/plugins/editor/toggleterm.lua"
          code={`toggleterm.setup({
  size = 20,
  open_mapping = [[<c-\\>]],
  direction = "float",
  shade_terminals = false,
  start_in_insert = true,
})`}
        />
        <p>
          Core behavior is customized in <Code>lua/nitro/core/</Code> (options, keymaps, commands,
          auto-save, completion). Appearance lives in <Code>lua/nitro/ui/</Code>.
        </p>
      </Section>

      <Section id="custom-snippets" title="Custom Snippets">
        <p>
          <Code>lua/nitro/plugins/snippets/luasnip.lua</Code> loads{" "}
          <Code>nitro.snippets.snippets</Code> and <Code>nitro.snippets.custom.custom_snippets</Code>.
          Per-filetype templates live in <Code>lua/nitro/snippets/custom/servers/</Code> (C#, CSS,
          Django HTML, HTML, JavaScript, Python, React). Add your own snippet to{" "}
          <Code>custom_snippets.lua</Code>:
        </p>
        <CodeSnippet
          language={LUA}
          title="lua/nitro/snippets/custom/custom_snippets.lua"
          code={`local ls = require("luasnip")
local s = ls.snippet
local t = ls.text_node

ls.add_snippets("lua", {
  s("myprint", {
    t('print("hello")'),
  }),
})`}
        />
        <KeyValueList
          items={[
            { key: "Expand / jump", value: <K k="<C-k>" /> },
            { key: "Jump backward", value: <K k="<C-j>" /> },
            { key: "Cycle choices", value: <K k="<C-l>" /> },
          ]}
        />
      </Section>

      <Section id="language-servers" title="Language Servers">
        <p>NitroVim uses Mason and native <Code>vim.lsp</Code> configuration:</p>
        <SimpleTable
          columns={[
            { key: "step", header: "Step" },
            { key: "action", header: "What to do" },
          ]}
          rows={[
            { step: "1. Install", action: <span>Open <Code>:Mason</Code> and install the server, or add it to <Code>ensure_installed</Code> in <Code>lua/nitro/lsp/mason.lua</Code>.</span> },
            { step: "2. Enable", action: <span>Add the server name to <Code>vim.lsp.enable(&#123;...&#125;)</Code> in <Code>lua/nitro/lsp/lsp.lua</Code>.</span> },
            { step: "3. Format", action: <span>Formatting is manual: press <K k="<leader>f" /> or run <Code>vim.lsp.buf.format()</Code>.</span> },
            { step: "4. Debug", action: <span>Use <Code>:checkhealth</Code> and inspect LSP attachments in Neovim.</span> },
          ]}
        />
        <CodeSnippet
          language={LUA}
          title="lua/nitro/lsp/lsp.lua (server capabilities)"
          code={`local capabilities = vim.lsp.protocol.make_client_capabilities()
local cmp_ok, cmp_lsp = pcall(require, "cmp_nvim_lsp")
if cmp_ok then
  capabilities = cmp_lsp.default_capabilities(capabilities)
end

vim.lsp.config("*", {
  capabilities = capabilities,
})`}
        />
      </Section>

      <Section id="example-recipes" title="Example Recipes">
        <Accordion
          allowMultiple
          items={[
            {
              id: "which-key",
              header: "Add which-key.nvim",
              content: (
                <div className="space-y-3">
                  <p>Create a new file in the editor category:</p>
                  <CodeSnippet
                    language={LUA}
                    title="lua/nitro/plugins/editor/which-key.lua"
                    code={`return {
  "folke/which-key.nvim",
  event = "VeryLazy",
  opts = {},
}`}
                  />
                </div>
              ),
            },
            {
              id: "auto-save-delay",
              header: "Change the auto-save debounce",
              content: (
                <div className="space-y-3">
                  <p>
                    Edit <Code>lua/nitro/plugins/editor/auto-save.lua</Code> and adjust{" "}
                    <Code>debounce_delay</Code>. Edit <Code>lua/nitro/core/autosave.lua</Code> to
                    change the 500 ms timer.
                  </p>
                  <CodeSnippet
                    language={LUA}
                    code={`debounce_delay = 300,`}
                  />
                </div>
              ),
            },
            {
              id: "custom-mapping",
              header: "Add a custom keymap",
              content: (
                <div className="space-y-3">
                  <p>
                    Append to <Code>lua/nitro/core/keymaps.lua</Code>:
                  </p>
                  <CodeSnippet
                    language={LUA}
                    code={`map("n", "<leader>w", ":w<CR>", {
  noremap = true,
  silent = true,
  desc = "Save File",
})`}
                  />
                </div>
              ),
            },
            {
              id: "language-server",
              header: "Enable an additional language server",
              content: (
                <div className="space-y-3">
                  <p>
                    Install it with <Code>:Mason</Code>, add it to{" "}
                    <Code>ensure_installed</Code> in <Code>lua/nitro/lsp/mason.lua</Code>, and add
                    its name to <Code>vim.lsp.enable</Code> in <Code>lua/nitro/lsp/lsp.lua</Code>.
                  </p>
                </div>
              ),
            },
          ]}
        />
      </Section>
    </div>
  );
}

function KeybindingsContent() {
  return (
    <div className="space-y-12">
      <PageIntro
        title="Keybindings & Cheat Sheet"
        description="Complete reference of NitroVim's default keymaps. The leader key is Space. These bindings come from lua/nitro/core/keymaps.lua, core/dap.lua, lsp/lsp.lua, and plugin key specs."
      />

      <Section id="leader-key" title="The Leader Key">
        <p>
          The leader key is <Kbd keys="Space" size="sm" />, set with{" "}
          <Code>vim.g.mapleader = " "</Code>. Throughout this page, <Code>&lt;leader&gt;</Code>{" "}
          means Space. For example, <K k="<leader>e" /> means Space followed by <K k="e" />.
        </p>
        <Alert variant="info" title="Tip" icon={FaLightbulb}>
          Press <Code>:NitroLearn</Code> inside Neovim to browse the same commands and keymaps in
          a Telescope picker. Use <Code>:Dashboard</Code> to see your current startup time and plugin count.
        </Alert>
      </Section>

      <Section id="general-navigation" title="General & Navigation">
        <SimpleTable
          columns={[
            { key: "key", header: "Key" },
            { key: "action", header: "Action" },
          ]}
          rows={[
            { key: <K k="<leader>f" />, action: "Format the current buffer with LSP (manual formatting)" },
            { key: <K k="<leader>k" />, action: "Next buffer (:bnext)" },
            { key: <K k="<leader>j" />, action: "Previous buffer (:bprevious)" },
            { key: <K k="<leader>g" />, action: "Focus editor / switch to the previous window (:wincmd p)" },
          ]}
        />
      </Section>

      <Section id="file-explorer" title="File Explorer (NvimTree)">
        <SimpleTable
          columns={[
            { key: "key", header: "Key" },
            { key: "action", header: "Action" },
          ]}
          rows={[
            { key: <K k="<leader>e" />, action: "Toggle file explorer" },
            { key: <K k="<leader>h" />, action: "Focus file explorer" },
            { key: <K k="<leader>o" />, action: "Focus file explorer (alternative mapping)" },
            { key: <K k="<leader>r" />, action: "Refresh file explorer" },
            { key: <K k="<leader>n" />, action: "Find the current file in the explorer" },
          ]}
        />
        <p>
          You can also position the tree with <Code>:FileExplorer left</Code>,{" "}
          <Code>:FileExplorer right</Code>, or <Code>:FileExplorer center</Code>.
        </p>
      </Section>

      <Section id="telescope" title="Fuzzy Finder (Telescope)">
        <SimpleTable
          columns={[
            { key: "key", header: "Key" },
            { key: "action", header: "Action" },
          ]}
          rows={[
            { key: <K k="<leader>ff" />, action: "Find files" },
            { key: <K k="<leader>fg" />, action: "Live grep (search text)" },
            { key: <K k="<leader>fb" />, action: "List open buffers" },
            { key: <K k="<leader>fh" />, action: "Search help tags" },
          ]}
        />
      </Section>

      <Section id="terminal-tools" title="Terminal & LazyGit">
        <SimpleTable
          columns={[
            { key: "key", header: "Key" },
            { key: "action", header: "Action" },
          ]}
          rows={[
            { key: <K k="<leader>t" />, action: "Toggle horizontal terminal at the bottom (size 15)" },
            { key: <K k="<leader>ft" />, action: "Toggle focus between terminal and editor" },
            { key: <K k="<leader>lg" />, action: "Toggle floating LazyGit" },
            { key: <K k="<C-\>" />, action: "Toggle floating terminal" },
            { key: <K k="<Esc><Esc>" />, action: "Leave terminal mode (return to normal from insert)" },
            { key: <K k="q" />, action: "Close the floating LazyGit window (buffer-local mapping)" },
          ]}
        />
      </Section>

      <Section id="lsp" title="LSP & Code Intelligence">
        <SimpleTable
          columns={[
            { key: "key", header: "Key" },
            { key: "action", header: "Action" },
          ]}
          rows={[
            { key: <K k="K" />, action: "Hover documentation (Lspsaga hover_doc)" },
            { key: <K k="F" />, action: "Code action (Lspsaga)" },
            { key: <K k="gd" />, action: "Peek definition (Lspsaga globally; go-to-definition buffer-local once an LSP attaches)" },
            { key: <K k="gr" />, action: "Lspsaga finder globally; buffer-local LSP references once attached" },
            { key: <K k="gi" />, action: "Go to implementation (buffer-local on LspAttach)" },
            { key: <K k="<leader>ca" />, action: "Code action (Lspsaga globally; vim.lsp.buf.code_action on LspAttach)" },
            { key: <K k="<leader>rn" />, action: "Rename symbol (buffer-local on LspAttach)" },
            { key: <K k="<leader>f" />, action: "Format current buffer with vim.lsp.buf.format()" },
          ]}
        />
      </Section>

      <Section id="debugging-dap" title="Debugging (DAP)">
        <SimpleTable
          columns={[
            { key: "key", header: "Key" },
            { key: "action", header: "Action" },
          ]}
          rows={[
            { key: <span className="flex flex-wrap gap-1"><K k="<F5>" /> <K k="<leader>dc" /></span>, action: "Continue / start debugging" },
            { key: <span className="flex flex-wrap gap-1"><K k="<F10>" /> <K k="<leader>dn" /></span>, action: "Step over" },
            { key: <span className="flex flex-wrap gap-1"><K k="<F11>" /> <K k="<leader>di" /></span>, action: "Step into" },
            { key: <span className="flex flex-wrap gap-1"><K k="<F12>" /> <K k="<leader>do" /></span>, action: "Step out" },
            { key: <K k="<leader>db" />, action: "Toggle breakpoint" },
            { key: <K k="<leader>dB" />, action: "Clear all breakpoints" },
            { key: <K k="<leader>dl" />, action: "List breakpoints" },
            { key: <K k="<leader>dr" />, action: "Open DAP REPL" },
            { key: <K k="<leader>du" />, action: "Toggle DAP UI" },
          ]}
        />
        <p className="text-xs text-fg-subtle">
          DAP UI opens automatically when a debug session starts and closes after the session ends.
        </p>
      </Section>

      <Section id="trouble-lists" title="Diagnostics & Lists (Trouble)">
        <SimpleTable
          columns={[
            { key: "key", header: "Key" },
            { key: "action", header: "Action" },
          ]}
          rows={[
            { key: <K k="<leader>xx" />, action: "Toggle diagnostics (Trouble)" },
            { key: <K k="<leader>xX" />, action: "Toggle buffer diagnostics (Trouble)" },
            { key: <K k="<leader>cs" />, action: "Toggle symbols (Trouble)" },
            { key: <K k="<leader>cl" />, action: "Toggle LSP definitions / references / implementations" },
            { key: <K k="<leader>xL" />, action: "Toggle location list (Trouble)" },
            { key: <K k="<leader>xQ" />, action: "Toggle quickfix list (Trouble)" },
          ]}
        />
      </Section>

      <Section id="specialized-tools" title="Specialized Tools">
        <SimpleTable
          columns={[
            { key: "key", header: "Key" },
            { key: "action", header: "Action" },
          ]}
          rows={[
            { key: <K k="ga." />, action: "Open TextCase Telescope picker (normal and visual mode)" },
            { key: <K k="]h" />, action: "Next Git hunk (gitsigns, buffer-local)" },
            { key: <K k="[h" />, action: "Previous Git hunk (gitsigns, buffer-local)" },
          ]}
        />
      </Section>

      <Section id="snippets-completion" title="Snippets & Completion">
        <SimpleTable
          columns={[
            { key: "key", header: "Key" },
            { key: "action", header: "Action" },
          ]}
          rows={[
            { key: <K k="<C-k>" />, action: "Expand snippet or jump forward (insert mode / LuaSnip)" },
            { key: <K k="<C-j>" />, action: "Jump backward (insert or select mode / LuaSnip)" },
            { key: <K k="<C-l>" />, action: "Cycle through snippet choices when available" },
            { key: <K k="<C-Space>" />, action: "Trigger completion menu (nvim-cmp)" },
            { key: <K k="<Tab>" />, action: "Select next completion item, or expand/jump a snippet" },
            { key: <K k="<S-Tab>" />, action: "Select previous completion item, or jump back in a snippet" },
            { key: <K k="<CR>" />, action: "Confirm completion selection" },
            { key: <K k="<C-e>" />, action: "Abort completion" },
            { key: <span className="flex flex-wrap gap-1"><K k="<C-b>" /> <K k="<C-f>" /></span>, action: "Scroll completion documentation up / down" },
          ]}
        />
      </Section>
    </div>
  );
}

function ThemesContent() {
  const themes = [
    { family: "OneDark", name: "onedark", variants: "darker / cool / warm", note: "Default theme (darker variant)" },
    { family: "Monokai", name: "monokai", variants: "soda / pro / ristretto", note: "Classic Monokai palette" },
    { family: "TokyoNight", name: "tokyonight", variants: "night / storm / day / moon", note: "Dark and light variants" },
    { family: "Gruvbox", name: "gruvbox", variants: "dark / light", note: "Retro warm palette" },
    { family: "Catppuccin", name: "catppuccin", variants: "latte / frappe / macchiato / mocha", note: "Four flavor variants" },
    { family: "Dracula", name: "dracula", variants: "default", note: "Dracula palette" },
    { family: "Nord", name: "nord", variants: "default", note: "Arctic bluish palette" },
    { family: "Everforest", name: "everforest", variants: "soft / medium / hard", note: "Forest-inspired palette" },
    { family: "Rose Pine", name: "rose-pine", variants: "main / moon / dawn", note: "Main, moon, and dawn variants" },
  ];

  return (
    <div className="space-y-12">
      <PageIntro
        title="Themes & Visuals"
        description="NitroVim ships 9 theme families with 24 variants. Switch themes live with :ThemeSwitch, toggle background transparency, and customize the dashboard, statusline, tabs, and file explorer."
      />

      <Section id="builtin-themes" title="Built-in Themes">
        <SimpleTable
          columns={[
            { key: "family", header: "Theme" },
            { key: "name", header: "Colorscheme" },
            { key: "variants", header: "Variants" },
            { key: "note", header: "Notes" },
          ]}
          rows={themes.map((theme) => ({
            family: theme.family,
            name: <Code>{theme.name}</Code>,
            variants: <Badge variant="neutral" size="sm">{theme.variants}</Badge>,
            note: theme.note,
          }))}
        />
        <p>
          When no saved theme exists, NitroVim applies <Code>onedark</Code> with the{" "}
          <Code>darker</Code> variant. Each theme is set up in{" "}
          <Code>lua/nitro/ui/colorschemes.lua</Code> with transparency-aware options where supported.
        </p>
      </Section>

      <Section id="theme-switch" title="Interactive Switcher">
        <p>
          Run <Code>:ThemeSwitch</Code> to open a Telescope picker listing every theme and variant
          as <Code>name (variant)</Code>. Moving the selection previews the theme live; confirming
          applies it, saves it to <Code>theme.json</Code>, and prints{" "}
          <Code>Theme changed to name [variant]</Code>.
        </p>
        <CodeSnippet language={VIM} title="Open the theme switcher" code={":ThemeSwitch"} />
        <KeyValueList
          items={[
            { key: "Normal mode preview", value: <span><K k="j" /> / <K k="k" /> move selection, <K k="<CR>" /> apply and save</span> },
            { key: "Insert mode navigation", value: <span><K k="<C-n>" /> / <K k="<C-p>" /> move selection, <K k="<CR>" /> apply and save</span> },
            { key: "Live preview", value: <span><K k="<Tab>" /> preview the highlighted entry</span> },
          ]}
        />
      </Section>

      <Section id="transparency-mode" title="Transparency Mode">
        <p>
          Transparency is implemented with <Code>transparent.nvim</Code> and configured in{" "}
          <Code>lua/nitro/ui/transparent.lua</Code>. The group list covers editor highlights
          (Normal, LineNr, StatusLine, TabLine, diagnostics), plus extra groups for floating
          windows, NvimTree, Telescope, ToggleTerm, DropBar, and lualine.
        </p>
        <SimpleTable
          columns={[
            { key: "command", header: "Command" },
            { key: "behavior", header: "Behavior" },
          ]}
          rows={[
            { command: <Code>:TransparentEnable</Code>, behavior: "Enable transparency and save the enabled state" },
            { command: <Code>:TransparentDisable</Code>, behavior: "Disable transparency and save the disabled state" },
            { command: <Code>:TransparentToggle</Code>, behavior: "Toggle transparency and save the new state" },
          ]}
        />
        <Alert variant="info" title="Persistent transparency" icon={FaInfoCircle}>
          The state is stored in <Code>stdpath("state") .. "/transparent_state.txt"</Code>. If no
          state file exists, transparency starts disabled. When enabled, it is restored after
          startup and reapplied on <Code>VeryLazy</Code>.
        </Alert>
      </Section>

      <Section id="ui-components" title="Dashboard, Statusline & Bufferline">
        <SimpleTable
          columns={[
            { key: "file", header: "File" },
            { key: "customize", header: "What you can customize" },
          ]}
          rows={[
            { file: <Code>lua/nitro/ui/dashboard.lua</Code>, customize: "Doom theme, ASCII header, center actions (New File, Recent Files, Find File, Projects, Session, Settings, Health Check, Transparency, Quit), and footer stats" },
            { file: <Code>lua/nitro/ui/statusline.lua</Code>, customize: "Lualine sections and mode styling" },
            { file: <Code>lua/nitro/ui/tabs.lua</Code>, customize: "Bufferline separators, offsets, and styling" },
            { file: <Code>lua/nitro/ui/nvimtree.lua</Code>, customize: "File explorer layout, icons, indentation, and auto-position behavior" },
            { file: <Code>lua/nitro/ui/notify.lua</Code>, customize: "nvim-notify notification appearance and behavior" },
          ]}
        />
      </Section>

      <Section id="theme-json" title="Persistent Theme">
        <p>
          Confirming a theme in <Code>:ThemeSwitch</Code> writes it to{" "}
          <Code>stdpath("config") .. "/theme.json"</Code> (normally{" "}
          <Code>~/.config/nvim/theme.json</Code>). On startup NitroVim reads that file and applies
          the stored name and variant; if the file is missing, it uses OneDark darker.
        </p>
        <CodeSnippet
          language="json"
          title="theme.json example"
          code={`{
  "name": "tokyonight",
  "variant": "night"
}`}
        />
      </Section>
    </div>
  );
}

function PerformanceContent() {
  return (
    <div className="space-y-12">
      <PageIntro
        title="Performance & Optimization"
        description="NitroVim is built for fast startup: lazy.nvim loads most plugins on demand, the lazy cache and packpath are tuned in lua/nitro/plugins/init.lua, and unused built-in Vim plugins are disabled."
      />

      <Section id="startup-benchmarks" title="Startup Benchmarks">
        <div className="grid gap-3 sm:grid-cols-3">
          <NumberTicker value={60} suffix="ms" label="Startup time (~60 ms)" />
          <NumberTicker value={80} suffix="%" label="Plugins lazy-loaded" />
          <NumberTicker value={100} prefix="~" suffix="MB" label="Memory usage" />
        </div>
        <p>
          The documented benchmark is approximately 60 ms startup, tested with Neovim 0.12.6 and
          0.13.0. The dashboard footer shows live startup time and loaded plugin count on each
          launch.
        </p>
      </Section>

      <Section id="lazy-cache" title="Lazy.nvim Cache & Runtime Path">
        <p>
          <Code>lua/nitro/plugins/init.lua</Code> passes a performance configuration to lazy.nvim
          that enables the cache, resets the packpath, and clears runtime plugins before adding
          only what NitroVim needs:
        </p>
        <CodeSnippet
          language={LUA}
          title="lua/nitro/plugins/init.lua (performance block)"
          code={`require("lazy").setup({
  -- plugin imports...
}, {
  performance = {
    cache = { enabled = true },
    reset_packpath = true,
    rtp = {
      reset = true,
      disabled_plugins = {
        "gzip",
        "matchit",
        "matchparen",
        "netrwPlugin",
        "tarPlugin",
        "tohtml",
        "tutor",
        "zipPlugin",
      },
    },
  },
})`}
        />
      </Section>

      <Section id="disabled-builtins" title="Disabled Vim Built-ins">
        <p>
          These built-in runtime plugins are disabled to reduce startup work and avoid conflicting
          with NitroVim's plugin set:
        </p>
        <div className="flex flex-wrap gap-2">
          {["gzip", "matchit", "matchparen", "netrwPlugin", "tarPlugin", "tohtml", "tutor", "zipPlugin"].map(
            (name) => (
              <Badge key={name} variant="neutral" size="md">
                <Code>{name}</Code>
              </Badge>
            ),
          )}
        </div>
        <p>
          For example, netrw is replaced by nvim-tree, and tutorial/zip/tar/gzip runtime helpers are
          not required for normal editing.
        </p>
      </Section>

      <Section id="lazy-profile" title="Profiling with :Lazy profile">
        <p>
          Use <Code>:Lazy profile</Code> to inspect plugin load times and identify slow plugins.
          <Code>:Lazy sync</Code> keeps plugin files current, and <Code>:Lazy clean</Code> removes
          unused plugins.
        </p>
        <CodeSnippet
          language={VIM}
          title="Profile startup"
          code={`:Lazy profile
:Lazy health`}
        />
      </Section>

      <Section id="memory-footprint" title="Memory Footprint & Optimization Tips">
        <KeyValueList
          items={[
            { key: "Lazy load", value: "Keep plugins lazy whenever possible: use event, cmd, keys, or ft triggers." },
            { key: "Trim installs", value: "Keep ensure_installed lists in lua/nitro/lsp/mason.lua and lua/nitro/core/treesitter.lua limited to tools and parsers you actually use." },
            { key: "Remove plugins", value: "Delete unused plugin files under lua/nitro/plugins/ and update lazy-lock.json." },
            { key: "Profiling", value: "Check :Lazy profile after adding plugins to verify they do not load at startup unnecessarily." },
            { key: "Auto-save", value: "Auto-save runs on InsertLeave/TextChanged with a 135 ms plugin debounce and a 500 ms core timer; it does not invoke formatters." },
          ]}
        />
      </Section>
    </div>
  );
}

function TroubleshootingContent() {
  return (
    <div className="space-y-12">
      <PageIntro
        title="Troubleshooting & FAQ"
        description="Common fixes for missing icons, LSP and Mason issues, Lazygit, startup slowness, formatting/auto-save expectations, and clean reinstall steps."
      />

      <Section id="common-issues" title="Common Issues">
        <Accordion
          allowMultiple
          defaultOpenIds={["icons"]}
          items={[
            {
              id: "icons",
              header: "Icons are missing or show as boxes",
              content: (
                <p>
                  Install a Nerd Font and configure your terminal to use it. NitroVim's file icons,
                  diagnostics signs, and statusline glyphs require a patched font.
                </p>
              ),
            },
            {
              id: "lsp",
              header: "LSP features do not work in a file",
              content: (
                <p>
                  Run <Code>:Mason</Code> to install the language server, verify it is listed in{" "}
                  <Code>lua/nitro/lsp/lsp.lua</Code> under <Code>vim.lsp.enable</Code>, and run{" "}
                  <Code>:checkhealth</Code>. NitroVim also requires Neovim 0.12.0 or newer.
                </p>
              ),
            },
            {
              id: "slow",
              header: "Neovim starts slowly",
              content: (
                <p>
                  Run <Code>:Lazy profile</Code> to find slow plugins, then <Code>:Lazy clean</Code>{" "}
                  and reduce unnecessary servers/parsers in the Mason and Treesitter{" "}
                  <Code>ensure_installed</Code> lists.
                </p>
              ),
            },
            {
              id: "format",
              header: "My file is not formatted automatically",
              content: (
                <p>
                  Expected: formatting is manual in NitroVim. Press <K k="<leader>f" /> to format the
                  current buffer with LSP. Saving and auto-save never trigger formatting.
                </p>
              ),
            },
            {
              id: "transparency",
              header: "Transparency resets after restarting",
              content: (
                <p>
                  Transparency state is stored in <Code>stdpath("state") .. "/transparent_state.txt"</Code>.
                  Use <Code>:TransparentEnable</Code> / <Code>:TransparentDisable</Code> and ensure the
                  state directory is writable.
                </p>
              ),
            },
          ]}
        />
      </Section>

      <Section id="health-checks" title="Health Checks & Updates">
        <p>Run health checks first, then update NitroVim and its plugins:</p>
        <CodeSnippet
          language={VIM}
          title="Health and updates"
          code={`:checkhealth
:Lazy update
:Lazy sync`}
        />
      </Section>

      <Section id="lazygit-integration" title="Lazygit Not Found">
        <p>
          The <K k="<leader>lg" /> mapping launches <Code>lazygit</Code> in a floating terminal. If
          it fails, make sure Lazygit is installed and on your <Code>PATH</Code>. See the{" "}
          <Button onClick={() => navigateTo("/docs/installation#installing-lazygit")} size="sm" variant="white" appearance="outlined">
            Lazygit installation commands
          </Button>
          .
        </p>
        <Alert variant="info" title="Closing LazyGit" icon={FaInfoCircle}>
          Inside the Lazygit terminal, press <K k="q" /> to close the floating window.
        </Alert>
      </Section>

      <Section id="lsp-mason" title="LSP Not Attaching / Mason">
        <p>Check these items in order:</p>
        <SimpleTable
          columns={[
            { key: "check", header: "Check" },
            { key: "fix", header: "Fix" },
          ]}
          rows={[
            { check: "Server installed", fix: <span>Open <Code>:Mason</Code> or check <Code>lua/nitro/lsp/mason.lua</Code>.</span> },
            { check: "Server enabled", fix: <span>Add the server name to <Code>vim.lsp.enable(&#123;...&#125;)</Code> in <Code>lua/nitro/lsp/lsp.lua</Code>.</span> },
            { check: "Server on PATH", fix: "Mason bin directories must be on PATH; inspect :checkhealth for warnings." },
            { check: "Neovim version", fix: "Update to Neovim >= 0.12.0." },
            { check: "LspAttach mappings", fix: "gd/K/gr/ca come from core keymaps and Lspsaga; gi and <leader>rn attach per buffer." },
          ]}
        />
      </Section>

      <Section id="formatting-autosave" title="Formatting & Auto-Save">
        <Alert variant="warning" title="Formatting is manual" icon={FaLightbulb}>
          NitroVim does not format on save or when leaving insert mode. Use <K k="<leader>f" /> to
          format with LSP. Auto-save only writes modified buffers and is not tied to formatting.
        </Alert>
        <p>
          If auto-save is too aggressive or too slow, adjust <Code>debounce_delay</Code> and{" "}
          <Code>trigger_events</Code> in <Code>lua/nitro/plugins/editor/auto-save.lua</Code>, or the
          500 ms timer in <Code>lua/nitro/core/autosave.lua</Code>.
        </p>
      </Section>

      <Section id="clean-reinstall" title="Clean Reinstall">
        <p>
          Back up your config and clear Neovim's data, state, and cache directories to start fresh.
          Replace the backup paths if you want to keep local data:
        </p>
        <CodeSnippet
          language="bash"
          title="Reset NitroVim and plugin data"
          code={`mv ~/.config/nvim ~/.config/nvim.bak
mv ~/.local/share/nvim ~/.local/share/nvim.bak
mv ~/.local/state/nvim ~/.local/state/nvim.bak
mv ~/.cache/nvim ~/.cache/nvim.bak

git clone https://github.com/NitroVim/NitroVim ~/.config/nvim`}
        />
      </Section>

      <Section id="reporting-issues" title="Reporting Issues">
        <p>
          Search existing issues first, then open a new issue with enough detail to reproduce the
          problem:
        </p>
        <KeyValueList
          items={[
            { key: "NitroVim version", value: <span>Run <Code>git -C ~/.config/nvim rev-parse HEAD</Code></span> },
            { key: "Neovim version", value: <span>Run <Code>nvim --version</Code> or <Code>:version</Code></span> },
            { key: "Environment", value: "Operating system and terminal" },
            { key: "Reproduction", value: "Steps to reproduce plus expected vs actual behavior" },
            { key: "Evidence", value: "Screenshots, error messages, and relevant config changes" },
          ]}
        />
        <div className="flex flex-wrap gap-2">
          <Button
            onClick={() => navigateTo("https://github.com/NitroVim/NitroVim/issues", true)}
            variant="white"
            appearance="outlined"
            size="sm"
          >
            Existing Issues <FaExternalLinkAlt className="h-3 w-3" />
          </Button>
          <Button
            onClick={() => navigateTo("https://github.com/NitroVim/NitroVim/issues/new", true)}
            size="sm"
          >
            Open a New Issue <FaExternalLinkAlt className="h-3 w-3" />
          </Button>
        </div>
      </Section>
    </div>
  );
}
