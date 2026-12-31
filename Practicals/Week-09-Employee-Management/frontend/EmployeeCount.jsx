import React from 'react';
import useResource from '../../ui/useResource.js';
import Feedback from '../../ui/Feedback.jsx';
import { request } from './api.js';

export default function EmployeeCount() {
  const state = useResource('/count', request);
  return <section className="panel narrow">
    <h2>Employee count</h2>
    <Feedback {...state} />
    {state.data && <p className="result" role="status">Total employees: {state.data.count}</p>}
  </section>;
}
