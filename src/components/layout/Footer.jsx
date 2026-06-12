import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const navigation = [
  { label: 'Home', to: '/' },
  { label: 'AI Tools', to: '/ai-tools' },
  { label: 'Starter Kit', to: '/starter-kit' },
  { label: 'About', to: '/about' },
]

function Footer() {
  return (
    <footer className="border-t border-slate-200/80 bg-white">
      <div className="mx-auto grid max-w-7xl gap-7 px-5 py-9 sm:gap-9 sm:px-8 sm:py-12 md:grid-cols-3">
        <div>
          <p className="bg-gradient-to-r from-brand-blue to-brand-purple bg-clip-text text-xl font-bold text-transparent">
            NextCampus
          </p>
          <p className="mt-2 font-semibold text-brand-purple">Learn. Earn. Grow.</p>
          <p className="mt-3 max-w-sm text-sm leading-6 text-slate-600">
            Helping students learn practical skills, use AI effectively, and
            build stronger careers.
          </p>
        </div>

        <div>
          <p className="font-semibold text-slate-950">Explore</p>
          <div className="mt-3 flex flex-row flex-wrap gap-x-5 gap-y-2 text-sm text-slate-600 sm:mt-4 md:flex-col md:gap-2.5">
            {navigation.map((item) => (
              <Link key={item.to} to={item.to} className="hover:text-brand-blue">
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <p className="font-semibold text-slate-950">Start growing</p>
          <a
            href="https://nextcampus.kit.com/a29301e90e"
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-brand-blue hover:bg-purple-50 hover:text-brand-purple sm:mt-4"
          >
            Get the free starter kit
            <ArrowUpRight size={15} />
          </a>
        </div>
      </div>

      <div className="border-t border-slate-200/80 px-5 py-4 text-center text-xs text-slate-500 sm:text-sm">
        &copy; {new Date().getFullYear()} NextCampus. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer
