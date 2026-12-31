import React from 'react';
import { Link, useParams } from 'react-router-dom';
import useResource from '../../ui/useResource.js';
import useSubmission from '../../ui/useSubmission.js';
import Feedback from '../../ui/Feedback.jsx';
import BookFields from './BookFields.jsx';
import { getBookData, saveBook } from './api.js';

export default function BookUpdate() {
  const { id } = useParams();
  const state = useResource('/getbook/' + id, getBookData);
  const submission = useSubmission();

  function update(event) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    submission.submit(async () => {
      const book = await saveBook('/updatebook/' + id, data);
      return `Updated “${book.booktitle}”.`;
    });
  }

  return <section className="panel narrow">
    <h2>Edit book</h2>
    <Feedback {...state} />
    {state.data && <form onSubmit={update} key={id}>
      <BookFields book={state.data} />
      <div className="actions"><button disabled={submission.busy}>Save changes</button><Link to="/library/DisplayBooksF1">Back to book list</Link></div>
      <Feedback {...submission} />
    </form>}
  </section>;
}
