import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import WhatsAppFloat from '@/components/layout/WhatsAppFloat';
import About from '@/components/sections/About';
import Contact from '@/components/sections/Contact';
import Differential from '@/components/sections/Differential';
import Hero from '@/components/sections/Hero';
import Problems from '@/components/sections/Problems';
import Process from '@/components/sections/Process';
import Segments from '@/components/sections/Segments';
import Services from '@/components/sections/Services';

export default function App() {
  return (
    <>
      <Header />
      <main id="conteudo">
        <Hero />
        <Problems />
        <Services />
        <Segments />
        <Process />
        <Differential />
        <About />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
