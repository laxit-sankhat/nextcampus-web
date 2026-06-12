import {
  Boxes,
  Globe2,
  Mail,
  MessagesSquare,
  PackageOpen,
  Users,
} from 'lucide-react'
import { motion } from 'framer-motion'
import SectionHeader from '../ui/SectionHeader'

const roadmap = [
  { title: 'Website', description: 'A home for practical student resources.', icon: Globe2 },
  { title: 'Newsletter', description: 'Focused ideas worth opening and using.', icon: Mail },
  { title: 'Email list', description: 'A direct connection with growing students.', icon: MessagesSquare },
  { title: 'Digital products', description: 'Useful guides, templates, and toolkits.', icon: PackageOpen },
  { title: 'Community', description: 'A place for students to learn together.', icon: Users },
  { title: 'Future student platform', description: 'A broader hub for learning, earning, and growth.', icon: Boxes },
]

function VisionRoadmapSection() {
  return (
    <section className="py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionHeader
          eyebrow="The bigger picture"
          title="Where NextCampus is going"
          description="NextCampus is starting with clear, practical resources and growing toward a connected student platform."
        />
        <div className="relative mt-9 grid gap-4 sm:mt-14 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
          <div className="absolute left-[16%] right-[16%] top-8 hidden h-px bg-gradient-to-r from-blue-200 via-purple-300 to-blue-200 lg:block" />
          {roadmap.map((item, index) => {
            const Icon = item.icon
            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="relative rounded-3xl border border-slate-200/80 bg-white p-5 shadow-lg shadow-slate-200/40 transition hover:-translate-y-1 hover:border-purple-200 hover:shadow-xl hover:shadow-purple-100/50 sm:p-6"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 text-white shadow-lg shadow-purple-500/20">
                    <Icon size={21} />
                  </span>
                  <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mt-5 font-semibold text-slate-950">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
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

export default VisionRoadmapSection
