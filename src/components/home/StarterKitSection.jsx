import {
  ArrowRight,
  Bot,
  Lightbulb,
  Map,
  MessageSquareText,
  TimerReset,
} from 'lucide-react'
import { motion } from 'framer-motion'
import Button from '../ui/Button'
import SectionHeader from '../ui/SectionHeader'

const kitItems = [
  { title: '50 AI Tools', description: 'A curated shortcut to useful tools.', icon: Bot },
  {
    title: '25 ChatGPT Prompts',
    description: 'Ready-to-use prompts for study and work.',
    icon: MessageSquareText,
  },
  {
    title: '10 AI Side Hustle Ideas',
    description: 'Realistic ideas designed for beginners.',
    icon: Lightbulb,
  },
  {
    title: 'Career & Skill Roadmaps',
    description: 'Clear paths for building future-ready skills.',
    icon: Map,
  },
  {
    title: 'Productivity Resources',
    description: 'Simple systems to make your time count.',
    icon: TimerReset,
  },
]

function StarterKitSection() {
  return (
    <section className="relative py-14 sm:py-20 lg:py-24">
      <div className="absolute inset-x-0 top-24 -z-10 mx-auto h-96 max-w-4xl rounded-full bg-purple-200/30 blur-3xl" />
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionHeader
          eyebrow="A practical head start"
          title="What’s inside the free Student AI Starter Kit?"
          description="Skip the endless searching. Start with a focused collection built to help students use AI with purpose."
        />
        <div className="mt-9 grid gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-5 lg:grid-cols-5">
          {kitItems.map((item, index) => {
            const Icon = item.icon
            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-lg shadow-slate-200/40 transition hover:-translate-y-1 hover:border-purple-200 hover:shadow-xl hover:shadow-purple-100/50"
              >
                <Icon size={23} className="text-brand-purple" />
                <h3 className="mt-5 font-semibold text-slate-950">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {item.description}
                </p>
              </motion.article>
            )
          })}
        </div>
        <div className="mt-10 text-center">
          <Button href="https://nextcampus.kit.com/a29301e90e" className="px-7">
            Download Free Kit
            <ArrowRight size={17} />
          </Button>
        </div>
      </div>
    </section>
  )
}

export default StarterKitSection
