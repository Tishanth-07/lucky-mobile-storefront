import HeroSection      from '@/components/home/HeroSection'
import BrandStrip       from '@/components/home/BrandStrip'
import CategoryGrid     from '@/components/home/CategoryGrid'
import FeaturedProducts from '@/components/home/FeaturedProducts'
import PromoBanner      from '@/components/home/PromoBanner'
import DiscountSection  from '@/components/home/DiscountSection'
import BigSaleBanner    from '@/components/home/BigSaleBanner'
import TrustSection     from '@/components/home/TrustSection'
import ReviewsSection   from '@/components/home/ReviewsSection'

export default function HomePage() {
  return (
    <>
      {/* 1. Dark hero + 4 mini-banners */}
      <HeroSection />

      {/* 2. Authorized partner brand marquee */}
      <BrandStrip />

      {/* 3. Browse by Category icon grid */}
      <CategoryGrid />

      {/* 4. New Arrival / Bestseller / Featured tabs + product grid */}
      <FeaturedProducts />

      {/* 5. Popular Products image cards + Trade-In promo banner */}
      <PromoBanner />

      {/* 6. Discounts up to -50% product grid */}
      <DiscountSection />

      {/* 7. Big Summer Sale full dark banner */}
      <BigSaleBanner />

      {/* 8. Trust / guarantee cards */}
      <TrustSection />

      {/* 9. Customer reviews */}
      <ReviewsSection />
    </>
  )
}