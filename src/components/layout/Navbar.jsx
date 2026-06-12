import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import Button from '../ui/Button'

const navigation = [
  { label: 'Home', to: '/' },
  { label: 'AI Tools', to: '/ai-tools' },
  { label: 'Starter Kit', to: '/starter-kit' },
  { label: 'About', to: '/about' },
]

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 shadow-sm shadow-slate-200/30 backdrop-blur-xl">
      <nav
        className="mx-auto max-w-7xl px-4 py-3 sm:px-8 md:flex md:items-center md:justify-between md:gap-4 md:py-3.5"
        aria-label="Main navigation"
      >
        <div className="flex items-center justify-between gap-3">
          <NavLink
            to="/"
            onClick={() => setIsOpen(false)}
            className="bg-gradient-to-r from-brand-blue to-brand-purple bg-clip-text text-lg font-bold tracking-tight text-transparent sm:text-xl"
          >
            NextCampus
          </NavLink>

          <div className="flex items-center gap-2 md:hidden">
            <Button
              href="https://nextcampus.kit.com/a29301e90e"
              className="px-3.5 py-2 text-xs"
            >
              Get Free Kit
            </Button>
            <button
              type="button"
              onClick={() => setIsOpen((open) => !open)}
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
              aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm hover:border-purple-200 hover:text-brand-purple"
            >
              {isOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        <div className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
          {navigation.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `rounded-full px-2 py-1 ${
                  isActive
                    ? 'bg-purple-50 text-brand-purple'
                    : 'hover:bg-blue-50 hover:text-brand-blue'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden md:block">
          <Button href="https://nextcampus.kit.com/a29301e90e">
            Get Free Kit
          </Button>
        </div>

        {isOpen && (
          <div
            id="mobile-navigation"
            className="mt-3 rounded-2xl border border-slate-200/80 bg-white p-2 shadow-xl shadow-slate-200/60 md:hidden"
          >
            {navigation.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `flex rounded-xl px-4 py-2.5 text-sm font-medium ${
                    isActive
                      ? 'bg-purple-50 text-brand-purple'
                      : 'text-slate-600 hover:bg-blue-50 hover:text-brand-blue'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        )}
      </nav>
    </header>
  )
}

export default Navbar
