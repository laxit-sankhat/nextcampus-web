import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'
import { lazy, Suspense } from 'react'
import { Link } from 'react-router-dom'
import Button from '../ui/Button'

const HeroScene = lazy(() => import('../3d/HeroScene'))

const stats = [
  '27k+ Pinterest monthly views',
  '163+ resources shared',
  'Free starter kit available',
]

function HeroSection() {
  return (
    <section className="relative isolate">
      <div className="absolute inset-x-0 top-0 -z-10 h-[42rem] bg-[radial-gradient(circle_at_20%_20%,rgba(96,165,250,0.18),transparent_35%),radial-gradient(circle_at_80%_20%,rgba(192,132,252,0.2),transparent_35%)]" />
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-14 pt-10 sm:gap-12 sm:px-8 sm:pb-20 sm:pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-4 py-2 text-xs font-semibold text-blue-700 shadow-sm backdrop-blur sm:text-sm">
            <Sparkles size={15} />
            Free AI resources for modern students
          </div>

          <h1 className="mt-5 text-[2.35rem] font-bold leading-[1.12] tracking-[-0.04em] text-slate-950 sm:mt-6 sm:text-6xl sm:leading-[1.08] lg:text-[4rem]">
            AI Tools, Side Hustles &amp;{' '}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Productivity Resources
            </span>{' '}
            for Students
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:mt-6 sm:text-lg sm:leading-8">
            NextCampus helps students discover useful AI tools, learn smarter
            workflows, explore beginner-friendly side hustles, and build skills
            for the future.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row">
            <Button
              href="https://nextcampus.kit.com/a29301e90e"
              className="w-full px-6 py-3.5 sm:w-auto"
            >
              Get Free Student AI Starter Kit
              <ArrowRight size={17} />
            </Button>
            <Link
              to="/ai-tools"
              className="inline-flex w-full items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 shadow-sm hover:-translate-y-0.5 hover:border-blue-300 hover:text-brand-blue hover:shadow-md sm:w-auto"
            >
              Explore AI Tools
            </Link>
          </div>

          <div className="mt-7 grid gap-2.5 sm:mt-8 sm:flex sm:flex-wrap sm:gap-x-5 sm:gap-y-3">
            {stats.map((stat) => (
              <span
                key={stat}
                className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 sm:text-sm"
              >
                <CheckCircle2 size={16} className="text-brand-purple" />
                {stat}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.12 }}
          className="relative mx-auto w-full max-w-xl"
        >
          <div className="absolute -inset-8 -z-10 rounded-full bg-gradient-to-r from-blue-400/25 to-purple-500/25 blur-3xl" />
          <div className="relative h-[19rem] overflow-hidden rounded-[1.75rem] border border-white/80 bg-white/55 shadow-2xl shadow-indigo-300/30 backdrop-blur-xl sm:h-[30rem] sm:rounded-[2rem]">
            <div className="absolute left-5 top-5 z-10 flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-red-300" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
            </div>
            <div className="absolute inset-x-3 bottom-3 z-10 rounded-2xl border border-white/80 bg-white/75 p-3 shadow-lg backdrop-blur sm:inset-x-5 sm:bottom-5 sm:p-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-brand-purple">
                    NEXTCAMPUS AI WORKSPACE
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-800">
                    Learn smarter. Build what matters.
                  </p>
                </div>
                <Sparkles className="shrink-0 text-brand-purple" size={20} />
              </div>
            </div>
            <Suspense
              fallback={
                <div className="flex h-full items-center justify-center">
                  <div className="h-40 w-40 rotate-12 rounded-[2.5rem] bg-gradient-to-br from-blue-500 to-purple-600 shadow-2xl shadow-purple-500/40" />
                </div>
              }
            >
              <HeroScene />
            </Suspense>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default HeroSection
