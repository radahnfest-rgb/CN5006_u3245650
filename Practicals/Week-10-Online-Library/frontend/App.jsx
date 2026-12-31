import React from 'react';
import { NavLink, Route, Routes } from 'react-router-dom';
import AddBook from './AddBook.jsx';
import BookUpdate from './BookUpdate.jsx';
import DeleteBook from './Delete_Book.jsx';
import FncDisplayBooks from './DsplyBk_fncCompt.jsx';

export default function Library() {
  return <>
    <h1>Online library</h1>
    <nav className="subnav" aria-label="Online library">
      <NavLink end to="/library">Add book</NavLink>
      <NavLink to="/library/DisplayBooksF1">Book list</NavLink>
    </nav>
    <Routes>
      <Route index element={<AddBook />} />
      <Route path="DisplayBooksF1" element={<FncDisplayBooks />} />
      <Route path="edit/:id" element={<BookUpdate />} />
      <Route path="Delete/:id" element={<DeleteBook />} />
      <Route path="*" element={<p>Library page not found.</p>} />
    </Routes>
  </>;
}
