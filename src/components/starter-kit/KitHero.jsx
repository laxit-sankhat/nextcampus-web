import {
  ArrowRight,
  Bot,
  Check,
  Lightbulb,
  Map,
  MessageSquareText,
  Sparkles,
  TimerReset,
} from 'lucide-react'
import { motion } from 'framer-motion'
import Button from '../ui/Button'

const kitItems = [
  { label: '50 AI Tools', icon: Bot },
  { label: '25 ChatGPT Prompts', icon: MessageSquareText },
  { label: '10 AI Side Hustle Ideas', icon: Lightbulb },
  { label: 'Career & Skill Roadmaps', icon: Map },
  { label: 'Productivity Resources', icon: TimerReset },
]

function ProductMockup() {
  return (
    <div className="relative mx-auto max-w-lg px-1 pb-5 sm:px-0 sm:pb-0">
      <div className="absolute -inset-8 -z-10 rounded-full bg-gradient-to-r from-blue-400/30 to-purple-500/30 blur-3xl" />
      <div className="rounded-[1.75rem] border border-white/80 bg-white/70 p-2.5 shadow-2xl shadow-indigo-300/40 backdrop-blur-xl sm:rotate-[-2deg] sm:rounded-[2rem] sm:p-3">
        <div className="relative overflow-hidden rounded-[1.4rem] bg-gradient-to-br from-slate-950 via-indigo-950 to-purple-950 p-5 text-white sm:rounded-[1.6rem] sm:p-9">
          <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-blue-500/25 blur-3xl" />
          <div className="absolute -bottom-20 -left-12 h-56 w-56 rounded-full bg-purple-500/25 blur-3xl" />
          <div className="relative">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-blue-200">
                <Sparkles size={15} />
                NextCampus
              </span>
              <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-purple-100">
                Free Edition
              </span>
            </div>
            <p className="mt-7 text-sm font-medium text-blue-200 sm:mt-10">
              Learn. Earn. Grow.
            </p>
            <h2 className="mt-2 max-w-sm text-2xl font-bold leading-tight tracking-tight sm:text-4xl">
              The Ultimate Student AI Starter Kit
            </h2>
            <div className="mt-6 space-y-2 sm:mt-8 sm:space-y-3">
              {kitItems.map((item) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.label}
                    className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/10 px-3 py-2.5 backdrop-blur sm:gap-3 sm:px-3.5 sm:py-3"
                  >
                    <Icon size={17} className="text-purple-200" />
                    <span className="text-sm font-medium text-slate-100">
                      {item.label}
                    </span>
                    <Check size={15} className="ml-auto text-cyan-300" />
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
      <div className="absolute -bottom-1 right-2 rotate-2 rounded-2xl border border-white bg-white/90 px-4 py-2.5 shadow-xl backdrop-blur sm:-bottom-5 sm:-right-8 sm:rotate-3 sm:px-5 sm:py-3">
        <p className="text-xs font-bold uppercase tracking-wider text-brand-purple">
          Student friendly
        </p>
        <p className="mt-0.5 text-sm font-semibold text-slate-800">
          Practical. Clear. No hype.
        </p>
      </div>
    </div>
  )
}

function KitHero() {
  return (
    <section className="relative isolate">
      <div className="absolute inset-x-0 top-0 -z-10 h-[48rem] bg-[radial-gradient(circle_at_15%_20%,rgba(96,165,250,0.2),transparent_35%),radial-gradient(circle_at_85%_20%,rgba(192,132,252,0.22),transparent_35%)]" />
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-14 pt-10 sm:gap-12 sm:px-8 sm:pb-20 sm:pt-20 lg:grid-cols-[1fr_0.9fr] lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-4 py-2 text-sm font-semibold text-blue-700 shadow-sm backdrop-blur">
            <Sparkles size={15} />
            Free resource for students
          </span>
          <h1 className="mt-5 text-[2.35rem] font-bold leading-[1.12] tracking-[-0.04em] text-slate-950 sm:mt-6 sm:text-6xl sm:leading-[1.08] lg:text-[4rem]">
            Get the Ultimate{' '}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Student AI Starter Kit
            </span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:mt-6 sm:text-lg sm:leading-8">
            A free resource pack with 50 AI tools, 25 ChatGPT prompts, 10 AI side
            hustle ideas, productivity resources, and beginner-friendly career
            roadmaps.
          </p>
          <Button
            href="https://nextcampus.kit.com/a29301e90e"
            className="mt-7 w-full px-7 py-3.5 sm:mt-8 sm:w-auto"
          >
            Get Free Starter Kit
            <ArrowRight size={17} />
          </Button>
          <p className="mt-4 text-xs font-medium leading-5 text-slate-500 sm:text-sm">
            Free download <span className="mx-1 text-purple-300">•</span> Built
            for students <span className="mx-1 text-purple-300">•</span> No fake
            income claims
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12 }}
        >
          <ProductMockup />
        </motion.div>
      </div>
    </section>
  )
}

export default KitHero
