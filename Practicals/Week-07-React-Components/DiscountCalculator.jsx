import React, { useState } from 'react';

const pounds = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' });

export default function DiscountCalculator({ productName, price }) {
  const [percentage, setPercentage] = useState('');
  const [discountedPrice, setDiscountedPrice] = useState(null);

  function calculateDiscount(event) {
    event.preventDefault();
    setDiscountedPrice(Number(price) * (1 - Number(percentage) / 100));
  }

  return <section className="panel">
    <h2>{productName}</h2>
    <p>Price: {pounds.format(price)}</p>
    <form onSubmit={calculateDiscount}>
      <label>Discount percentage
        <input type="number" min="0" max="100" step="any" required value={percentage}
          onChange={event => { setPercentage(event.target.value); setDiscountedPrice(null); }} />
      </label>
      <button>Calculate Discount</button>
    </form>
    {discountedPrice !== null && <p className="result" role="status" style={{ marginTop: '.75rem' }}>
      Discounted price: {pounds.format(discountedPrice)}
    </p>}
  </section>;
}
