import { ArrowDown, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'
import Button from '../ui/Button'

const trustPoints = [
  'Curated for students',
  'Beginner-friendly',
  'Practical use cases',
]

function AIToolsHero() {
  return (
    <section className="relative isolate">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_10%,rgba(96,165,250,0.2),transparent_32%),radial-gradient(circle_at_80%_15%,rgba(192,132,252,0.22),transparent_34%)]" />
      <div className="mx-auto max-w-7xl px-4 pb-14 pt-10 text-center sm:px-8 sm:pb-20 sm:pt-20 lg:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="mx-auto max-w-4xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-4 py-2 text-sm font-semibold text-blue-700 shadow-sm backdrop-blur">
            <Sparkles size={15} />
            AI tools for students
          </span>
          <h1 className="mt-5 text-[2.35rem] font-bold leading-[1.12] tracking-[-0.04em] text-slate-950 sm:mt-6 sm:text-6xl sm:leading-[1.08] lg:text-7xl">
            Best{' '}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              AI Tools
            </span>{' '}
            for Students
          </h1>
          <p className="mx-auto mt-5 max-w-3xl text-base leading-7 text-slate-600 sm:mt-6 sm:text-lg sm:leading-8">
            Explore useful AI tools for studying, writing, research,
            productivity, presentations, career growth, and content creation.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:mt-8 sm:flex-row">
            <Button
              href="https://nextcampus.kit.com/a29301e90e"
              className="w-full px-7 py-3.5 sm:w-auto"
            >
              Get the Free AI Starter Kit
              <ArrowRight size={17} />
            </Button>
            <a
              href="#starter-tools"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-3.5 text-sm font-semibold text-slate-700 shadow-sm hover:-translate-y-0.5 hover:border-blue-300 hover:text-brand-blue hover:shadow-md sm:w-auto"
            >
              Explore starter tools
              <ArrowDown size={17} />
            </a>
          </div>
          <div className="mt-7 grid gap-2.5 text-left sm:mt-8 sm:flex sm:flex-wrap sm:justify-center sm:gap-x-5 sm:gap-y-3 sm:text-center">
            {trustPoints.map((point) => (
              <span
                key={point}
                className="inline-flex items-center gap-2 text-sm font-medium text-slate-600"
              >
                <CheckCircle2 size={16} className="text-brand-purple" />
                {point}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default AIToolsHero
