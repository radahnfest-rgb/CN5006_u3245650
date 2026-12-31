import React, { useEffect, useState } from 'react';

const weatherIcons = { Sunny: '☀️', Rainy: '🌧️', Cloudy: '☁️' };

export default function WeatherMoodWidget({ weather }) {
  const [icon, setIcon] = useState(weatherIcons[weather]);
  const [count, setCount] = useState(0);

  useEffect(() => { setIcon(weatherIcons[weather]); }, [weather]);

  return React.createElement('article', { className: 'panel' },
    React.createElement('span', { className: 'weather-icon', 'aria-hidden': true }, icon),
    React.createElement('h3', null, weather),
    React.createElement('button', {
      type: 'button',
      'aria-label': weather + ' mood responses: ' + count,
      onClick: () => setCount(value => value + 1)
    }, 'That’s my mood: ' + count)
  );
}
