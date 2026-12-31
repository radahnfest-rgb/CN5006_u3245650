import React from 'react';

export default function Feedback({ loading, error, message }) {
  if (error) return <p role="alert" className="error">{error}</p>;
  if (loading) return <p role="status">Loading…</p>;
  if (message) return <p role="status" className="result">{message}</p>;
  return null;
}
