import { Alert, Badge, Button, Card } from "@nitrobrain/ui";
import { FaArrowRight, FaPalette } from "react-icons/fa";
import { navigateTo } from "../../utils/navigation";
import { themes } from "../../data/themes";

export default function Themes() {
  return (
    <section id="themes" className="scroll-mt-24 px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="ui-caption flex items-center gap-2">
              <FaPalette className="h-3.5 w-3.5" />
              Themes
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
              9 theme families. 24 variants.
            </h2>
            <p className="mt-3 text-sm leading-6 text-fg-muted">
              Every theme is configured in{" "}
              <code className="rounded-md border border-line bg-inset px-1.5 py-0.5 font-mono text-[12px] text-fg-soft">
                lua/nitro/ui/colorschemes.lua
              </code>{" "}
              with live preview, transparency support, and persistence to{" "}
              <code className="rounded-md border border-line bg-inset px-1.5 py-0.5 font-mono text-[12px] text-fg-soft">
                theme.json
              </code>
              .
            </p>
          </div>
          <Button onClick={() => navigateTo("/docs/themes")} variant="white" appearance="outlined">
            Themes guide
            <FaArrowRight />
          </Button>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {themes.map((theme) => (
            <Card
              key={theme.colorscheme}
              variant="outlined"
              size="sm"
              eyebrow={theme.colorscheme}
              title={theme.family}
              description={theme.note}
              buttonLabel=""
              showArrow={false}
            >
              <div className="flex flex-wrap gap-1.5">
                {theme.variants.map((variant) => (
                  <Badge key={variant} variant="neutral" size="sm">
                    {variant}
                  </Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>

        <Alert
          variant="info"
          title="Switch themes live with :ThemeSwitch"
          className="mt-6"
        >
          The Telescope picker previews a theme as you move through the list. Confirming saves
          your choice to <code className="font-mono text-fg-soft">theme.json</code>; with no saved
          theme, NitroVim falls back to OneDark darker.
        </Alert>
      </div>
    </section>
  );
}
