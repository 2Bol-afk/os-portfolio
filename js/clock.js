export function startClock() {
  const el = document.getElementById('clock');
  const tick = () => {
    el.textContent = new Date().toLocaleDateString('en-US', {
      weekday: 'short', hour: 'numeric', minute: '2-digit'
    });
  };
  tick();
  setInterval(tick, 10000);
}
