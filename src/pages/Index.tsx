import MainLayout from "@/components/layout/MainLayout";
import HeroSection from "@/components/home/HeroSection";
import FeaturedCarsSection from "@/components/home/FeaturedCarsSection";
import WhyChooseUsSection from "@/components/home/WhyChooseUsSection";
import BrandsSection from "@/components/home/BrandsSection";
import ServicesSection from "@/components/home/ServicesSection";
import HowItWorksSection from "@/components/home/HowItWorksSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import CTASection from "@/components/home/CTASection";

const Index = () => {
  return (
    <MainLayout>
      {/* Section 1: Hero with Search */}
      <HeroSection />
      
      {/* Section 2: Featured Cars */}
      <FeaturedCarsSection />
      
      {/* Section 3: Why Choose Us */}
      <WhyChooseUsSection />
      
      {/* Section 4: Popular Brands */}
      <BrandsSection />
      
      {/* Section 5: Our Services */}
      <ServicesSection />
      
      {/* Section 6: How It Works */}
      <HowItWorksSection />
      
      {/* Section 7: Testimonials */}
      <TestimonialsSection />
      
      {/* Section 8: CTA Section */}
      <CTASection />
    </MainLayout>
  );
};

export default Index;
