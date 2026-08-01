import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { StickyMobileCta } from '@/components/layout/StickyMobileCta'
import { Hero } from '@/components/sections/Hero'
import { Features } from '@/components/sections/Features'
import { Process } from '@/components/sections/Process'
import { Testimonials } from '@/components/sections/Testimonials'
import { Pricing } from '@/components/sections/Pricing'
import { CTAForm } from '@/components/sections/CTAForm'

export function LandingPage() {
  return (
    <div className="flex min-h-svh flex-col overflow-x-hidden">
      <Header />
      <main className="flex-1 pb-20 sm:pb-0">
        <Hero />
        <Features />
        <Process />
        <Testimonials />
        <Pricing />
        <CTAForm />
      </main>
      <Footer />
      <StickyMobileCta />
    </div>
  )
}
