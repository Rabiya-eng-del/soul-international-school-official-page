import { useEffect } from 'react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import PrincipalSection from '@/components/PrincipalSection';
import FacilitiesSection from '@/components/FacilitiesSection';
import GallerySection from '@/components/GallerySection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import MusicPlayer from '@/components/MusicPlayer';

const Index = () => {
  useEffect(() => {
    document.title = 'Soul International | Excellence in Education';
  }, []);

  return (
    <main className="bg-background min-h-screen overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <PrincipalSection />
      <FacilitiesSection />
      <GallerySection />
      <ContactSection />
      <Footer />
      <MusicPlayer />
    </main>
  );
};

export default Index;
