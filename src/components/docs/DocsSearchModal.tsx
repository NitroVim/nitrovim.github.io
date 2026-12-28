import { useEffect, useMemo, useState } from "react";
import type React from "react";
import { EmptyState, Input, Kbd, ListGroup, Modal } from "@nitrobrain/ui";
import { FaSearch } from "react-icons/fa";
import { docsData } from "../../data/docsContent";

interface SearchResult {
  id: string;
  label: string;
  description: string;
  href: string;
}

interface DocsSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const pageResults: SearchResult[] = Object.values(docsData).map((doc) => ({
  id: `page:${doc.slug}`,
  label: doc.title,
  description: `${doc.section} - ${doc.description}`,
  href: `/docs/${doc.slug}`,
}));

const sectionResults: SearchResult[] = Object.values(docsData).flatMap((doc) =>
  doc.headings.map((heading) => ({
    id: `${doc.slug}#${heading.id}`,
    label: heading.text,
    description: `${doc.title} · ${doc.section}`,
    href: `/docs/${doc.slug}#${heading.id}`,
  })),
);

const allResults = [...pageResults, ...sectionResults];

export default function DocsSearchModal({ isOpen, onClose }: DocsSearchModalProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setActiveIndex(0);
    }
  }, [isOpen]);

  const results = useMemo(() => {
    const trimmed = query.trim().toLowerCase();

    if (!trimmed) {
      return pageResults;
    }

    const terms = trimmed.split(/\s+/);
    return allResults
      .filter((result) => {
        const haystack = `${result.label} ${result.description} ${result.href}`.toLowerCase();
        return terms.every((term) => haystack.includes(term));
      })
      .slice(0, 12);
  }, [query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const navigate = (href: string) => {
    onClose();
    window.location.assign(href);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (!results.length) {
      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((index) => (index + 1) % results.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((index) => (index - 1 + results.length) % results.length);
    } else if (event.key === "Enter") {
      event.preventDefault();
      const selected = results[activeIndex];
      if (selected) {
        navigate(selected.href);
      }
    }
  };

  const handleSelect = (id: string) => {
    const selected = results.find((result) => result.id === id);
    if (selected) {
      navigate(selected.href);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Search documentation"
      size="lg"
      footer={
        <div className="flex w-full flex-wrap items-center gap-x-4 gap-y-2 text-xs text-fg-subtle">
          <span className="inline-flex items-center gap-1.5">
            <Kbd keys="down" size="xs" />
            <Kbd keys="up" size="xs" />
            navigate
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Kbd keys="enter" size="xs" />
            open
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Kbd keys="esc" size="xs" />
            close
          </span>
        </div>
      }
    >
      <div className="space-y-4">
        <p className="text-sm leading-6 text-fg-muted">
          Find pages and sections across the NitroVim docs. Search for a command, keybinding,
          plugin, or feature.
        </p>
        <Input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Search pages, commands, keymaps, themes..."
          aria-label="Search documentation"
          autoFocus
          clearable
        />

        {results.length > 0 ? (
          <>
            <p className="ui-caption">
              {query.trim() ? `${results.length} matching result${results.length === 1 ? "" : "s"}` : "Documentation pages"}
            </p>
            <ListGroup
              items={results.map(({ id, label, description }) => ({ id, label, description }))}
              activeId={results[activeIndex]?.id}
              onSelect={handleSelect}
              className="max-h-[45vh] overflow-y-auto"
            />
          </>
        ) : (
          <EmptyState
            title="No matching results"
            description={`No pages or sections match "${query.trim()}". Try a command name, keybinding, or feature.`}
            icon={<FaSearch />}
          />
        )}
      </div>
    </Modal>
  );
}
