import Banner from '../components/Banner';
import Welcome from '../components/Welcome';
import ServiceSection from '../components/ServiceSection';
import WhyChooseUs from '../components/WhyChooseUs';
import HappySection from '../components/HappySection';
import ProjectSection from '../components/ProjectSection';
import HowWeWork from '../components/HowWeWork';
import Achievement from '../components/Achievement';
import ContactUsSection from '../components/ContactUsSection';
import { usePageMeta } from '../hooks/usePageMeta';

export default function HomePage() {
  usePageMeta({
    title: 'Best Real Estate Cleaning in Hartford - Vanjerrickos Delivers',
    description:
      'Boost your property’s appeal with Vanjerrickos’ expert the best real estate cleaning in Hartford. Perfect for a quick market sale!',
    keywords: 'Best Real Estate Cleaning in Hartford',
  });

  return (
    <>
      <Banner />
      <Welcome />
      <ServiceSection />
      <WhyChooseUs />
      <HappySection />
      <ProjectSection />
      <HowWeWork />
      <Achievement />
      <ContactUsSection />
    </>
  );
}
