import React from 'react';
import useSubmission from '../../ui/useSubmission.js';
import Feedback from '../../ui/Feedback.jsx';
import BookFields from './BookFields.jsx';
import { saveBook } from './api.js';

export default function AddBook() {
  const submission = useSubmission();
  function add(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    submission.submit(async () => {
      const book = await saveBook('/addbooks', data);
      form.reset();
      return `Added “${book.booktitle}”.`;
    });
  }
  return <section className="panel narrow">
    <h2>Add book</h2>
    <form onSubmit={add}>
      <BookFields />
      <button disabled={submission.busy}>Add this book</button>
      <Feedback {...submission} />
    </form>
  </section>;
}
