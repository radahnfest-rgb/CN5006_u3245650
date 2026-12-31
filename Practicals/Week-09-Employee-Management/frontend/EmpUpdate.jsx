import React from 'react';
import useSubmission from '../../ui/useSubmission.js';
import Feedback from '../../ui/Feedback.jsx';
import GenderField from './GenderField.jsx';
import { request } from './api.js';

export default function EmpUpdate() {
  const submission = useSubmission();
  function update(event) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    submission.submit(async () => {
      const result = await request('/update-salary', undefined, 'PUT', data);
      return result.message;
    });
  }
  return <section className="panel narrow">
    <h2>Update salaries by gender</h2>
    <form onSubmit={update}>
      <GenderField />
      <label>New salary (£)<input name="salary" type="number" min="0" step=".01" required /></label>
      <button disabled={submission.busy}>Update salaries</button>
      <Feedback {...submission} />
    </form>
  </section>;
}
