import { startClock } from './clock.js';

function boot() {
  const bootEl = document.getElementById('boot');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reveal = () => {
    bootEl.classList.add('boot--done');
    setTimeout(() => bootEl.remove(), 600);
  };
  reduce ? reveal() : setTimeout(reveal, 1500);
}

startClock();
boot();
