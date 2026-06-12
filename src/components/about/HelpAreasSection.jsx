import {
  Bot,
  BriefcaseBusiness,
  FolderHeart,
  Lightbulb,
  Map,
  MessageSquareText,
} from 'lucide-react'
import { motion } from 'framer-motion'
import FeatureCard from '../ui/FeatureCard'
import SectionHeader from '../ui/SectionHeader'

const areas = [
  {
    title: 'AI tools for students',
    description:
      'Curated tools that help with learning, research, creation, and everyday student work.',
    icon: Bot,
  },
  {
    title: 'ChatGPT prompts',
    description:
      'Practical prompts for studying, writing, planning, and building useful skills.',
    icon: MessageSquareText,
  },
  {
    title: 'Study and productivity systems',
    description:
      'Simple workflows that make it easier to focus, organize tasks, and make progress.',
    icon: FolderHeart,
  },
  {
    title: 'Beginner-friendly side hustle ideas',
    description:
      'Realistic starting points students can explore without exaggerated income promises.',
    icon: Lightbulb,
  },
  {
    title: 'Career and skill roadmaps',
    description:
      'Clear paths for learning practical skills and preparing for future opportunities.',
    icon: Map,
  },
  {
    title: 'Practical student resources',
    description:
      'Focused guides and templates designed to turn useful ideas into action.',
    icon: BriefcaseBusiness,
  },
]

function HelpAreasSection() {
  return (
    <section className="py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionHeader
          eyebrow="Useful by design"
          title="What NextCampus helps with"
          description="A growing library of practical resources for students who want to learn smarter and build with intention."
        />
        <div className="mt-9 grid gap-4 sm:mt-12 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {areas.map((area, index) => {
            const Icon = area.icon
            return (
              <motion.div
                key={area.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <FeatureCard
                  {...area}
                  icon={<Icon size={23} />}
                  className="h-full"
                />
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default HelpAreasSection
