import React from 'react';
import ClickCounter from './Counter.jsx';
import EmojiCounter from './EmojeeCounter.jsx';
import WeatherMoodWidget from './WeatherMoodWidget.js';

export default function HooksLab() {
  return <>
    <h1>React Hooks</h1>
    <ClickCounter />
    <section className="panel">
      <h2>Emoji counter</h2>
      <div className="reactions">{['Like', 'Love', 'Sad', 'Happy'].map(pic => <EmojiCounter pic={pic} key={pic} />)}</div>
    </section>
    <section>
      <h2>My mood weather widget</h2>
      <div className="cards">{['Sunny', 'Rainy', 'Cloudy'].map(weather => <WeatherMoodWidget weather={weather} key={weather} />)}</div>
    </section>
  </>;
}
