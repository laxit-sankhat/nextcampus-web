import KitHero from '../components/starter-kit/KitHero'
import KitContents from '../components/starter-kit/KitContents'
import KitFlow from '../components/starter-kit/KitFlow'
import KitPromise from '../components/starter-kit/KitPromise'
import KitAudience from '../components/starter-kit/KitAudience'
import CTASection from '../components/ui/CTASection'

function StarterKit() {
  return (
    <div className="overflow-hidden">
      <KitHero />
      <KitContents />
      <KitAudience />
      <KitPromise />
      <KitFlow />
      <CTASection
        title="Ready to build smarter with AI?"
        description="Download the free Student AI Starter Kit and start with practical tools, prompts, and roadmaps."
        buttonText="Download Free Starter Kit"
      />
    </div>
  )
}

export default StarterKit
