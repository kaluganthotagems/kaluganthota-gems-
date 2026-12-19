import { managingDirectors, type Author } from "../data/articles";

interface AuthorInfoProps {
  author: Author;
}

export function AuthorInfo({ author }: AuthorInfoProps) {
  return (
    <div className="mt-20 border-t border-ink/10 pt-12">
      <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start sm:gap-8">
        <div className="flex -space-x-3 shrink-0">
          {managingDirectors.map((director) =>
            director.avatar ? (
              <img
                key={director.name}
                src={director.avatar}
                alt={`${director.name}, ${director.role} at ${author.company}`}
                referrerPolicy="no-referrer"
                className="h-20 w-20 rounded-full object-cover object-top ring-2 ring-paper"
              />
            ) : (
              <div
                key={director.name}
                role="img"
                aria-label={`${director.name}, ${director.role} at ${author.company}`}
                className="h-20 w-20 rounded-full bg-gradient-to-br from-[#0F2A6B] to-[#0A1D4D] text-paper ring-2 ring-paper flex items-center justify-center font-serif text-xl font-medium"
              >
                {director.initials}
              </div>
            )
          )}
        </div>

        <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
          <h3 className="font-serif text-2xl font-medium tracking-tight text-ink">
            {author.company} Leadership
          </h3>
          <p className="mt-1 text-xs text-ink-light">
            {managingDirectors.map((d) => d.name).join(" & ")} · Managing Directors · {author.location}
          </p>
          <p className="mt-3 max-w-lg text-sm sm:text-base text-ink-light leading-relaxed">
            {author.bio}
          </p>
          <div className="mt-4 flex flex-wrap justify-center sm:justify-start gap-x-5 gap-y-2 text-sm font-medium text-ink-light">
            <a href={`mailto:${author.email}`} className="hover:text-accent transition-colors">
              {author.email}
            </a>
            <a href={`mailto:${author.salesEmail}`} className="hover:text-accent transition-colors">
              {author.salesEmail}
            </a>
            <a href={author.whatsappHref} target="_blank" rel="noreferrer" className="hover:text-accent transition-colors tabular-nums">
              {author.phone}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
