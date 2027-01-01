/**
 * Home page section: tools grouped by kind. Hover or focus reveals each tool's own colours.
 */

import { Section } from "@/components/site/section"
import { BrandGradients, ToolIcon, brandColor } from "@/components/site/tool-icon"
import { stack } from "@/content"

/** The stack grid. BrandGradients must mount once so the coloured icons can paint. */
export function Stack() {
  return (
    <Section
      id="stack"
      eyebrow="Stack"
      title="Tools I reach for"
      intro="Tools from my projects, work and study. Hover or tab to any of them to see it in its own colours."
    >
      <BrandGradients />
      <div className="stagger grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {stack.map((group) => (
          <div key={group.label}>
            <h3 className="eyebrow">{group.label}</h3>
            <ul className="mt-4 flex flex-wrap gap-2.5">
              {group.tools.map((tool) => (
                <li key={tool.name}>
                  <span
                    tabIndex={0}
                    style={{ "--brand": brandColor(tool.icon) } as React.CSSProperties}
                    className="tool-tile group relative flex h-14 w-14 items-center justify-center rounded-xl border bg-card"
                  >
                    <ToolIcon icon={tool.icon} name={tool.name} reveal />
                    <span className="sr-only">{tool.name}</span>
                    <span
                      aria-hidden="true"
                      className="tool-name pointer-events-none absolute -top-10 left-1/2 z-20 whitespace-nowrap rounded-md border bg-popover px-2.5 py-1 text-xs font-medium text-foreground shadow-md"
                    >
                      {tool.name}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
