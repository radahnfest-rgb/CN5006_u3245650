import React from 'react';
import useResource from '../../ui/useResource.js';
import Feedback from '../../ui/Feedback.jsx';
import { request } from './api.js';

const pounds = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' });

export default function EmpList() {
  const state = useResource('', request);
  return <section className="panel">
    <h2>Employee list</h2>
    <Feedback {...state} />
    {state.data?.length === 0 && <p>No employees have been added.</p>}
    {state.data?.length > 0 && <div className="table-wrap"><table>
      <thead><tr><th>Name</th><th>Age</th><th>Gender</th><th>Salary</th></tr></thead>
      <tbody>{state.data.map(employee => <tr key={employee._id}>
        <td>{employee.name}</td><td>{employee.age}</td><td>{employee.gender}</td>
        <td>{pounds.format(employee.salary)}</td>
      </tr>)}</tbody>
    </table></div>}
  </section>;
}
