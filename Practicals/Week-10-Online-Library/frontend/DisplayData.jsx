import React from 'react';
import { Link } from 'react-router-dom';

export default function DisplayData({ books }) {
  if (books.length === 0) return <p>No books in the library yet.</p>;
  return <div className="table-wrap"><table>
    <thead><tr><th>Title</th><th>Author</th><th>Year</th><th>Topic</th><th>Format</th><th>Actions</th></tr></thead>
    <tbody>{books.map(book => <tr key={book._id}>
      <td>{book.booktitle}</td><td>{book.author}</td><td>{book.PubYear}</td><td>{book.Topic}</td><td>{book.formate}</td>
      <td className="actions">
        <Link to={`/library/edit/${book._id}`} aria-label={`Edit ${book.booktitle}`}>Edit</Link>
        <Link to={`/library/Delete/${book._id}`} aria-label={`Delete ${book.booktitle}`}>Delete</Link>
      </td>
    </tr>)}</tbody>
  </table></div>;
}
