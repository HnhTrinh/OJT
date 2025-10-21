import React from 'react';
import { Product } from '../types/product';
import { Link } from 'react-router-dom';

type Props = {
  product: Product;
};

const ProductCard: React.FC<Props> = ({ product }) => {
  return (
    <article className="product-card">
      {product.image && <img className="product-img" src={product.image} alt={product.name} />}
      <div className="product-body">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-desc">{product.description}</p>
        <p className="product-price">${product.price.toFixed(2)}</p>

        <div className="product-actions">
          <Link to={`/order/${product.id}`} className="btn btn-order">Order</Link>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;