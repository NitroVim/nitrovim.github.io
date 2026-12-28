import { Card } from "@nitrobrain/ui";
import { features } from "../../data/features";

export default function Features() {
  return (
    <section id="features" className="scroll-mt-24 px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="ui-caption">Features</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
            Everything wired up, nothing in your way.
          </h2>
          <p className="mt-3 text-sm leading-6 text-fg-muted">
            NitroVim ships a focused plugin set under{" "}
            <code className="rounded-md border border-line bg-inset px-1.5 py-0.5 font-mono text-[12px] text-fg-soft">
              lua/nitro/plugins/
            </code>
            , one plugin per file, imported automatically by lazy.nvim.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Card
                key={feature.title}
                variant="default"
                size="sm"
                title={feature.title}
                description={feature.description}
                icon={<Icon />}
                href={feature.href}
                buttonLabel=""
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
