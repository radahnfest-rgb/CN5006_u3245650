import React, { useId } from 'react';

const topics = ['Computer Science', 'Programming', 'Data Science', 'AI', 'Engineering'];
const formats = ['Hard Copy', 'Electronic Copy'];

export default function BookFields({ book = {} }) {
  const labelId = useId();
  const availableTopics = book.Topic && !topics.includes(book.Topic) ? [...topics, book.Topic] : topics;
  return <>
    <label>Book title<input name="booktitle" defaultValue={book.booktitle} required /></label>
    <label>Author<input name="author" defaultValue={book.author} required /></label>
    <label><span id={labelId + '-topic'}>Topic</span><select aria-labelledby={labelId + '-topic'} name="Topic" defaultValue={book.Topic || ''} required>
      <option value="" disabled>Choose a topic</option>
      {availableTopics.map(topic => <option key={topic}>{topic}</option>)}
    </select></label>
    <label><span id={labelId + '-format'}>Format</span><select aria-labelledby={labelId + '-format'} name="formate" defaultValue={book.formate || ''} required>
      <option value="" disabled>Choose a format</option>
      {formats.map(format => <option key={format}>{format}</option>)}
    </select></label>
    <label>Publication year<input name="PubYear" type="number" min="1" max={new Date().getFullYear()}
      defaultValue={book.PubYear || new Date().getFullYear()} required /></label>
  </>;
}

