import {
  Bot,
  BriefcaseBusiness,
  ChevronRight,
  GraduationCap,
  ListChecks,
  MessageSquareText,
  TimerReset,
} from 'lucide-react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import SectionHeader from '../ui/SectionHeader'

const categories = [
  { title: 'AI Tools for Students', to: '/ai-tools', icon: Bot },
  { title: 'ChatGPT Prompts', to: '/starter-kit', icon: MessageSquareText },
  { title: 'Study Tips', to: '/starter-kit', icon: GraduationCap },
  { title: 'Productivity Systems', to: '/starter-kit', icon: ListChecks },
  { title: 'Side Hustle Ideas', to: '/starter-kit', icon: BriefcaseBusiness },
  { title: 'Career Growth', to: '/starter-kit', icon: TimerReset },
]

function CategoriesSection() {
  return (
    <section className="bg-white py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionHeader
          eyebrow="Explore NextCampus"
          title="Popular categories"
          description="Find practical resources for the part of student life you want to improve next."
        />
        <div className="mt-9 grid gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {categories.map((category, index) => {
            const Icon = category.icon
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <Link
                  to={category.to}
                  className="group flex items-center gap-4 rounded-3xl border border-slate-200/80 bg-slate-50/70 p-5 shadow-sm transition hover:-translate-y-1 hover:border-purple-200 hover:bg-white hover:shadow-xl hover:shadow-purple-100/50"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-100 to-purple-100 text-brand-purple">
                    <Icon size={22} />
                  </span>
                  <span className="font-semibold text-slate-800">{category.title}</span>
                  <ChevronRight
                    size={19}
                    className="ml-auto text-slate-400 transition group-hover:translate-x-1 group-hover:text-brand-purple"
                  />
                </Link>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default CategoriesSection
