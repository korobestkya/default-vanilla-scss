const frames = [
  'favicon.svg',
  'fav2.svg',
  'fav3.svg',
  'fav4.svg',
  'fav5.svg',
];
let i = 0;
setInterval(() => {
  i = (i + 1) % frames.length;
  const link = document.querySelector("link[rel*='icon']") || document.createElement('link');
  link.rel = 'icon';
  link.href = `/favicon/${frames[i]}`;
  document.head.appendChild(link);
}, 80);