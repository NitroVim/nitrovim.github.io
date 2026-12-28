import { useEffect, useState } from "react";
import {
  Badge,
  Breadcrumbs,
  Button,
  ListGroup,
  Panel,
  Sidebar,
} from "@nitrobrain/ui";
import { FaArrowLeft, FaArrowRight, FaBars, FaHome } from "react-icons/fa";
import { docsData } from "../../data/docsContent";
import { docsSidebarSections } from "../../data/sidebar";
import { navigateTo } from "../../utils/navigation";
import SiteFooter from "../common/SiteFooter";
import SiteHeader from "../common/SiteHeader";
import { DocsContent } from "./DocsContent";
import DocsSearchModal from "./DocsSearchModal";

interface DocsShellProps {
  slug: string;
}

export default function DocsShell({ slug }: DocsShellProps) {
  const currentDoc = docsData[slug] ?? docsData.introduction;
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeHeading, setActiveHeading] = useState(currentDoc.headings[0]?.id ?? "");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen(true);
      }
    };

    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  useEffect(() => {
    setActiveHeading(currentDoc.headings[0]?.id ?? "");

    const elements = currentDoc.headings
      .map((heading) => document.getElementById(heading.id))
      .filter((element): element is HTMLElement => Boolean(element));

    if (!elements.length || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible[0]?.target?.id) {
          setActiveHeading(visible[0].target.id);
        }
      },
      { rootMargin: "-100px 0px -68% 0px", threshold: 0 },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [currentDoc]);

  const scrollToHeading = (id: string) => {
    const element = document.getElementById(id);
    if (!element) {
      return;
    }

    setActiveHeading(id);
    element.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", `#${id}`);
  };

  const tocItems = currentDoc.headings.map((heading) => ({
    id: heading.id,
    label: heading.text,
  }));

  return (
    <div className="min-h-screen bg-canvas text-fg">
      <SiteHeader activeItemId="docs" onOpenSearch={() => setSearchOpen(true)} />

      <div className="mx-auto flex w-full max-w-7xl gap-6 px-4 pb-16 pt-24 sm:px-6 lg:px-8">
        <Sidebar
          sections={docsSidebarSections}
          activeItemId={slug}
          surface="bordered"
          variant="primary"
          sticky
          mobileLayout="inline"
          className="!hidden lg:!flex lg:!top-24 lg:!h-[calc(100vh-7.5rem)]"
          logo={
            <span className="flex items-center gap-2.5">
              <img src="/logo.svg" alt="" className="h-6 w-6" />
              <span className="text-[15px] font-medium tracking-tight text-fg">
                NitroVim Docs
              </span>
            </span>
          }
          footer={(collapsed) =>
            collapsed ? (
              <div className="flex w-full justify-center">
                <Badge variant="info" size="sm">
                  v2
                </Badge>
              </div>
            ) : (
              <div className="flex w-full items-center justify-between gap-2">
                <Badge variant="info" size="sm">
                  v2.0.0
                </Badge>
                <span className="text-xs text-fg-subtle">Neovim ≥ 0.12</span>
              </div>
            )
          }
        />

        {mounted && (
          <Sidebar
            sections={docsSidebarSections}
            activeItemId={slug}
            surface="bordered"
            variant="primary"
            mobileLayout="drawer"
            mobileBreakpoint="lg"
            mobileBar={false}
            mobileOpen={sidebarOpen}
            onMobileOpenChange={setSidebarOpen}
            className="lg:!hidden"
            logo={
              <span className="flex items-center gap-2.5">
                <img src="/logo.svg" alt="" className="h-6 w-6" />
                <span className="text-[15px] font-medium tracking-tight text-fg">
                  NitroVim Docs
                </span>
              </span>
            }
            footer={(collapsed) =>
              collapsed ? (
                <div className="flex w-full justify-center">
                  <Badge variant="info" size="sm">
                    v2
                  </Badge>
                </div>
              ) : (
                <div className="flex w-full items-center justify-between gap-2">
                  <Badge variant="info" size="sm">
                    v2.0.0
                  </Badge>
                  <span className="text-xs text-fg-subtle">Neovim ≥ 0.12</span>
                </div>
              )
            }
          />
        )}

        <main className="min-w-0 flex-1 py-2">
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <Button
              variant="white"
              appearance="outlined"
              size="sm"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open documentation navigation"
              aria-expanded={sidebarOpen}
              className="lg:hidden"
            >
              <FaBars className="h-3.5 w-3.5" />
              Docs menu
            </Button>
            <Breadcrumbs
              items={[
                { label: "Home", href: "/", icon: FaHome },
                { label: "Docs", href: "/docs" },
                { label: currentDoc.title },
              ]}
            />
          </div>

          <article>
            <DocsContent slug={slug} />
          </article>

          <nav
            aria-label="Documentation pagination"
            className="mt-12 grid gap-3 border-t border-line pt-6 sm:grid-cols-2"
          >
            {currentDoc.prev ? (
              <Button
                onClick={() => navigateTo(currentDoc.prev!.href)}
                variant="white"
                appearance="outlined"
                size="lg"
                className="w-full justify-start"
              >
                <FaArrowLeft className="h-3 w-3" />
                <span className="truncate">Previous: {currentDoc.prev.title}</span>
              </Button>
            ) : (
              <span aria-hidden="true" />
            )}
            {currentDoc.next ? (
              <Button
                onClick={() => navigateTo(currentDoc.next!.href)}
                variant="white"
                appearance="outlined"
                size="lg"
                className="w-full justify-end"
              >
                <span className="truncate">Next: {currentDoc.next.title}</span>
                <FaArrowRight className="h-3 w-3" />
              </Button>
            ) : (
              <span aria-hidden="true" />
            )}
          </nav>
        </main>

        <aside className="hidden w-56 shrink-0 xl:block">
          <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto">
            <Panel title="On this page" description={`${currentDoc.headings.length} sections`}>
              <ListGroup items={tocItems} activeId={activeHeading} onSelect={scrollToHeading} />
            </Panel>
          </div>
        </aside>
      </div>

      <SiteFooter />

      <DocsSearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
