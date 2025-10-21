import { Product } from '../types/product';

export const products: Product[] = [
  {
    id: 'p1',
    name: 'Classic T‑Shirt',
    price: 19.99,
    image: 'https://veirdo.in/cdn/shop/files/b_0119493a-9927-4550-8323-baefe5f625c0.jpg?v=1759917565', // <-- your image URL
    description: 'Comfortable cotton tee.',
  },
  {
    id: 'p2',
    name: 'Sneakers',
    price: 59.99,
    image: 'https://authentic-shoes.com/wp-content/uploads/2024/03/Giay-Nike-Tech-Hera-Sail-FJ4743-100-1.png', // <-- or keep a local file under public/images
    description: 'Stylish and comfy.',
  },
  {
    id: 'p3',
    name: 'New Era Cap',
    price: 14.99,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbL5QIWSLhm0g31kKB_7uYKvS1JkKpFEGo1w&s', // <-- another external URL
    description: 'Adjustable fit.',
  },
];