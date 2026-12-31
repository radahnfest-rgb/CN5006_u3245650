import React, { useState } from 'react';

export default function ClickCounter() {
  const [count, setCount] = useState(0);
  return <section className="panel">
    <h2>Click counter</h2>
    <button type="button" onClick={() => setCount(value => value + 1)}>Clicks: {count}</button>
  </section>;
}
