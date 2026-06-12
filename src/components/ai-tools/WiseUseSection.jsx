import { BrainCircuit } from 'lucide-react'
import { motion } from 'framer-motion'

function WiseUseSection() {
  return (
    <section className="bg-white py-14 sm:py-20 lg:py-24">
      <motion.article
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-4xl px-4 sm:px-8"
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-100 to-purple-100 text-brand-purple">
          <BrainCircuit size={23} />
        </span>
        <h2 className="mt-6 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
          How students can use AI tools wisely
        </h2>
        <div className="mt-6 space-y-5 text-base leading-8 text-slate-600">
          <p>
            AI tools can help students understand difficult topics, research
            ideas, improve writing, organize work, and prepare for future
            careers. Used thoughtfully, they can make useful tasks faster and
            help students spend more time practicing what matters.
          </p>
          <p>
            These tools work best as support, not as replacements for learning.
            Students should review AI-generated information, check sources, and
            make sure the final work reflects their own understanding and honest
            effort.
          </p>
          <p>
            The strongest results come from combining a small set of useful AI
            tools with clear goals, consistent practice, and good judgment.
          </p>
        </div>
      </motion.article>
    </section>
  )
}

export default WiseUseSection
