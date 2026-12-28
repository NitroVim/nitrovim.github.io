import { Button, Timeline } from "@nitrobrain/ui";
import { FaArrowRight, FaExternalLinkAlt } from "react-icons/fa";
import { navigateTo } from "../../utils/navigation";
import { updates } from "../../data/updates";

export default function Updates() {
  return (
    <section id="updates" className="scroll-mt-24 px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="ui-caption">Updates</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
              Latest releases
            </h2>
            <p className="mt-3 text-sm leading-6 text-fg-muted">
              Release highlights from the NitroVim repository. Update plugins inside Neovim with{" "}
              <code className="rounded-md border border-line bg-inset px-1.5 py-0.5 font-mono text-[12px] text-fg-soft">
                :Lazy update
              </code>
              .
            </p>
          </div>
          <Button
            onClick={() => navigateTo("https://github.com/NitroVim/NitroVim/releases", true)}
            variant="white"
            appearance="outlined"
          >
            All releases
            <FaExternalLinkAlt className="h-3 w-3" />
          </Button>
        </div>

        <Timeline items={updates} variant="cards" className="mt-8" />

        <div className="mt-6 flex flex-wrap gap-3">
          <Button onClick={() => navigateTo("/docs/troubleshooting")} variant="white" appearance="outlined">
            Troubleshooting
            <FaArrowRight />
          </Button>
          <Button
            onClick={() => navigateTo("https://github.com/NitroVim/NitroVim/issues/new", true)}
            variant="white"
            appearance="outlined"
          >
            Report an issue
            <FaExternalLinkAlt className="h-3 w-3" />
          </Button>
        </div>
      </div>
    </section>
  );
}
