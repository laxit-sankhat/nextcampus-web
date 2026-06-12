import { BookOpen, BriefcaseBusiness, TrendingUp } from 'lucide-react'
import { motion } from 'framer-motion'
import FeatureCard from '../ui/FeatureCard'
import SectionHeader from '../ui/SectionHeader'

const pillars = [
  {
    title: 'Learn',
    description: 'Discover AI tools, study systems, and skill-building resources.',
    icon: BookOpen,
  },
  {
    title: 'Earn',
    description:
      'Explore realistic student side hustles and beginner-friendly income ideas.',
    icon: BriefcaseBusiness,
  },
  {
    title: 'Grow',
    description:
      'Build productivity habits, career clarity, and future-ready skills.',
    icon: TrendingUp,
  },
]

function PillarsSection() {
  return (
    <section className="bg-white py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionHeader
          eyebrow="Your next step, made clearer"
          title="Everything students need to move forward"
          description="Practical ideas and resources designed around the way modern students learn, work, and grow."
        />
        <div className="mt-9 grid gap-4 sm:mt-12 sm:gap-6 md:grid-cols-3">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
              >
                <FeatureCard
                  {...pillar}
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

export default PillarsSection
