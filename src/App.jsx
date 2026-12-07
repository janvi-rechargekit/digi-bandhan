import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ServicesIntroSection from './sections/ServicesIntroSection';
import TrustRetailersSection from './sections/TrustRetailersSection';
import GrowthOpportunitiesSection from './sections/GrowthOpportunitiesSection';
import WhatYouCanEarnSection from './sections/WhatYouCanEarnSection';
import StartThreeStepsSection from './sections/StartThreeStepsSection';
import JoinNowSection from './sections/JoinNowSection';
import FaqSection from './sections/FaqSection';
import FooterSection from './sections/FooterSection';
import ContactPage from './ContactPage';
import AboutPage from './AboutPage'; 
import AepsPage from './AepsPage';
import ProductsTabsSection from './sections/ProductsTabsSection';
import LoginPage from './components/LoginPage';
import {homeFaqs} from './data';
import TermsAndConditionsPage from './TermsAndConditionsPage';
import PrivacyPolicyPage from './PrivacyPolicyPage';
import RefundCancellationPolicyPage from './RefundCancellationPolicyPage';
import {LeadFormProvider } from './context/LeadFormContext';
import BlogSection from './sections/BlogSection';
import ScrollToTop from './components/ScrollToTop';

const HomePage = () => (
  <>
    <HeroSection />
    <ServicesIntroSection />
    <ProductsTabsSection />
    <TrustRetailersSection />
    <GrowthOpportunitiesSection />
    <WhatYouCanEarnSection />
    <StartThreeStepsSection />
    <JoinNowSection />
    <FaqSection faqs={homeFaqs} />
    <FooterSection />
  </>
);

function App() {
  return (
    <BrowserRouter>
      <LeadFormProvider>
        <ScrollToTop />
      <header className="sticky top-0 z-50 w-full">
        {/* <AnnouncementBar /> */}
        <Navbar />
      </header>

      <Routes>
        {/* Home Route */}
        <Route path="/" element={<HomePage />} />
        
        {/* Contact Route */}
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/about" element={<AboutPage />} /> 
        <Route path="/product" element={<AepsPage />} />
        <Route path="/blogs" element={<BlogSection />} />

        {/* Login Route */}
        <Route path="/login" element={<LoginPage />} /> 
        <Route
  path="/terms-and-conditions"
  element={<TermsAndConditionsPage />}
/>
<Route
  path="/privacy-policy"
  element={<PrivacyPolicyPage />}
/>
<Route
  path="/refund-cancellation-policy"
  element={<RefundCancellationPolicyPage />}
/>

      </Routes>
      </LeadFormProvider>
      
    </BrowserRouter>
  );
}

export default App;