import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { ClarityFilterSvg } from './components/ClarityFilterSvg';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ValuesSection } from './components/ValuesSection';
import { InitiativesSection } from './components/InitiativesSection';
import { RecognitionSection } from './components/RecognitionSection';
import { MilestonesSection } from './components/MilestonesSection';
import { PhotoLightbox, type LightboxImage } from './components/PhotoLightbox';

export default function App() {
  const [lightboxImage, setLightboxImage] = useState<LightboxImage | null>(null);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-canvas text-ink">
        <ClarityFilterSvg />
        <Navbar />
        <main id="top" className="overflow-x-clip">
          <HeroSection onOpenImage={setLightboxImage} />
          <AboutSection />
          <ValuesSection />
          <InitiativesSection />
          <RecognitionSection onOpenImage={setLightboxImage} />
          <MilestonesSection />
        </main>
        <PhotoLightbox
          image={lightboxImage}
          onClose={() => setLightboxImage(null)}
        />
      </div>
    </MotionConfig>
  );
}
