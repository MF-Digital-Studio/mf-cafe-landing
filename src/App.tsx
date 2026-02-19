import { Hero } from './components/Hero';
import { About } from './components/About';
import { Menu } from './components/Menu';
import { FeaturedProducts } from './components/FeaturedProducts';
import { Gallery } from './components/Gallery';
import { Reservation } from './components/Reservation';
import { LocationHours } from './components/LocationHours';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="smooth-scroll">
      <Hero />
      <About />
      <Menu />
      <FeaturedProducts />
      <Gallery />
      <Reservation />
      <LocationHours />
      <Footer />
    </div>
  );
}
