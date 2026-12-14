const art={
packs:'<path fill="#ffda72" d="M2 7L12 2L22 7L12 12Z"/><path d="M2 12L12 17L22 12M2 17L12 22L22 17"/>',
info:'<circle cx="12" cy="12" r="9.5"/><path d="M12 7.2v6.1M12 17h.01"/>',
mark:'<g stroke-width="3.4"><path fill="#fff9eb" d="M14 21Q3 21 3 43Q4 54 14 47M52 21Q63 21 63 43Q62 54 52 47"/><path fill="#fff8ed" d="M22 19C9 1 31 -5 31 17H35C35 -6 57 2 44 19Q56 23 56 39C56 61 10 61 10 39Q10 24 22 19Z"/><path d="M24 34v3m18 -3v3M30 42l3 2 3-2"/><path stroke="#ff988d" d="M18 41h4m22 0h4"/></g>',
face:'<path fill="#fff0cf" d="M7 8C1 0 11 0 11 7h2C13 0 23 0 17 8C26 11 24 22 12 22S-2 11 7 8Z"/><path d="M8 13v1m8-1v1M11 16h2"/>',
fruit:'<path fill="#ff839c" d="M12 22C7 22 -6 6 12 6S17 22 12 22Z"/><path fill="#8ade99" d="M12 4Q5 0 4 5L9 6 7 9 12 7 17 9 15 6 20 5Q19 0 12 4Z"/><path d="M8 12h.1M16 12h.1M12 16h.1"/>',
help:'<circle cx="12" cy="12" r="9.5"/><path d="M9.3 9a2.8 2.8 0 115 1.5c-.9 1.1-2.3 1-2.3 3M12 17h.01"/>',
heart:'<path d="M20.6 5.7c-2.4-2.6-6.6-2-8.6.8-2-2.8-6.2-3.4-8.6-.8C-.8 10.5 4.3 16 12 21c7.7-5 12.8-10.5 8.6-15.3Z"/>',
expand:'<path d="M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5"/>',
undo:'<path d="M4 10h10a6 6 0 0 1 0 12h-2M9 5l-5 5 5 5" transform="translate(0 -1.5)"/>',
redo:'<path d="M4 10h10a6 6 0 0 1 0 12h-2M9 5l-5 5 5 5" transform="translate(24 -1.5) scale(-1 1)"/>',
reset:'<path d="M3 4v6h6M3.5 10a8.5 8.5 0 1 1 1.8 7.2"/>',
dice:'<g transform="rotate(-18 12 12)"><rect x="3" y="3" width="18" height="18" rx="4" fill="white"/><path d="M8 8h.01M16 8h.01M12 12h.01M8 16h.01M16 16h.01" stroke-width="3"/></g>',
download:'<path d="M12 3v12m-5-5 5 5 5-5M3.5 15v3.5a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2V15"/>',
wa:'<path d="M3 12a9 9 0 1 1 18 0q0 3-3 6t-6 3a9 9 0 0 1-9-9ZM13 21q-1-9 8-8M8 9v1m5-1v1M8 14l2 1"/>',
shirt:'<path fill="#ff91bb" d="M8 3 2 6 1 11l4 1 1-2v11h12V10l1 2 4-1-1-5-6-3q-4 6-8 0Z"/><path fill="#fff" stroke-width="1.3" d="M12 15c-6-4-1-6 0-4 1-2 6 0 0 4Z"/>',
hat:'<path fill="#baa2ff" d="M4 14C3 2 17 1 20 10l1 6q-7 3-17-2Z"/><path fill="#a181ef" d="M4 13q10-3 14 2-13 6-17 2-1-1 3-4Z"/><path d="M10 12q0-5 3-7M11 4h2"/>',
land:'<rect x="2" y="3" width="20" height="18" rx="4" fill="#92dafa"/><circle cx="8" cy="9" r="2.2" fill="#ffdf6f" stroke-width="1.3"/><path fill="#8edd99" d="m2 16 5-3 3 2 6-6 6 6v2q0 4-4 4H6q-4 0-4-4Z"/>',
type:'<path fill="#ffda72" stroke-width="1.8" d="M1 19 6.2 5h4l5 14h-4l-.8-2.8H6L5 19ZM7 13h2.6L8.3 9Z"/><path d="M17 10q5-2 5 2v7m0-5q-6-1-5 3 .6 3 5 .4" stroke-width="2.3"/>',
check:'<path d="m5 12 5 5L20 7" stroke-width="3.5"/>',
back:'<path d="m14 6-6 6 6 6"/>',next:'<path d="m10 6 6 6-6 6"/>',
down:'<path d="m6 9 6 6 6-6"/>',close:'<path d="M6 6l12 12M18 6 6 18"/>',
none:'<circle cx="12" cy="12" r="9"/><path d="M6 6l12 12"/>',
paw:'<g fill="currentColor" stroke="none"><ellipse cx="4" cy="10" rx="2.7" ry="3.5"/><ellipse cx="9" cy="5" rx="2.7" ry="3.6"/><ellipse cx="15.5" cy="5" rx="2.7" ry="3.6"/><ellipse cx="20.5" cy="10" rx="2.7" ry="3.5"/><path d="M12 10C8 10 1 19 6 21c3 1 4-1 6-1s4 2 6 1c6-2-2-11-6-11Z"/></g>',
star:'<path d="M12 1C10 9 10 10 2 12c8 1 9 3 10 11 2-8 3-9 10-11C15 10 14 9 12 1Z" fill="#ffdf71" stroke-width="1.5"/>',
lines:'<path d="m3 15 6 2M7 5l7 8m4-11 1 7" stroke-width="3"/>'
};
function icon(k){return `<svg viewBox="0 0 ${k==='mark'?'66 62':'24 24'}" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="i-${k}">${art[k]}</svg>`}
document.querySelectorAll('[data-icon]').forEach(el=>el.outerHTML=icon(el.dataset.icon));
document.querySelector('#mark').innerHTML=icon('mark');
document.querySelector('#doodles').innerHTML=['paw','heart','star','paw','star','heart','lines'].map(icon).join('');
