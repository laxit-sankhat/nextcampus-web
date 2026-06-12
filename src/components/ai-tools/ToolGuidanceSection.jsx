import {
  BadgeDollarSign,
  Focus,
  Lightbulb,
  Repeat2,
  TimerReset,
  TriangleAlert,
} from 'lucide-react'
import { motion } from 'framer-motion'
import SectionHeader from '../ui/SectionHeader'

const considerations = [
  { label: 'Your current problem', icon: Lightbulb },
  { label: 'Your study workflow', icon: Repeat2 },
  { label: 'Your budget', icon: BadgeDollarSign },
  { label: 'How often you will actually use the tool', icon: Focus },
  { label: 'Whether it saves time or creates distraction', icon: TimerReset },
]

function ToolGuidanceSection() {
  return (
    <section className="bg-white py-14 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-9 px-4 sm:gap-12 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <SectionHeader
            align="left"
            eyebrow="Choose with intention"
            title="How to choose AI tools wisely"
            description="The best tool is not the one with the most features. It is the one that solves a real problem and fits naturally into how you already work."
          />
          <div className="mt-8 flex gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-5">
            <TriangleAlert
              size={21}
              className="mt-0.5 shrink-0 text-amber-600"
            />
            <p className="text-sm font-medium leading-6 text-amber-950">
              More tools does not mean more productivity. A simple stack used
              consistently is better than trying every new app.
            </p>
          </div>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2">
          {considerations.map((item, index) => {
            const Icon = item.icon
            return (
              <motion.article
                key={item.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.36, delay: index * 0.05 }}
                className={`rounded-3xl border border-slate-200/80 bg-slate-50/70 p-5 shadow-sm transition hover:-translate-y-1 hover:border-purple-200 hover:bg-white hover:shadow-lg ${
                  index === considerations.length - 1 ? 'sm:col-span-2' : ''
                }`}
              >
                <Icon size={20} className="text-brand-purple" />
                <p className="mt-4 text-sm font-semibold leading-6 text-slate-700">
                  {item.label}
                </p>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default ToolGuidanceSection
