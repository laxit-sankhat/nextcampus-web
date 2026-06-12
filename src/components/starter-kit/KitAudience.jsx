import { CheckCircle2, Users } from 'lucide-react'
import { motion } from 'framer-motion'
import SectionHeader from '../ui/SectionHeader'

const audiences = [
  'College students',
  'Beginners using AI',
  'Students who want better productivity',
  'Students exploring online income ideas',
  'Students preparing for careers',
  'Students who feel overwhelmed by too many tools',
]

function KitAudience() {
  return (
    <section className="py-14 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-9 px-4 sm:gap-12 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <span className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 text-white shadow-lg shadow-purple-500/20">
            <Users size={25} />
          </span>
          <SectionHeader
            align="left"
            eyebrow="Made with students in mind"
            title="This kit is for you if..."
            description="You want a clear, beginner-friendly place to start without sorting through endless tools and exaggerated advice."
          />
        </motion.div>
        <div className="grid gap-4 sm:grid-cols-2">
          {audiences.map((audience, index) => (
            <motion.div
              key={audience}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
              className="flex items-start gap-3 rounded-3xl border border-slate-200/80 bg-white/85 p-5 shadow-lg shadow-slate-200/40 backdrop-blur transition hover:-translate-y-1 hover:border-purple-200 hover:shadow-xl hover:shadow-purple-100/50"
            >
              <CheckCircle2
                size={19}
                className="mt-0.5 shrink-0 text-brand-purple"
              />
              <p className="text-sm font-medium leading-6 text-slate-700">
                {audience}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default KitAudience
