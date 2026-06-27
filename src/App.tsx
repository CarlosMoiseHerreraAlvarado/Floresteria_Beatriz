
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { FeaturedProducts } from './components/sections/FeaturedProducts';

function App() {
  return (
    <div className="min-h-screen bg-brand-50 flex flex-col font-body selection:bg-brand-300 selection:text-brand-900 overflow-x-hidden">
      <Header />
      <main className="flex-1 w-full">
        <Hero />
        <FeaturedProducts />
      </main>
      <Footer />
    </div>
  );
}

export default App;
