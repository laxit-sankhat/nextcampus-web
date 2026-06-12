import AIToolsHero from '../components/ai-tools/AIToolsHero'
import ToolDirectorySection from '../components/ai-tools/ToolDirectorySection'
import ToolGuidanceSection from '../components/ai-tools/ToolGuidanceSection'
import WiseUseSection from '../components/ai-tools/WiseUseSection'
import StarterToolsSection from '../components/ai-tools/StarterToolsSection'
import CTASection from '../components/ui/CTASection'

function AITools() {
  return (
    <div className="overflow-hidden">
      <AIToolsHero />
      <StarterToolsSection />
      <ToolDirectorySection />
      <ToolGuidanceSection />
      <WiseUseSection />
      <CTASection
        title="Want the full list of 50 AI tools?"
        description="Download the free Student AI Starter Kit and get AI tools, ChatGPT prompts, side hustle ideas, productivity resources, and career roadmaps."
        buttonText="Get Free Student AI Starter Kit"
      />
    </div>
  )
}

export default AITools
