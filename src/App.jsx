import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import ScrollToTop from './components/ScrollToTop';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import BestCleaningCompanyPage from './pages/BestCleaningCompanyPage';
import ServicesPage from './pages/ServicesPage';
import BlogPage from './pages/BlogPage';
import ProfessionalJanitorialBlogPage from './pages/ProfessionalJanitorialBlogPage';
import BestDeepCleanBlogPage from './pages/BestDeepCleanBlogPage';
import ReliableMoveInBlogPage from './pages/ReliableMoveInBlogPage';
import TopPostConstructionBlogPage from './pages/TopPostConstructionBlogPage';
import PortfoliosPage from './pages/PortfoliosPage';
import ReviewsPage from './pages/ReviewsPage';
import ContactPage from './pages/ContactPage';
import FreeEstimatePage from './pages/FreeEstimatePage';
import FormResultPage from './pages/FormResultPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/best-cleaning-company-in-hartford" element={<BestCleaningCompanyPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route
            path="/best-post-construction-cleaning-service-in-hartford"
            element={<ServicesPage />}
          />
          <Route path="/best-post-construction-cleaning-in-hartford" element={<ServicesPage />} />
          <Route path="/affordable-cleaning-service-in-hartford" element={<BlogPage />} />
          <Route
            path="/professional-janitorial-maintenance-in-hartford"
            element={<ProfessionalJanitorialBlogPage />}
          />
          <Route path="/best-deep-clean-service-in-hartford" element={<BestDeepCleanBlogPage />} />
          <Route path="/reliable-move-in-service-in-hartford" element={<ReliableMoveInBlogPage />} />
          <Route
            path="/top-post-constuction-cleaning-company-in-hartford"
            element={<TopPostConstructionBlogPage />}
          />
          <Route path="/portfolios" element={<PortfoliosPage />} />
          <Route path="/reviews" element={<ReviewsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/free-estimate" element={<FreeEstimatePage />} />
          <Route path="/contact-send" element={<FormResultPage type="contact" />} />
          <Route path="/free-estimate-send" element={<FormResultPage type="free-estimate" />} />
          <Route path="/request-quote-send" element={<FormResultPage type="request-quote" />} />
          <Route path="/reviews-send" element={<FormResultPage type="reviews" />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}
