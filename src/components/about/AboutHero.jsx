import { ArrowRight, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'
import Button from '../ui/Button'

function AboutHero() {
  return (
    <section className="relative isolate">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_15%,rgba(96,165,250,0.2),transparent_34%),radial-gradient(circle_at_80%_15%,rgba(192,132,252,0.22),transparent_34%)]" />
      <div className="mx-auto max-w-7xl px-4 pb-14 pt-10 text-center sm:px-8 sm:pb-20 sm:pt-20 lg:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="mx-auto max-w-4xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-4 py-2 text-sm font-semibold text-blue-700 shadow-sm backdrop-blur">
            <Sparkles size={15} />
            Our mission
          </span>
          <h1 className="mt-5 text-[2.35rem] font-bold leading-[1.12] tracking-[-0.04em] text-slate-950 sm:mt-6 sm:text-6xl sm:leading-[1.08] lg:text-7xl">
            Building the modern student’s{' '}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              growth hub
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-3xl text-base leading-7 text-slate-600 sm:mt-6 sm:text-lg sm:leading-8">
            NextCampus helps students use AI, build practical skills, improve
            productivity, explore realistic side hustles, and grow their careers
            with confidence.
          </p>
          <Button
            href="https://nextcampus.kit.com/a29301e90e"
            className="mt-7 w-full px-7 py-3.5 sm:mt-8 sm:w-auto"
          >
            Get Free Student AI Starter Kit
            <ArrowRight size={17} />
          </Button>
        </motion.div>
      </div>
    </section>
  )
}

export default AboutHero
