function Button({ children, href, className = '', variant = 'primary', ...props }) {
  const variants = {
    primary:
      'bg-gradient-to-r from-brand-blue to-brand-purple text-white shadow-lg shadow-blue-500/20 hover:shadow-xl hover:shadow-purple-500/25',
    light: 'bg-white text-brand-purple shadow-lg shadow-slate-950/10 hover:bg-blue-50',
  }
  const styles = `inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-brand-purple focus:ring-offset-2 ${variants[variant]} ${className}`

  if (href) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={styles} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button type="button" className={styles} {...props}>
      {children}
    </button>
  )
}

export default Button
