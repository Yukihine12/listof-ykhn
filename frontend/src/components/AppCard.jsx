import Markdown from 'react-markdown';
import { ArrowUpRight } from 'lucide-react';

export default function AppCard({ app }) {
  return (
    <article className="relative rounded-2xl border border-ink/10 bg-panel/70 p-5 transition hover:-translate-y-0.5 hover:border-accent motion-reduce:transform-none">
      {/* Stretched link: whole card is clickable without nesting note links inside it. */}
      <a href={app.url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${app.name} in a new tab`}
        className="absolute inset-0 rounded-2xl focus-visible:outline-2 focus-visible:outline-accent" />
      <div className="mb-3 flex items-center gap-3">
        <img src={app.logo} alt="" className="size-11 object-contain"
          onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = '/logos/default.svg'; }} />
        <h2 className="min-w-0 flex-1 text-lg font-bold break-words">{app.name}</h2>
        <ArrowUpRight aria-hidden className="size-5 text-accent" />
      </div>
      <div className="notes">
        <Markdown skipHtml disallowedElements={['img']}
          components={{ a: ({ node, ...props }) => <a {...props} target="_blank" rel="noopener noreferrer" /> }}>
          {app.notes}
        </Markdown>
      </div>
    </article>
  );
}
