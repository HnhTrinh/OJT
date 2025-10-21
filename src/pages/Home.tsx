import React from 'react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

const Home: React.FC = () => {
    return (
        <div>
            <h1 className="home-title">Home Page</h1>
            <p className="landing">LANDING PAGE</p>

            <section className="products-grid">
              {products.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </section>
        </div>
    );
};

export default Home;