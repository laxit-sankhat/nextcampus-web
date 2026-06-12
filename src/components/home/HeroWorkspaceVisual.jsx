import {
  Bot,
  BriefcaseBusiness,
  CalendarCheck2,
  Check,
  Map,
  MessageSquareText,
  NotebookPen,
  Sparkles,
  TimerReset,
} from 'lucide-react'
import { motion } from 'framer-motion'

const kitFeatures = [
  { label: '50 AI Tools', icon: Bot },
  { label: '25 ChatGPT Prompts', icon: MessageSquareText },
  { label: '10 AI Side Hustle Ideas', icon: BriefcaseBusiness },
  { label: 'Career & Skill Roadmaps', icon: Map },
  { label: 'Productivity Resources', icon: TimerReset },
]

const floatingCards = [
  {
    label: 'AI Tools',
    detail: '50 curated tools',
    icon: Bot,
    className: 'left-2 top-14 sm:-left-4 sm:top-20',
  },
  {
    label: 'Study Planner',
    detail: 'Plan smarter',
    icon: CalendarCheck2,
    className: 'right-2 top-10 sm:-right-5 sm:top-24',
  },
  {
    label: 'Side Hustles',
    detail: 'Beginner ideas',
    icon: BriefcaseBusiness,
    className: 'bottom-12 left-3 sm:-left-5 sm:bottom-20',
  },
  {
    label: 'Career Roadmap',
    detail: 'Build useful skills',
    icon: Map,
    className: 'bottom-10 right-2 sm:-right-5 sm:bottom-20',
  },
  {
    label: 'Smart Notes',
    detail: 'Learn with clarity',
    icon: NotebookPen,
    className:
      'bottom-3 left-1/2 hidden -translate-x-1/2 sm:flex sm:bottom-5',
  },
]

function HeroWorkspaceVisual() {
  return (
    <div className="relative h-[23rem] overflow-hidden rounded-[1.75rem] border border-white/90 bg-gradient-to-br from-white/90 via-blue-50/80 to-purple-100/75 shadow-2xl shadow-indigo-300/30 sm:h-[32rem] sm:overflow-visible sm:rounded-[2rem]">
      <div className="absolute inset-0 overflow-hidden rounded-[inherit]">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.05)_1px,transparent_1px)] bg-[size:30px_30px] [mask-image:linear-gradient(to_bottom,black,transparent_88%)]" />
        <div className="absolute -left-16 top-4 h-52 w-52 rounded-full bg-blue-400/25 blur-3xl" />
        <div className="absolute -right-16 bottom-0 h-56 w-56 rounded-full bg-purple-500/25 blur-3xl" />
        <div className="absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-400/15 blur-3xl sm:h-72 sm:w-72" />
      </div>

      <motion.div
        animate={{ y: [0, -5, 0], rotate: [-5, -4.5, -5] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute left-[16%] top-[16%] h-[64%] w-[68%] rounded-[1.5rem] border border-white/80 bg-gradient-to-br from-blue-100/70 to-indigo-200/55 shadow-xl shadow-blue-300/20 sm:left-[17%] sm:top-[15%] sm:rounded-[2rem]"
      />
      <motion.div
        animate={{ y: [0, 5, 0], rotate: [5, 4.5, 5] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute left-[16%] top-[16%] h-[64%] w-[68%] rounded-[1.5rem] border border-white/80 bg-gradient-to-br from-purple-100/80 to-fuchsia-200/50 shadow-xl shadow-purple-300/20 sm:left-[17%] sm:top-[15%] sm:rounded-[2rem]"
      />

      <div className="absolute left-1/2 top-4 z-30 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/90 bg-white/75 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.16em] text-indigo-700 shadow-lg shadow-indigo-200/40 backdrop-blur-xl sm:top-5 sm:text-[10px]">
        <Sparkles size={12} />
        Free student resource
      </div>

      <motion.div
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute left-1/2 top-[13%] z-20 w-[68%] -translate-x-1/2 [perspective:1200px] sm:top-[12%] sm:w-[66%]"
      >
        <div className="relative overflow-hidden rounded-[1.45rem] border border-white/15 bg-gradient-to-br from-slate-950 via-indigo-950 to-purple-950 p-4 text-white shadow-[0_28px_70px_-20px_rgba(67,56,202,0.65)] [transform:rotateX(3deg)_rotateY(-3deg)] sm:rounded-[1.8rem] sm:p-6">
          <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-blue-500/25 blur-3xl" />
          <div className="absolute -bottom-20 -left-14 h-52 w-52 rounded-full bg-purple-500/25 blur-3xl" />
          <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.08),transparent_35%,rgba(168,85,247,0.08))]" />

          <div className="relative">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[8px] font-bold uppercase tracking-[0.18em] text-blue-200 sm:text-[10px]">
                <Sparkles size={12} />
                NextCampus
              </span>
              <span className="rounded-full border border-white/15 bg-white/10 px-2 py-1 text-[7px] font-semibold uppercase tracking-wider text-purple-100 sm:px-2.5 sm:text-[8px]">
                Free Edition
              </span>
            </div>

            <p className="mt-4 text-[8px] font-semibold uppercase tracking-[0.16em] text-indigo-200 sm:mt-6 sm:text-[10px]">
              The Ultimate
            </p>
            <h2 className="mt-1 text-xl font-bold leading-[1.05] tracking-tight sm:text-3xl">
              Student AI
              <br />
              Starter Kit
            </h2>
            <div className="mt-4 h-px bg-gradient-to-r from-blue-400/70 via-purple-400/40 to-transparent sm:mt-5" />

            <div className="mt-3 space-y-1.5 sm:mt-4 sm:space-y-2">
              {kitFeatures.map((feature, index) => {
                const Icon = feature.icon
                return (
                  <div
                    key={feature.label}
                    className={`flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.07] px-2 py-1.5 backdrop-blur sm:rounded-xl sm:px-2.5 sm:py-2 ${
                      index > 3 ? 'hidden sm:flex' : ''
                    }`}
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-white/10 text-purple-200 sm:h-6 sm:w-6">
                      <Icon size={11} className="sm:hidden" />
                      <Icon size={13} className="hidden sm:block" />
                    </span>
                    <span className="min-w-0 flex-1 truncate text-[8px] font-medium text-slate-100 sm:text-[10px]">
                      {feature.label}
                    </span>
                    <Check size={10} className="shrink-0 text-cyan-300 sm:hidden" />
                    <Check
                      size={12}
                      className="hidden shrink-0 text-cyan-300 sm:block"
                    />
                  </div>
                )
              })}
            </div>

            <div className="mt-3 flex items-center justify-between text-[7px] font-semibold uppercase tracking-wider text-blue-200/80 sm:mt-4 sm:text-[8px]">
              <span>Learn. Earn. Grow.</span>
              <span>Student-first</span>
            </div>
          </div>
        </div>
      </motion.div>

      {floatingCards.map((card, index) => {
        const Icon = card.icon
        return (
          <motion.div
            key={card.label}
            animate={{ y: [0, index % 2 ? 5 : -5, 0] }}
            transition={{
              duration: 5.5 + index * 0.45,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: index * 0.3,
            }}
            className={`absolute z-30 flex items-center gap-2 rounded-xl border border-white/90 bg-white/82 px-2 py-1.5 shadow-xl shadow-indigo-300/20 backdrop-blur-xl sm:gap-2.5 sm:px-3 sm:py-2 ${card.className}`}
          >
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-blue-100 to-purple-100 text-brand-purple sm:h-7 sm:w-7">
              <Icon size={13} />
            </span>
            <div className="hidden sm:block">
              <p className="text-[10px] font-semibold text-slate-800">
                {card.label}
              </p>
              <p className="text-[8px] text-slate-500">{card.detail}</p>
            </div>
          </motion.div>
        )
      })}

      <div className="absolute bottom-4 left-1/2 z-10 h-8 w-[48%] -translate-x-1/2 rounded-full bg-indigo-700/25 blur-xl sm:bottom-7 sm:h-12" />
    </div>
  )
}

export default HeroWorkspaceVisual
