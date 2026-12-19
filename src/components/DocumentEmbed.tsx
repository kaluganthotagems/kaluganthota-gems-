import { Link } from "react-router-dom";
import { ArrowUpRight, Download, FileText } from "lucide-react";

interface DocumentItem {
  title: string;
  meta: string;
  href: string;
  download?: boolean;
  internal?: boolean;
}

interface DocumentEmbedProps {
  title: string;
  caption?: string;
  items: DocumentItem[];
}

export function DocumentEmbed({ title, caption, items }: DocumentEmbedProps) {
  return (
    <figure className="not-prose my-12 border-t border-b border-ink/15 py-6">
      <div className="mb-4 flex items-baseline justify-between gap-4 border-b border-ink/10 pb-3">
        <span className="font-serif text-lg font-medium text-ink">{title}</span>
        <span className="font-mono text-[11px] uppercase tracking-wider text-ink-light shrink-0">
          Trade Documents
        </span>
      </div>

      <ul className="divide-y divide-ink/10">
        {items.map((item) => {
          const content = (
            <div className="flex items-start justify-between gap-4 py-3.5 group">
              <div className="flex items-start gap-3 min-w-0">
                <FileText className="h-4 w-4 text-accent mt-0.5 shrink-0" />
                <div className="min-w-0">
                  <p className="text-sm font-medium text-ink group-hover:text-accent transition-colors">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-xs text-ink-light leading-relaxed">
                    {item.meta}
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-accent group-hover:text-ink transition-colors shrink-0 pt-0.5">
                {item.download ? (
                  <>
                    <span>PDF</span>
                    <Download className="h-3.5 w-3.5" />
                  </>
                ) : (
                  <>
                    <span>Open</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </>
                )}
              </span>
            </div>
          );

          if (item.internal) {
            return (
              <li key={item.href + item.title}>
                <Link to={item.href}>{content}</Link>
              </li>
            );
          }

          return (
            <li key={item.href + item.title}>
              <a
                href={item.href}
                target="_blank"
                rel="noreferrer"
                download={item.download || undefined}
              >
                {content}
              </a>
            </li>
          );
        })}
      </ul>

      {caption && (
        <figcaption className="mt-4 pt-3 border-t border-ink/5 text-xs text-ink-light leading-relaxed">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
