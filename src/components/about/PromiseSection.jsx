import { HandHeart, ShieldCheck, Sprout } from 'lucide-react'
import { motion } from 'framer-motion'
import FeatureCard from '../ui/FeatureCard'
import SectionHeader from '../ui/SectionHeader'

const promises = [
  {
    title: 'No fake income claims',
    description:
      'We share realistic starting points, not overnight-success promises or shortcuts.',
    icon: ShieldCheck,
  },
  {
    title: 'Beginner-friendly resources',
    description:
      'Ideas are explained clearly so students can start without feeling overwhelmed.',
    icon: HandHeart,
  },
  {
    title: 'Built for long-term growth',
    description:
      'The focus stays on useful skills, consistent progress, and stronger future options.',
    icon: Sprout,
  },
]

function PromiseSection() {
  return (
    <section className="bg-white py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionHeader
          eyebrow="Our promise"
          title="Practical. Honest. Student-first."
          description="NextCampus is built around useful guidance that respects students’ time, goals, and effort."
        />
        <div className="mt-9 grid gap-4 sm:mt-12 sm:gap-6 md:grid-cols-3">
          {promises.map((promise, index) => {
            const Icon = promise.icon
            return (
              <motion.div
                key={promise.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.07 }}
              >
                <FeatureCard
                  {...promise}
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

export default PromiseSection
