import React from 'react';
import Product from './Product.jsx';
import DiscountCalculator from './DiscountCalculator.jsx';
import student from '../student.json';

export function Welcome({ name }) {
  return <p className="author">Hello, {name}</p>;
}

export default function ComponentsLab() {
  return <>
    <h1>React components</h1>
    <Welcome name={student.name} />
    <div className="cards">
      <Product productName="Laptop" price={800} />
      <DiscountCalculator productName="Wireless headphones" price={120} />
    </div>
  </>;
}
