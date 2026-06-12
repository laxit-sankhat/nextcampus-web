import { ArrowUpRight } from 'lucide-react'

function ToolCard({
  name,
  category,
  bestFor,
  useCase,
  pricingBadge,
  learnMoreUrl,
}) {
  const content = (
    <>
      Learn More
      <ArrowUpRight size={16} />
    </>
  )

  return (
    <article className="flex h-full flex-col rounded-3xl border border-slate-200/80 bg-white p-5 shadow-lg shadow-slate-200/40 transition hover:-translate-y-1 hover:border-purple-200 hover:shadow-xl hover:shadow-purple-100/50 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <p className="text-xs font-bold uppercase tracking-wider text-brand-purple">
          {category}
        </p>
        <span className="shrink-0 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
          {pricingBadge}
        </span>
      </div>
      <h3 className="mt-4 text-lg font-semibold text-slate-950">{name}</h3>
      <p className="mt-3 text-sm font-semibold text-slate-700">
        Best for: <span className="font-normal text-slate-600">{bestFor}</span>
      </p>
      <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">{useCase}</p>
      {learnMoreUrl ? (
        <a
          href={learnMoreUrl}
          {...(learnMoreUrl.startsWith('#')
            ? {}
            : { target: '_blank', rel: 'noreferrer' })}
          className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue hover:text-brand-purple"
        >
          {content}
        </a>
      ) : (
        <button
          type="button"
          className="mt-5 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-brand-blue hover:text-brand-purple"
        >
          {content}
        </button>
      )}
    </article>
  )
}

export default ToolCard
