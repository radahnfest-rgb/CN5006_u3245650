import React from 'react';
import useSubmission from '../../ui/useSubmission.js';
import Feedback from '../../ui/Feedback.jsx';
import GenderField from './GenderField.jsx';
import { request } from './api.js';

export default function AddEmp() {
  const submission = useSubmission();
  function add(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    submission.submit(async () => {
      const employee = await request('', undefined, 'POST', data);
      form.reset();
      return `${employee.name} was added.`;
    });
  }
  return <section className="panel narrow">
    <h2>Add employee</h2>
    <form onSubmit={add}>
      <label>Name<input name="name" required /></label>
      <label>Age<input name="age" type="number" min="0" max="130" required /></label>
      <GenderField />
      <label>Salary (£)<input name="salary" type="number" min="0" step=".01" required /></label>
      <button disabled={submission.busy}>Add employee</button>
      <Feedback {...submission} />
    </form>
  </section>;
}
