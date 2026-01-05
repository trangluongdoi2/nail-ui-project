import Header from '@/components/layout/header'
import Hero from '@/components/layout/hero'
import BusinessInfo from '@/components/layout/business-info'
import Services from '@/components/layout/services'
import SocialMedia from '@/components/layout/social-media'
import Footer from '@/components/layout/footer'

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <BusinessInfo />
        <Services />
        <SocialMedia />
      </main>
      <Footer />
    </>
  )
}
