import CategoriesSection from '../components/home/CategoriesSection'
import HeroSection from '../components/home/HeroSection'
import PillarsSection from '../components/home/PillarsSection'
import StarterKitSection from '../components/home/StarterKitSection'
import WhySection from '../components/home/WhySection'
import CTASection from '../components/ui/CTASection'

function Home() {
  return (
    <div className="overflow-hidden">
      <HeroSection />
      <PillarsSection />
      <StarterKitSection />
      <CategoriesSection />
      <WhySection />
      <CTASection
        title="Ready to learn, earn, and grow with AI?"
        description="Download the free Student AI Starter Kit and start building smarter workflows today."
        buttonText="Get Free Student AI Starter Kit"
      />
    </div>
  )
}

export default Home
