import AboutHero from '../components/about/AboutHero'
import AIPerspectiveSection from '../components/about/AIPerspectiveSection'
import FounderStorySection from '../components/about/FounderStorySection'
import HelpAreasSection from '../components/about/HelpAreasSection'
import PromiseSection from '../components/about/PromiseSection'
import VisionRoadmapSection from '../components/about/VisionRoadmapSection'
import CTASection from '../components/ui/CTASection'

function About() {
  return (
    <div className="overflow-hidden">
      <AboutHero />
      <FounderStorySection />
      <HelpAreasSection />
      <AIPerspectiveSection />
      <PromiseSection />
      <VisionRoadmapSection />
      <CTASection
        title="Join the NextCampus list"
        description="Get the free Student AI Starter Kit and receive practical AI, productivity, and career resources for students."
        buttonText="Get Free Student AI Starter Kit"
      />
    </div>
  )
}

export default About
