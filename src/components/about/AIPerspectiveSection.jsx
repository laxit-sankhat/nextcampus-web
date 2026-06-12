import { BrainCircuit, CheckCircle2, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'

const benefits = [
  'Study and research with more clarity',
  'Organize work and plan careers',
  'Learn practical skills more effectively',
]

function AIPerspectiveSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-8 sm:py-20 lg:py-24">
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-slate-950 via-indigo-950 to-purple-950 px-5 py-10 text-white shadow-2xl shadow-indigo-300/30 sm:rounded-[2rem] sm:px-12 sm:py-14 lg:px-16"
      >
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-blue-500/25 blur-3xl" />
        <div className="absolute -bottom-24 left-0 h-64 w-64 rounded-full bg-purple-500/25 blur-3xl" />
        <div className="relative grid gap-7 sm:gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold text-blue-100 backdrop-blur">
              <Sparkles size={15} />
              A useful support system
            </span>
            <h2 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">
              Why AI matters for students
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-200">
              AI can help students study faster, research better, write more
              clearly, organize work, plan careers, and learn new skills. But AI
              should support learning, not replace effort.
            </p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur">
            <BrainCircuit size={26} className="text-blue-200" />
            <p className="mt-4 font-semibold text-white">
              AI works best when paired with:
            </p>
            <div className="mt-5 space-y-4">
              {benefits.map((benefit) => (
                <p
                  key={benefit}
                  className="flex items-start gap-3 text-sm leading-6 text-slate-200"
                >
                  <CheckCircle2
                    size={17}
                    className="mt-1 shrink-0 text-cyan-300"
                  />
                  {benefit}
                </p>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

export default AIPerspectiveSection
