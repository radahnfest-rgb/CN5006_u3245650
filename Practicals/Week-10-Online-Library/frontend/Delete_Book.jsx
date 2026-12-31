import React from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import useResource from '../../ui/useResource.js';
import useSubmission from '../../ui/useSubmission.js';
import Feedback from '../../ui/Feedback.jsx';
import { getBookData, saveBook } from './api.js';

export default function DeleteBook() {
  const { id } = useParams();
  const navigate = useNavigate();
  const state = useResource('/getbook/' + id, getBookData);
  const submission = useSubmission();

  function remove() {
    submission.submit(async () => {
      await saveBook('/deleteBook/' + id);
      navigate('/library/DisplayBooksF1', { replace: true });
    });
  }

  return <section className="panel narrow">
    <h2>Delete book</h2>
    <Feedback {...state} />
    {state.data && <>
      <p>Delete “{state.data.booktitle}” by {state.data.author}?</p>
      <div className="actions">
        <button className="danger" onClick={remove} disabled={submission.busy}>Delete book</button>
        <Link to="/library/DisplayBooksF1">Cancel</Link>
      </div>
      <Feedback {...submission} />
    </>}
  </section>;
}
