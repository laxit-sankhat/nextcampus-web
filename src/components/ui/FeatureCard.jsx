function FeatureCard({ icon, title, description, className = '' }) {
  return (
    <article
      className={`rounded-3xl border border-slate-200/80 bg-white/85 p-6 shadow-lg shadow-slate-200/40 backdrop-blur transition hover:-translate-y-1 hover:border-purple-200 hover:shadow-xl hover:shadow-purple-100/50 sm:p-7 ${className}`}
    >
      {icon && (
        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-50 to-purple-100 text-brand-purple">
          {icon}
        </div>
      )}
      <h3 className="text-lg font-semibold text-slate-950">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
    </article>
  )
}

export default FeatureCard
