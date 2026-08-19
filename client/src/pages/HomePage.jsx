/**
 * pages/HomePage.jsx
 * NaviQuest Premium Home Page
 *
 * Section order & IDs (scroll targets):
 *  1. HeroSection       — #hero (hero CTA buttons target #explorer + #features)
 *  2. FeaturesSection   — #features
 *  3. CareersSection    — #careers   (overview grid)
 *  4. HowItWorksSection — #how-it-works
 *  5. CareerExplorer    — #explorer  (main product interaction — navbar "Product" + all "Get Started" CTAs)
 *  6. CTASection        — (no id needed, final conversion banner)
 *
 * Removed: CareerDashboard (replaced by CareerExplorer to avoid duplicated data)
 */

import HeroSection       from '../components/HeroSection.jsx';
import FeaturesSection   from '../components/FeaturesSection.jsx';
import CareersSection    from '../components/CareersSection.jsx';
import HowItWorksSection from '../components/HowItWorksSection.jsx';
import CareerExplorer    from '../components/CareerExplorer.jsx';
import CTASection        from '../components/CTASection.jsx';

const HomePage = () => (
  <main>
    <HeroSection />
    <FeaturesSection />
    <CareersSection />
    <HowItWorksSection />
    <CareerExplorer />
    <CTASection />
  </main>
);

export default HomePage;
