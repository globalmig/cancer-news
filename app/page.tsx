import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import ArticleTypes from '@/components/sections/ArticleTypes';
import ContactForm from '@/components/sections/ContactForm';
import EmpathyNetwork from '@/components/sections/EmpathyNetwork';
import ExpectedEffect from '@/components/sections/ExpectedEffect';
import Hero from '@/components/sections/Hero';
import ProcessSteps from '@/components/sections/ProcessSteps';
import Service from '@/components/sections/Service';
import WhyCancerNews from '@/components/sections/WhyCancerNews';

export default function Home() {
  return (
    <div>
      <Header />
      <main>
        <Hero />
        <EmpathyNetwork />
        <ArticleTypes />
        <Service />
        <ProcessSteps />
        <WhyCancerNews />
        <ExpectedEffect />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}
