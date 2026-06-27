
import type { Product } from '../../types';
import { cn } from '../../utils/cn';

interface ProductCardProps {
  product: Product;
  className?: string;
}

export const ProductCard = ({ product, className }: ProductCardProps) => {
  return (
    <div className={cn('group relative flex flex-col bg-white overflow-hidden shadow-irregular hover:-translate-y-1 hover:shadow-xl transition-all duration-300 ease-out rounded-custom', className)}>
      <div className="aspect-[4/5] w-full overflow-hidden bg-brand-100">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]"
          loading="lazy"
        />
      </div>
      <div className="flex flex-col flex-1 p-5 md:p-6 bg-white">
        <div className="flex justify-between items-start gap-4">
          <h3 className="font-display text-xl sm:text-2xl text-brand-900 leading-tight">
            {product.name}
          </h3>
          <p className="font-body text-brand-700 font-medium whitespace-nowrap">
            {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(product.price)}
          </p>
        </div>
        <p className="mt-2 text-sm text-brand-600 line-clamp-2">
          {product.description}
        </p>
        <div className="mt-auto pt-6">
          <button className="w-full py-3 px-4 border border-brand-700 text-brand-900 font-medium rounded-full hover:bg-brand-700 hover:text-white transition-colors duration-300">
            Consultar
          </button>
        </div>
      </div>
    </div>
  );
};
