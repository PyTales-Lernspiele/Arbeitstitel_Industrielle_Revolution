const shapes = {
  mill: '<path d="M2 25h28M4 23V12l7 3v-6l8 5V8l7 4v11M21 9l1-7h4l1.5 11M7 18h1m4 0h1m4 0h1m4 0h1M7 21h1m4 0h1m4 0h1m4 0h1"/>',
  book: '<path d="M4 5.5c5-1.6 9-1 12 1.4 3-2.4 7-3 12-1.4v19c-4-.9-8.5-.5-12 2-3.5-2.5-8-2.9-12-2zM16 7v19"/>',
  archive: '<path d="M7 27V5h15l4 4v18zM21 5v6h5M11 15h11m-11 5h9"/>',
  clock:
    '<circle cx="16" cy="16" r="11.5"/><path d="M16 8v8l6 3M16 4.5v2m11 10h-2m-9 10v-2m-11-8h2"/>',
  coins:
    '<ellipse cx="12" cy="21" rx="8" ry="3.5"/><path d="M4 21v4c0 4 16 4 16 0v-4M7 17.5v-2M10 15c2.5 3 16 2.8 17-1V9m-7 11c4 0 7-.9 7-3v-2"/><ellipse cx="19" cy="9" rx="8" ry="3.5"/>',
  pin: '<path d="M16 29s9-10.2 9-17a9 9 0 1 0-18 0c0 6.8 9 17 9 17Z"/><circle cx="16" cy="12" r="3"/>',
  quill: '<path d="m6 24 1-7L22 2l6 6-16 15-6 1Zm2-7 4 5m7-16 6 6M4 28h23"/>',
  arrow: '<path d="M5 16h21M18 8l8 8-8 8"/>',
  check: '<path d="m5 17 7 7L27 8"/>',
  back: '<path d="m19 7-9 9 9 9"/>',
  zoom: '<circle cx="13.5" cy="13.5" r="9"/><path d="M20 20l8 8M9 13.5h9M13.5 9v9"/>',
};
export function icon(key) {
  const wrapper = document.createElement('span');
  wrapper.className = 'icon';
  wrapper.setAttribute('aria-hidden', 'true');
  wrapper.innerHTML =
    '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' +
    shapes[key] +
    '</svg>';
  return wrapper;
}
