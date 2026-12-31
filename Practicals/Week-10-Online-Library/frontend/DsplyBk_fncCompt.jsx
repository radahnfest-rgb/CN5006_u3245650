import React from 'react';
import { getBookData } from './api.js';
import DisplayData from './DisplayData.jsx';
import useResource from '../../ui/useResource.js';
import Feedback from '../../ui/Feedback.jsx';

export default function FncDisplayBooks() {
  const state = useResource('/allbooks', getBookData);
  return <section className="panel">
    <h2>Book list</h2>
    <Feedback {...state} />
    {state.data && <DisplayData books={state.data} />}
  </section>;
}
