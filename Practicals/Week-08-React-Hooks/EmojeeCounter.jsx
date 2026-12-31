import React, { useEffect, useState } from 'react';
import love from './images/Love.png';
import like from './images/like.png';
import sad from './images/sad.png';
import happy from './images/happy.png';

const icons = { Love: love, Like: like, Sad: sad, Happy: happy };

export default function EmojiCounter({ pic }) {
  const [image, setImage] = useState(icons[pic]);
  const [count, setCount] = useState(0);

  useEffect(() => { setImage(icons[pic]); }, [pic]);

  return <button className="reaction" type="button" onClick={() => setCount(value => value + 1)}>
    <img src={image} alt="" /> {pic}: {count}
  </button>;
}
