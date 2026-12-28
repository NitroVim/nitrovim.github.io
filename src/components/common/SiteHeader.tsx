import { Badge, Button, Kbd, Navbar, ThemeToggle } from "@nitrobrain/ui";
import { FaGithub, FaSearch } from "react-icons/fa";
import { navigateTo } from "../../utils/navigation";

const navItems = [
  { id: "home", label: "Home", href: "/" },
  { id: "docs", label: "Docs", href: "/docs" },
  { id: "features", label: "Features", href: "/#features" },
  { id: "themes", label: "Themes", href: "/#themes" },
  { id: "updates", label: "Updates", href: "/#updates" },
];

interface SiteHeaderProps {
  activeItemId?: string;
  onOpenSearch?: () => void;
}

export default function SiteHeader({ activeItemId, onOpenSearch }: SiteHeaderProps) {
  return (
    <div className="fixed inset-x-0 top-3 z-40 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
      <Navbar
        ariaLabel="NitroVim navigation"
        surface="glass"
        floating
        logo={
          <span className="flex items-center gap-2">
            <img src="/logo.svg" alt="" className="h-6 w-6" />
            <span className="font-semibold tracking-tight">NitroVim</span>
          </span>
        }
        logoHref="/"
        items={navItems}
        activeItemId={activeItemId}
        startSlot={
          onOpenSearch ? (
            <Button
              onClick={onOpenSearch}
              variant="white"
              appearance="outlined"
              size="sm"
              aria-label="Search documentation"
              className="sm:hidden"
            >
              <FaSearch className="h-3.5 w-3.5" />
            </Button>
          ) : undefined
        }
        endSlot={
          <div className="flex items-center gap-2">
            {onOpenSearch && (
              <Button
                variant="white"
                appearance="outlined"
                size="sm"
                onClick={onOpenSearch}
                aria-label="Search documentation"
                className="gap-2"
              >
                <FaSearch className="h-3.5 w-3.5" />
                <span className="hidden lg:inline">Search</span>
                <Kbd keys={["cmd", "k"]} size="xs" className="hidden lg:inline-flex" />
              </Button>
            )}
            <Badge variant="info" size="sm" className="hidden sm:inline-flex">
              v2.0.0
            </Badge>
            <ThemeToggle size="sm" themes={["white", "dark"]} />
            <Button
              onClick={() => navigateTo("https://github.com/NitroVim/NitroVim", true)}
              variant="white"
              appearance="outlined"
              size="sm"
              aria-label="NitroVim on GitHub"
              className="hidden sm:inline-flex"
            >
              <FaGithub className="h-3.5 w-3.5" />
              <span className="hidden lg:inline">GitHub</span>
            </Button>
          </div>
        }
      />
    </div>
  );
}
