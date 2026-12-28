import { Button, CodeSnippet, NumberTicker } from "@nitrobrain/ui";
import { FaArrowRight, FaBookOpen, FaGithub } from "react-icons/fa";
import { navigateTo } from "../../utils/navigation";

export default function Home() {
  return (
    <section className="px-4 pb-12 pt-28 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center text-center">
          <h1 className="mt-5 max-w-4xl text-4xl font-semibold tracking-tight text-fg sm:text-6xl">
            Just install.{" "}
            <span className="text-fg-muted">Start coding.</span> Done.
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-fg-muted sm:text-lg">
            NitroVim is a modern, blazing-fast Neovim distribution designed for an exceptional
            development experience. Native LSP, completion, fuzzy finding, git integration,
            diagnostics, debugging, 24 theme variants, and transparency come preconfigured.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Button onClick={() => navigateTo("/docs/installation")} size="lg">
              Get Started
              <FaArrowRight />
            </Button>
            <Button
              onClick={() => navigateTo("https://github.com/NitroVim/NitroVim", true)}
              variant="white"
              appearance="outlined"
              size="lg"
            >
              <FaGithub />
              View on GitHub
            </Button>
            <Button
              onClick={() => navigateTo("/docs/keybindings")}
              variant="white"
              appearance="outlined"
              size="lg"
            >
              <FaBookOpen />
              Keybindings
            </Button>
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-2xl">
          <CodeSnippet
            language="bash"
            title="Clone NitroVim"
            showLineNumbers={false}
            code={`git clone https://github.com/NitroVim/NitroVim ~/.config/nvim`}
          />
        </div>

        <div className="mt-12">
          <img
            src="/app.png"
            alt="editor preview"
            className="rounded-2xl"
          />
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <NumberTicker value={60} suffix="ms" label="Startup time (~60 ms)" />
          <NumberTicker value={80} suffix="%" label="Plugins lazy-loaded" />
          <NumberTicker value={24} label="Theme variants across 9 families" />
          <NumberTicker value={12} suffix=" servers" label="Auto-installed via Mason" />
        </div>
      </div>
    </section>
  );
}
