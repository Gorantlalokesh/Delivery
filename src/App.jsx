import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import FreshnessTimeline from './components/FreshnessTimeline';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <ProductGrid />
        <FreshnessTimeline />
      </main>
      <Footer />
    </div>
  );
}

export default App;
