const preview = document.querySelector('.preview');
const control = preview.querySelector('input, select');
const result = preview.querySelector('output');
const valueLabel = preview.querySelector('strong');

function updatePreview() {
  const value = Number(control.value);
  if (control.id === 'nap') {
    const wake = new Date(Date.now() + value * 60000);
    result.value = `Wake at ${wake.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' })}`;
    return;
  }
  const label = control.id === 'size' ? `${value} m` : `${value} hours`;
  valueLabel.textContent = label;
  control.setAttribute('aria-valuetext', label);
  if (control.id === 'size') {
    result.value = value >= 20 ? 'Big enough for the church!' : value >= 8 ? 'Smash through the gate!' : `${8 - value} m to go for the gate`;
  } else {
    result.value = `${Math.round(100 * 2 ** (-value / 5))} mg remaining`;
  }
}

control.addEventListener('input', updatePreview);
if (control.id === 'nap') {
  // Refresh only while visible, at the minute boundary shown in the preview.
  let timer;
  function syncClock() {
    clearTimeout(timer);
    if (document.hidden) return;
    updatePreview();
    timer = setTimeout(syncClock, 60000 - Date.now() % 60000);
  }
  document.addEventListener('visibilitychange', syncClock);
  syncClock();
} else {
  updatePreview();
}
preview.hidden = false;
