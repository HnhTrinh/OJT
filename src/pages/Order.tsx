import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { products } from '../data/products';
import { Product } from '../types/product';

type Params = { id: string };

const Order: React.FC = () => {
  const { id } = useParams<Params>();
  const product: Product | undefined = products.find(p => p.id === id);

  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  if (!product) {
    return <div className="order-page"><p>Product not found.</p></div>;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const order = {
      productId: product.id,
      productName: product.name,
      quantity,
      name,
      address,
      total: +(product.price * quantity).toFixed(2),
      createdAt: new Date().toISOString(),
    };
    // persist locally for demo
    const orders = JSON.parse(localStorage.getItem('orders' ) || '[]');
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="order-page">
        <h2>Thank you — order placed!</h2>
        <p>{quantity} × {product.name}</p>
        <p>Total: ${ (product.price * quantity).toFixed(2)}</p>
      </div>
    );
  }

  return (
    <div className="order-page">
      <div className="order-card">
        {product.image && <img src={product.image} alt={product.name} className="order-img" />}
        <div className="order-details">
          <h2>{product.name}</h2>
          <p className="product-price">${product.price.toFixed(2)}</p>

          <form className="order-form" onSubmit={handleSubmit}>
            <label>
              Your name
              <input value={name} onChange={e => setName(e.target.value)} required />
            </label>

            <label>
              Address
              <textarea value={address} onChange={e => setAddress(e.target.value)} required />
            </label>

            <label>
              Quantity
              <input type="number" min={1} value={quantity} onChange={e => setQuantity(Number(e.target.value))} />
            </label>

            <button type="submit" className="btn btn-primary">Place order</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Order;