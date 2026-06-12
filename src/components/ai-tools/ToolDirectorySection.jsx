import {
  BookOpenText,
  BriefcaseBusiness,
  CalendarCheck,
  Palette,
  PenLine,
} from 'lucide-react'
import { motion } from 'framer-motion'
import tools from '../../data/tools'
import SectionHeader from '../ui/SectionHeader'
import ToolCard from '../ui/ToolCard'

const categories = [
  { name: 'Study & Research', icon: BookOpenText },
  { name: 'Writing & Editing', icon: PenLine },
  { name: 'Presentations & Design', icon: Palette },
  { name: 'Productivity & Planning', icon: CalendarCheck },
  { name: 'Career & Resume', icon: BriefcaseBusiness },
]

function ToolDirectorySection() {
  return (
    <section className="py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionHeader
          eyebrow="Find the right fit"
          title="Explore AI tools by student need"
          description="Browse a focused collection based on what you want to accomplish, not what happens to be trending."
        />

        <div className="mt-9 space-y-10 sm:mt-12 sm:space-y-14">
          {categories.map((category, categoryIndex) => {
            const Icon = category.icon
            const categoryTools = tools.filter(
              (tool) => tool.category === category.name,
            )

            return (
              <section
                key={category.name}
                aria-labelledby={`category-${categoryIndex}`}
              >
                <motion.div
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.4 }}
                  className="mb-6 flex items-center gap-3"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-100 to-purple-100 text-brand-purple">
                    <Icon size={21} />
                  </span>
                  <div>
                    <h3
                      id={`category-${categoryIndex}`}
                      className="text-xl font-bold text-slate-950"
                    >
                      {category.name}
                    </h3>
                    <p className="text-sm text-slate-500">
                      {categoryTools.length} tools to explore
                    </p>
                  </div>
                </motion.div>

                <div className="grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {categoryTools.map((tool, index) => (
                    <motion.div
                      key={tool.name}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{ duration: 0.38, delay: index * 0.05 }}
                    >
                      <ToolCard {...tool} learnMoreUrl="#" />
                    </motion.div>
                  ))}
                </div>
              </section>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default ToolDirectorySection
