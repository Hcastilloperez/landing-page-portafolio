import Navigation from '@/components/navigation';
import Hero from '@/components/hero';
import Work from '@/components/work';
import Services from '@/components/services';
import About from '@/components/about';
import Contact from '@/components/contact';
import Footer from '@/components/footer';

export default function Page() {
  return (
    <>
      <Navigation />
      <main id="main-content" className="bg-paper text-ink">
        <Hero />
        <Work />
        <Services />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
