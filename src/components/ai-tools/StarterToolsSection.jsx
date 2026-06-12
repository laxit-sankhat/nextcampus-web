import {
  BookOpenText,
  Bot,
  ExternalLink,
  LayoutDashboard,
  Palette,
  Search,
} from 'lucide-react'
import { motion } from 'framer-motion'
import SectionHeader from '../ui/SectionHeader'

const starterTools = [
  {
    name: 'ChatGPT',
    bestFor: 'Brainstorming, explanations, study help, writing support',
    useCase:
      'Turn confusing topics into simple explanations and create study plans.',
    category: 'Study companion',
    icon: Bot,
    accent: 'from-blue-500 to-indigo-600',
  },
  {
    name: 'Perplexity',
    bestFor: 'AI-powered research',
    useCase: 'Quickly research topics with source-backed answers.',
    category: 'Research',
    icon: Search,
    accent: 'from-cyan-500 to-blue-600',
  },
  {
    name: 'NotebookLM',
    bestFor: 'Learning from your own notes and PDFs',
    useCase: 'Upload study material and ask questions from your documents.',
    category: 'Study material',
    icon: BookOpenText,
    accent: 'from-indigo-500 to-purple-600',
  },
  {
    name: 'Canva',
    bestFor: 'Presentations and design',
    useCase: 'Create clean presentations, resumes, posters, and study visuals.',
    category: 'Create',
    icon: Palette,
    accent: 'from-purple-500 to-fuchsia-600',
  },
  {
    name: 'Notion',
    bestFor: 'Organizing study and projects',
    useCase:
      'Track classes, tasks, goals, projects, and resources in one workspace.',
    category: 'Organize',
    icon: LayoutDashboard,
    accent: 'from-slate-700 to-indigo-700',
  },
]

function StarterToolCard({ tool, index }) {
  const Icon = tool.icon

  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.42, delay: index * 0.06 }}
      className={`group relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-5 shadow-lg shadow-slate-200/40 transition hover:-translate-y-1 hover:border-purple-200 hover:shadow-xl hover:shadow-purple-100/50 sm:p-7 ${
        index < 2 ? 'lg:col-span-3' : 'lg:col-span-2'
      }`}
    >
      <div
        className={`absolute -right-16 -top-16 h-36 w-36 rounded-full bg-gradient-to-br ${tool.accent} opacity-10 blur-2xl transition group-hover:opacity-20`}
      />
      <div className="relative">
        <div className="flex items-start justify-between gap-4">
          <span
            className={`flex h-13 w-13 items-center justify-center rounded-2xl bg-gradient-to-br ${tool.accent} text-white shadow-lg`}
          >
            <Icon size={23} />
          </span>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
            {tool.category}
          </span>
        </div>
        <h3 className="mt-5 text-xl font-bold text-slate-950 sm:mt-6">{tool.name}</h3>
        <p className="mt-3 text-sm font-semibold leading-6 text-slate-700">
          Best for:{' '}
          <span className="font-normal text-slate-600">{tool.bestFor}</span>
        </p>
        <div className="mt-4 rounded-2xl bg-slate-50 p-4 sm:mt-5">
          <p className="text-xs font-bold uppercase tracking-wider text-brand-purple">
            Try this
          </p>
          <p className="mt-2 text-sm leading-6 text-slate-600">{tool.useCase}</p>
        </div>
        <div className="mt-4 flex items-start gap-2 text-xs font-semibold leading-5 text-slate-400 sm:mt-5">
          <ExternalLink size={14} />
          Explore the tool directly when you are ready
        </div>
      </div>
    </motion.article>
  )
}

function StarterToolsSection() {
  return (
    <section
      id="starter-tools"
      className="scroll-mt-24 bg-white py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionHeader
          eyebrow="A simple student AI stack"
          title="Start with these 5 tools first"
          description="Don’t try every AI tool at once. Start with a simple stack that helps you study, research, create, and stay organized."
        />
        <div className="mt-9 grid gap-4 sm:mt-12 sm:gap-6 md:grid-cols-2 lg:grid-cols-6">
          {starterTools.map((tool, index) => (
            <StarterToolCard key={tool.name} tool={tool} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default StarterToolsSection
