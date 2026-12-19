import { motion } from "motion/react";

interface SpecEmbedProps {
  title: string;
  rows: { label: string; value: string }[];
  caption?: string;
}

export function SpecEmbed({ title, rows, caption }: SpecEmbedProps) {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="not-prose my-12 overflow-hidden rounded-sm border border-ink/10 bg-surface"
    >
      <div className="border-b border-ink/10 px-5 py-3">
        <h3 className="font-sans text-xs font-semibold tracking-wide text-ink">
          {title}
        </h3>
      </div>
      <dl className="divide-y divide-ink/8">
        {rows.map((row) => (
          <div
            key={row.label}
            className="grid grid-cols-1 gap-1 px-5 py-3 sm:grid-cols-3 sm:gap-4"
          >
            <dt className="text-xs text-ink-light">{row.label}</dt>
            <dd className="text-sm font-medium text-ink sm:col-span-2 tabular-nums">
              {row.value}
            </dd>
          </div>
        ))}
      </dl>
      {caption && (
        <figcaption className="border-t border-ink/10 bg-paper px-5 py-2.5 text-xs text-ink-light">
          {caption}
        </figcaption>
      )}
    </motion.figure>
  );
}
