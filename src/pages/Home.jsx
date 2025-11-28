import HeroSection from '../components/HeroSection';
import WelcomeSection from '../components/WelcomeSection';
import ServicesSection from '../components/ServicesSection';
import StatisticsSection from '../components/StatisticsSection';
import CoreValuesSection from '../components/CoreValuesSection';
import CVSubmissionSection from '../components/CVSubmissionSection';
import MapSection from '../components/MapSection';
import CookieConsent from '../components/CookieConsent';

function Home() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <WelcomeSection />
      <ServicesSection />
      <StatisticsSection />
      <CoreValuesSection />
      <CVSubmissionSection />
      <MapSection />
      <CookieConsent />
    </div>
  );
}

export default Home;

