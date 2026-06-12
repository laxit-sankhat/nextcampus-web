import {
  Bot,
  Lightbulb,
  Map,
  MessageSquareText,
  TimerReset,
} from 'lucide-react'
import { motion } from 'framer-motion'
import SectionHeader from '../ui/SectionHeader'

const contents = [
  {
    title: 'AI Tools Library',
    description:
      'Discover tools for studying, research, writing, presentations, productivity, coding, and content creation.',
    icon: Bot,
  },
  {
    title: 'ChatGPT Prompt Pack',
    description:
      'Copy-paste prompts for studying, summarizing, writing, productivity, resume improvement, and career planning.',
    icon: MessageSquareText,
  },
  {
    title: 'AI Side Hustle Ideas',
    description:
      'Beginner-friendly ideas students can explore without fake income promises.',
    icon: Lightbulb,
  },
  {
    title: 'Productivity Workflow',
    description:
      'A simple system using AI, planning, and focused work sessions.',
    icon: TimerReset,
  },
  {
    title: 'Career & Skill Roadmaps',
    description:
      'Beginner roadmaps to help students build practical future-ready skills.',
    icon: Map,
  },
]

function KitContents() {
  return (
    <section className="bg-white py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionHeader
          eyebrow="One focused resource pack"
          title="What’s inside the kit?"
          description="A practical starting point for using AI, working more effectively, and building useful skills."
        />
        <div className="mt-9 grid gap-4 sm:mt-12 sm:gap-6 md:grid-cols-2 lg:grid-cols-6">
          {contents.map((item, index) => {
            const Icon = item.icon
            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.42, delay: index * 0.06 }}
                className={`rounded-3xl border border-slate-200/80 bg-slate-50/60 p-6 shadow-lg shadow-slate-200/40 transition hover:-translate-y-1 hover:border-purple-200 hover:bg-white hover:shadow-xl hover:shadow-purple-100/50 sm:p-7 ${
                  index < 3 ? 'lg:col-span-2' : 'lg:col-span-3'
                }`}
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-100 to-purple-100 text-brand-purple">
                  <Icon size={23} />
                </span>
                <h3 className="mt-6 text-lg font-semibold text-slate-950">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {item.description}
                </p>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default KitContents
