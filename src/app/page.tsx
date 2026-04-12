import HeroSection from '@/components/home/HeroSection'
import TickerBand from '@/components/home/TickerBand'
import TrustStrip from '@/components/home/TrustStrip'
import DealOfTheDay from '@/components/home/DealOfTheDay'
import CategoryGrid from '@/components/home/CategoryGrid'
import FeaturedProducts from '@/components/home/FeaturedProducts'
import BrandStrip from '@/components/home/BrandStrip'
import FlashSaleSection from '@/components/home/FlashSaleSection'
import InstalmentBand from '@/components/home/InstalmentBand'
import PromoBanner from '@/components/home/PromoBanner'
import DiscountSection from '@/components/home/DiscountSection'
import TrustSection from '@/components/home/TrustSection'
import ReviewsSection from '@/components/home/ReviewsSection'

export default function HomePage() {
  return (
    <>
      {/* 1. Interactive product stage hero */}
      <HeroSection />

      {/* 2. Dual-direction scrolling ticker */}
      <TickerBand />

      {/* 3. Trust strip — 4 guarantees */}
      <TrustStrip />

      {/* 4. Deal of the Day with countdown */}
      <DealOfTheDay />

      {/* 5. Category grid — 8 browsing tiles */}
      <CategoryGrid />

      {/* 6. Featured products — tab filters + horizontal scroll */}
      <FeaturedProducts />

      {/* 7. Brand strip — 4×2 authorised stockist grid */}
      <BrandStrip />

      {/* 8. Flash sale with countdown timer */}
      <FlashSaleSection />

      {/* 9. Instalment band — 0% interest + EMI calculator */}
      <InstalmentBand />

      {/* 10. Twin promo cards — Trade-in + Same-day delivery */}
      <PromoBanner />

      {/* 11. Deals — asymmetric layout */}
      <DiscountSection />

      {/* 12. Store locator — 2 Jaffna branches */}
      <TrustSection />

      {/* 13. Customer reviews */}
      <ReviewsSection />
    </>
  )
}