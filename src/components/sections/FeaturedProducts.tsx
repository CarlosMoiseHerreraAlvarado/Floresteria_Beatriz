
import { ProductCard } from '../ui/ProductCard';
import { products } from '../../data/products';


export const FeaturedProducts = () => {
  const featured = products.filter((p) => p.featured);

  return (
    <section id="productos" className="px-4 py-24 bg-brand-50 relative overflow-hidden">
      {/* Decorative blob */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 rounded-full bg-brand-100 opacity-50 blur-3xl mix-blend-multiply pointer-events-none" />
      
      <div className="mx-auto max-w-7xl relative z-10">
        <div className="max-w-2xl">
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl tracking-tight text-brand-900">
            Nuestros Favoritos
          </h2>
          <p className="mt-4 text-lg text-brand-700 font-body">
            Diseños florales creados con pasión y dedicación, perfectos para acompañar tus momentos más especiales.
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
          {featured.map((product, i) => (
            <div
              key={product.id}
              className="transition-all duration-700 hover:z-10"
              style={{ 
                transform: `rotate(${i % 2 === 0 ? -1.5 : 1.5}deg) translateY(${i % 3 === 1 ? '2rem' : '0'})` 
              }}
            >
              <ProductCard 
                product={product} 
                className="h-full"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
