import type { Product, Category } from '../types';

export const categories: Category[] = [
  { id: 'regalo', name: 'Ramos de Regalo' },
  { id: 'eventos', name: 'Eventos y Bodas' },
  { id: 'decoracion', name: 'Decoración' }
];

export const products: Product[] = [
  {
    id: '1',
    name: 'Romance Eterno',
    description: 'Ramo de 24 rosas rojas con follaje de temporada y envoltura de lujo.',
    price: 45,
    categoryId: 'regalo',
    imageUrl: 'https://images.pexels.com/photos/1083822/pexels-photo-1083822.jpeg?auto=compress&cs=tinysrgb&w=800',
    featured: true
  },
  {
    id: '2',
    name: 'Suspiro de Primavera',
    description: 'Arreglo en tonos pastel con peonías, lisianthus y eucalipto.',
    price: 32,
    categoryId: 'regalo',
    imageUrl: 'https://images.pexels.com/photos/736230/pexels-photo-736230.jpeg?auto=compress&cs=tinysrgb&w=800',
    featured: true
  },
  {
    id: '3',
    name: 'Centro de Mesa Imperial',
    description: 'Arreglo clásico para bodas con hortensias blancas y rosas.',
    price: 85,
    categoryId: 'eventos',
    imageUrl: 'https://images.pexels.com/photos/1407305/pexels-photo-1407305.jpeg?auto=compress&cs=tinysrgb&w=800',
    featured: true
  },
  {
    id: '4',
    name: 'Jardín Silvestre',
    description: 'Ramo desestructurado con flores de campo y margaritas.',
    price: 25,
    categoryId: 'regalo',
    imageUrl: 'https://images.pexels.com/photos/1702458/pexels-photo-1702458.jpeg?auto=compress&cs=tinysrgb&w=800',
    featured: false
  },
  {
    id: '5',
    name: 'Arco Floral Boda',
    description: 'Decoración completa para altares con flores a elección.',
    price: 250,
    categoryId: 'eventos',
    imageUrl: 'https://images.pexels.com/photos/870170/pexels-photo-870170.jpeg?auto=compress&cs=tinysrgb&w=800',
    featured: false
  },
  {
    id: '6',
    name: 'Caja de Rosas Premium',
    description: 'Rosas seleccionadas en caja de terciopelo con moño de seda.',
    price: 55,
    categoryId: 'regalo',
    imageUrl: 'https://images.pexels.com/photos/414660/pexels-photo-414660.jpeg?auto=compress&cs=tinysrgb&w=800',
    featured: true
  }
];
