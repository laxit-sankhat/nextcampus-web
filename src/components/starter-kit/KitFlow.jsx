import { Download, Mail, MousePointerClick } from 'lucide-react'
import { motion } from 'framer-motion'
import SectionHeader from '../ui/SectionHeader'

const steps = [
  { title: 'Enter your email', icon: MousePointerClick },
  { title: 'Confirm your email', icon: Mail },
  { title: 'Download your free starter kit', icon: Download },
]

function KitFlow() {
  return (
    <section className="bg-white py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionHeader
          eyebrow="Simple and free"
          title="How it works"
          description="Your starter kit is only three quick steps away."
        />
        <div className="relative mt-9 grid gap-4 sm:mt-12 sm:gap-6 md:grid-cols-3">
          <div className="absolute left-[17%] right-[17%] top-10 hidden h-px bg-gradient-to-r from-blue-200 via-purple-300 to-blue-200 md:block" />
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <motion.article
                key={step.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="relative rounded-3xl border border-slate-200/80 bg-white p-6 text-center shadow-lg shadow-slate-200/40 transition hover:-translate-y-1 hover:border-purple-200 hover:shadow-xl hover:shadow-purple-100/50 sm:p-7"
              >
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-8 border-white bg-gradient-to-br from-blue-500 to-purple-600 text-white shadow-lg shadow-purple-500/20">
                  <Icon size={23} />
                </span>
                <p className="mt-5 text-xs font-bold uppercase tracking-widest text-brand-purple">
                  Step {index + 1}
                </p>
                <h3 className="mt-2 font-semibold text-slate-950">{step.title}</h3>
              </motion.article>
            )
          })}
        </div>
        <p className="mx-auto mt-8 max-w-2xl text-center text-sm leading-6 text-slate-500">
          The kit is delivered through our email system so you can also receive
          future student AI resources.
        </p>
      </div>
    </section>
  )
}

export default KitFlow
