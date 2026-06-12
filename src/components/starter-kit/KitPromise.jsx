import { ShieldCheck, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'

function KitPromise() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-16">
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden rounded-[2rem] border border-white bg-gradient-to-br from-slate-950 via-indigo-950 to-purple-950 px-6 py-14 text-white shadow-2xl shadow-indigo-300/30 sm:px-12"
      >
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-blue-500/25 blur-3xl" />
        <div className="absolute -bottom-24 left-8 h-64 w-64 rounded-full bg-purple-500/25 blur-3xl" />
        <div className="relative mx-auto max-w-3xl text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-blue-200 backdrop-blur">
            <ShieldCheck size={26} />
          </span>
          <p className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-blue-200">
            <Sparkles size={14} />
            The NextCampus promise
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            No hype. No fake promises. Just practical starting points.
          </h2>
          <p className="mt-5 leading-8 text-slate-200">
            NextCampus does not promise overnight income or shortcuts. This
            starter kit gives students practical tools, prompts, ideas, and
            roadmaps to start learning, building, and improving step by step.
          </p>
        </div>
      </motion.div>
    </section>
  )
}

export default KitPromise
