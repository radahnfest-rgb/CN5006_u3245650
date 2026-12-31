import React from 'react';
import { Link, NavLink, Route, Routes } from 'react-router-dom';
import ComponentsLab from './Week-07-React-Components/MyApp.jsx';
import HooksLab from './Week-08-React-Hooks/index.jsx';
import Employees from './Week-09-Employee-Management/frontend/MyApp.jsx';
import Library from './Week-10-Online-Library/frontend/App.jsx';
import Calculator from './Week-11-Calculator/Calculator.jsx';
import student from './student.json';

const labs = [
  { path: '/components', week: 'Week 7', name: 'React components', description: 'Welcome, VAT and discount exercises' },
  { path: '/hooks', week: 'Week 8', name: 'React Hooks', description: 'Click, emoji and weather mood counters' },
  { path: '/employees', week: 'Week 9', name: 'Employee management', description: 'Employee records, salaries and the live count' },
  { path: '/library', week: 'Week 10', name: 'Online library', description: 'Add, browse, edit and delete books' },
  { path: '/calculator', week: 'Week 11', name: 'Calculator', description: 'Addition, subtraction, multiplication and division' }
];

function Home() {
  return <>
    <h1>Web & mobile practicals</h1>
    <p className="author">{student.name} · {student.id}</p>
    <div className="lab-grid">
      {labs.map(lab => <Link className="lab-card" to={lab.path} key={lab.path}>
        <span>{lab.week}</span><h2>{lab.name}</h2><p>{lab.description}</p>
      </Link>)}
    </div>
  </>;
}

export default function App() {
  return <>
    <header className="site-header">
      <NavLink className="brand" to="/" end>CN5006</NavLink>
      <nav aria-label="Practicals">{labs.map(lab => <NavLink key={lab.path} to={lab.path}>{lab.name}</NavLink>)}</nav>
    </header>
    <main className="main">
      <Routes>
        <Route index element={<Home />} />
        <Route path="components" element={<ComponentsLab />} />
        <Route path="hooks" element={<HooksLab />} />
        <Route path="employees/*" element={<Employees />} />
        <Route path="library/*" element={<Library />} />
        <Route path="calculator" element={<Calculator />} />
        <Route path="*" element={<><h1>Page not found</h1><Link to="/">Return to practicals</Link></>} />
      </Routes>
    </main>
    <footer>{student.name} <span>·</span> {student.email}</footer>
  </>;
}
