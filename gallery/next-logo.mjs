// Marchio comune a scocche, periferiche e Workspace.
export function nextLogo(x,y,size,style='color') {
  const relief=style==='relief', mono=style==='mono';
  const face=relief?'#303036':'#070708', edge=relief?'#202025':'#48484c';
  const inks=relief?Array(4).fill('#161619'):mono?Array(4).fill('#fff'):['#ef4423','#ffdf10','#39b54a','#f04493'];
  return `<g transform="translate(${x} ${y}) scale(${size/100})">
<path d="M-44 -26L-38 12L-17 53L40 23L44 -15Z" fill="${relief?'#39393e':'#101014'}" stroke="${edge}" stroke-width="1.2"/>
<g transform="rotate(-28) translate(-33 -43)">
<path d="M0 0H66V66H0Z" fill="${face}" stroke="${edge}"/>
<path d="M7 32V7H10L28 28V7H31V32H28L10 11V32Z" fill="${inks[0]}"/>
<path d="M59 25A12 12 0 1 1 60 20H39A9 9 0 0 0 56 24ZM39 17H57A9.2 9.2 0 0 0 39 17Z" fill="${inks[1]}" fill-rule="evenodd"/>
<path d="M6 35H10L19 45L28 35H32L21 47L32 59H28L19 49L10 59H6L17 47Z" fill="${inks[2]}"/>
<path d="M35 35H60V38H49V59H46V38H35Z" fill="${inks[3]}"/>
</g></g>`;
}
