import Button from './Button'
import { ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'

function CTASection({
  title = 'Ready to learn, earn, and grow?',
  description = 'Get the free NextCampus starter kit delivered to your inbox.',
  buttonText = 'Get Free Kit',
}) {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-10 pt-14 sm:px-8 sm:pb-16 sm:pt-20">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.55 }}
        className="relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 px-5 py-10 text-center text-white shadow-2xl shadow-purple-500/20 sm:rounded-[2rem] sm:px-12 sm:py-14"
      >
        <div className="absolute -left-20 -top-24 h-64 w-64 rounded-full bg-cyan-300/20 blur-3xl" />
        <div className="absolute -bottom-24 -right-20 h-64 w-64 rounded-full bg-fuchsia-300/20 blur-3xl" />
        <div className="relative">
          <h2 className="text-[1.75rem] font-bold leading-tight tracking-tight sm:text-4xl">{title}</h2>
          <p className="mx-auto mt-4 max-w-xl leading-7 text-blue-100">
            {description}
          </p>
          <Button
            href="https://nextcampus.kit.com/a29301e90e"
            variant="light"
            className="mt-7 w-full sm:mt-8 sm:w-auto"
          >
            {buttonText}
            <ArrowRight size={17} />
          </Button>
        </div>
      </motion.div>
    </section>
  )
}

export default CTASection
