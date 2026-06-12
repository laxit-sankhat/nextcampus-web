import { Code2, GraduationCap, Heart } from 'lucide-react'
import { motion } from 'framer-motion'

function FounderStorySection() {
  return (
    <section className="bg-white py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-8">
        <motion.article
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-[1.75rem] border border-slate-200 bg-slate-50/70 p-5 shadow-xl shadow-slate-200/50 sm:rounded-[2rem] sm:p-12"
        >
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-purple-200/35 blur-3xl" />
          <div className="relative grid gap-7 sm:gap-10 lg:grid-cols-[0.55fr_1.45fr] lg:items-center">
            <div className="rounded-3xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 p-5 text-white shadow-xl shadow-purple-500/20 sm:p-7">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 backdrop-blur">
                <GraduationCap size={24} />
              </span>
              <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-blue-100 sm:mt-8">
                Built from a student perspective
              </p>
              <p className="mt-3 text-xl font-semibold leading-8">
                Learning, testing, and simplifying what is actually useful.
              </p>
              <div className="mt-5 flex gap-3 text-blue-100 sm:mt-7">
                <Code2 size={19} />
                <Heart size={19} />
              </div>
            </div>
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-brand-purple">
                Founder story
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                Why NextCampus exists
              </h2>
              <div className="mt-5 space-y-4 text-base leading-7 text-slate-600 sm:mt-6 sm:space-y-5 sm:leading-8">
                <p>
                  I’m a Computer Engineering student building NextCampus because
                  students are surrounded by tools, trends, and advice, but
                  often don’t know what is actually useful.
                </p>
                <p>
                  NextCampus exists to make AI, productivity, skills, and side
                  hustles simpler, more practical, and more student-friendly.
                </p>
              </div>
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  )
}

export default FounderStorySection
