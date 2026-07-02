import Navbar from " @/components/marketing/navbar";
import HeroSection from " @/components/marketing/hero-section";
import FeaturesSection from " @/components/marketing/features-section";
import HowItWorksSection from " @/components/marketing/how-it-works-section";
import AIPreviewSection from " @/components/marketing/ai-preview-section";
import FAQSection from " @/components/marketing/faq-section";
import CTASection from " @/components/marketing/cta-section";
import Footer from " @/components/marketing/footer";

export const metadata = {
  title: "ProjectHub Lite - Manage projects without the chaos",
  description: "Track projects, tasks, deadlines, and updates in one simple workspace for students, freelancers, and small teams.",
};

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navbar />
      <main className="flex-1 flex flex-col">
        <HeroSection />
        <FeaturesSection />
        <HowItWorksSection />
        <AIPreviewSection />
        <FAQSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
