import React from 'react';
import { NavLink, Route, Routes } from 'react-router-dom';
import AddEmp from './AddEmp.jsx';
import EmpList from './EmpList.jsx';
import EmpUpdate from './EmpUpdate.jsx';
import EmployeeCount from './EmployeeCount.jsx';

export default function MyApp() {
  return <>
    <h1>Employee management</h1>
    <nav className="subnav" aria-label="Employee management">
      <NavLink end to="/employees">Employee list</NavLink>
      <NavLink to="/employees/add">Add employee</NavLink>
      <NavLink to="/employees/update">Update salaries</NavLink>
      <NavLink to="/employees/count">Employee count</NavLink>
    </nav>
    <Routes>
      <Route index element={<><EmployeeCount /><EmpList /></>} />
      <Route path="add" element={<AddEmp />} />
      <Route path="update" element={<EmpUpdate />} />
      <Route path="count" element={<EmployeeCount />} />
      <Route path="*" element={<p>Employee page not found.</p>} />
    </Routes>
  </>;
}
