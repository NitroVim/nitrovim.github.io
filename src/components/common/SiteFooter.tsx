import { Footer } from "@nitrobrain/ui";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

const sections = [
  {
    title: "Documentation",
    links: [
      { label: "Introduction", href: "/docs/introduction" },
      { label: "Installation", href: "/docs/installation" },
      { label: "Keybindings", href: "/docs/keybindings" },
      { label: "Themes & Visuals", href: "/docs/themes" },
    ],
  },
  {
    title: "Project",
    links: [
      { label: "GitHub", href: "https://github.com/NitroVim/NitroVim", external: true },
      { label: "Releases", href: "https://github.com/NitroVim/NitroVim/releases", external: true },
      { label: "Issues", href: "https://github.com/NitroVim/NitroVim/issues", external: true },
      { label: "Contributing", href: "https://github.com/NitroVim/NitroVim/blob/main/CONTRIBUTING.md", external: true },
    ],
  },
  {
    title: "NitroBrain",
    links: [
      { label: "nitrobrain.dev", href: "https://nitrobrain.dev", external: true },
      { label: "NitroUI", href: "https://github.com/NitroBrain/UI", external: true },
      { label: "LinkedIn", href: "https://www.linkedin.com/company/nitrobrain", external: true },
      { label: "X / Twitter", href: "https://x.com/usmonovdev", external: true },
    ],
  },
];

const socials = [
  {
    label: "GitHub",
    href: "https://github.com/NitroVim",
    icon: <FaGithub className="h-4 w-4" />,
  },
  {
    label: "X / Twitter",
    href: "https://x.com/usmonovdev",
    icon: <FaTwitter className="h-4 w-4" />,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/nitrobrain",
    icon: <FaLinkedin className="h-4 w-4" />,
  },
];

export default function SiteFooter() {
  return (
    <div className="footer-static-links mx-auto w-full max-w-7xl px-4 pb-6 sm:px-6 lg:px-8">
      <Footer
        variant="glass"
        brand={
          <span className="flex items-center gap-2">
            <img src="/logo.svg" alt="" className="h-5 w-5" />
            NitroVim
          </span>
        }
        description="A modern, blazing-fast Neovim distribution with native LSP, smart completion, fuzzy finding, git integration, and 24 theme variants - ready out of the box."
        status={{
          label: "v2.0.0 · Neovim ≥ 0.12.0",
          variant: "success",
          href: "https://github.com/NitroVim/NitroVim/releases",
        }}
        sections={sections}
        socials={socials}
        copyright={`© ${new Date().getFullYear()} NitroBrain. All rights reserved.`}
        bottomLinks={[
          { label: "NitroUI", href: "https://github.com/NitroBrain/UI", external: true },
          { label: "License", href: "https://github.com/NitroVim/NitroVim/blob/main/LICENSE", external: true },
        ]}
      />
    </div>
  );
}
