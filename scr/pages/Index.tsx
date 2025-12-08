import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import LoreSection from "@/components/LoreSection";
import ClassesSection from "@/components/ClassesSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <LoreSection />
        <ClassesSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
