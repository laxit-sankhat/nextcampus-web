import { Focus, ShieldCheck, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'

function WhySection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-8 sm:py-20 lg:py-24">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55 }}
        className="relative overflow-hidden rounded-[2rem] border border-white bg-gradient-to-br from-slate-950 via-indigo-950 to-purple-950 px-6 py-14 text-white shadow-2xl shadow-indigo-300/30 sm:px-12 lg:px-16"
      >
        <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-blue-500/25 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-purple-500/25 blur-3xl" />
        <div className="relative grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold text-blue-100 backdrop-blur">
              <Sparkles size={15} />
              Why NextCampus exists
            </span>
            <h2 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">
              Less noise. More useful next steps.
            </h2>
          </div>
          <div>
            <p className="text-lg leading-8 text-slate-200">
              Students are overwhelmed by too many tools, random advice, and
              unrealistic income claims. NextCampus simplifies AI,
              productivity, skills, and side hustles into practical
              student-friendly resources.
            </p>
            <div className="mt-7 flex flex-wrap gap-3 text-sm text-blue-100">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2">
                <Focus size={16} />
                Curated for clarity
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2">
                <ShieldCheck size={16} />
                Practical, realistic guidance
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

export default WhySection
