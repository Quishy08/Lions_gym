import HeroSection from '../components/sections/HeroSection'
import MarqueeSection from '../components/sections/MarqueeSection'
import FeaturedProducts from '../components/sections/FeaturedProducts'
import AboutSection from '../components/sections/AboutSection'
import StatsSection from '../components/sections/StatsSection'
import MembershipSection from '../components/sections/MembershipSection'
import TestimonialsSection from '../components/sections/TestimonialsSection'
import CTASection from '../components/sections/CTASection'

export default function Home() {
  return (
    <>
      <HeroSection />
      <MarqueeSection />
      <FeaturedProducts />
      <AboutSection />
      <StatsSection />
      <MembershipSection />
      <TestimonialsSection />
      <CTASection />
    </>
  )
}
