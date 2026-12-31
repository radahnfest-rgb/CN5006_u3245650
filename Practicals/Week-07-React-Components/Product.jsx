import React, { useState } from 'react';

const pounds = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' });

export default function Product({ productName, price }) {
  const [rate, setRate] = useState('');
  const [total, setTotal] = useState(null);

  function calculateVAT(event) {
    event.preventDefault();
    setTotal(Number(price) * (1 + Number(rate) / 100));
  }

  return <section className="panel">
    <h2>{productName}</h2>
    <p>Price: {pounds.format(price)}</p>
    <form onSubmit={calculateVAT}>
      <label>VAT percentage
        <input type="number" min="0" step="any" required value={rate}
          onChange={event => { setRate(event.target.value); setTotal(null); }} />
      </label>
      <button>Calculate VAT</button>
    </form>
    {total !== null && <p className="result" role="status" style={{ marginTop: '.75rem' }}>
      Price including VAT: {pounds.format(total)}
    </p>}
  </section>;
}
