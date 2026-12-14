import {geoMercator,geoPath} from 'https://cdn.jsdelivr.net/npm/d3-geo@3.1.1/+esm';
import {feature} from 'https://cdn.jsdelivr.net/npm/topojson-client@3.1.0/+esm';

const map = document.querySelector('#offices .map');
const svg = map.querySelector('svg');
const project = geoMercator().center([46.3,24.1]).translate([400,320]).scale(1800);
// Natural Earth 1:50m via world-atlas v2, clipped to 33–60° E and 14–34° N.
const world = fetch(new URL('../assets/geo/gulf-50m.json',import.meta.url)).then(r=>r.json());
const data = await fetch(new URL('../docs/wins-by-office.json',import.meta.url)).then(r=>r.json());
const offices = data.offices.filter(d=>d.lat!==null);
const other = data.offices.find(d=>d.lat===null);
document.querySelector('#offices .other').textContent = other ? other.city+' · '+other.won : '';
const cities = document.querySelector('#offices .cities');
cities.replaceChildren();
const hub = offices.find(d=>d.city==='Riyadh');
const [ox,oy] = project([hub.lon,hub.lat]);

// Area encodes wins. A separate locator ring keeps even a single win easy to find.
const style = document.createElement('style');
style.textContent = `
  #offices .pin {
    width:var(--diameter); background:#ffcf7b; border:none;
    box-shadow:0 0 15px #ffae42a8;
  }
  #offices .map svg path {
    stroke:#e8ae54; opacity:.68;
    transition:stroke-dashoffset 1.6s var(--ease) var(--delay), stroke .2s, opacity .2s;
  }
  #offices .map svg path.active {opacity:1; stroke:#ffdf94; stroke-width:2.5; filter:drop-shadow(0 0 3px #ffb345)}
  #offices .pin.active {background:#fff0bd}
  #offices .pin:not(.active):after {display:none}
  #offices .pin.active:after {animation-duration:1.6s}
  #offices .pin.active span {color:#ffe3a8; border-color:#ffc562; background:#352612}
  #offices .cities .active b {color:#ffe5aa}
  #offices .pin:before {
    inset:50% auto auto 50%; transform:translate(-50%,-50%);
    width:calc(100% + 12px); aspect-ratio:1; border:1px solid #ffcd72ac;
    background:transparent; box-shadow:0 0 9px #ffba4166, inset 0 0 0 5px #211507be;
  }
  #offices .pin:after {inset:-4px; pointer-events:none}
  #offices .pin i {position:absolute; inset:50% auto auto 50%; transform:translate(-50%,-50%); width:30px; height:30px; border-radius:50%}
  #offices .pin span {
    display:block; pointer-events:none; bottom:auto; top:calc(100% + 11px);
    font:700 12px/1.25 var(--body); font-variant-numeric:tabular-nums;
    padding:3px 6px; border-radius:5px; background:#1b1711; color:#f9d392; border-color:#bb894966;
  }
  #offices .pin.north span {top:auto; bottom:calc(100% + 11px)}
  #offices .pin.east span {top:auto; bottom:calc(50% + 8px); left:calc(100% + 7px); transform:none}
  #offices .pin.coast span {left:calc(100% + 5px); top:calc(100% + 7px); transform:none}
  @media(max-width:580px){
    #offices .pin i {width:21px; height:21px}
    #offices .pin.west span {left:auto; right:calc(100% + 11px); top:50%; transform:translateY(-50%)}
    #offices .pin:after {inset:-2px}
    #offices .pin:before {width:calc(100% + 8px); box-shadow:inset 0 0 0 3px #201405bc}
  }
`;
map.append(style);
const controls = [];
function select(index) {
  controls.forEach(({row,pin,arc},k)=>{
    for (const button of [row,pin]) {
      button.classList.toggle('active',k===index);
      button.setAttribute('aria-pressed',String(k===index));
    }
    arc?.classList.toggle('active',k===index || offices[index]===hub);
  });
}
offices.forEach((office,i)=>{
  const {city,lon,lat,won} = office;
  const [x,y] = project([lon,lat]);
  let arc;
  if (office!==hub) {
    arc = document.createElementNS(svg.namespaceURI,'path');
    // Keep the short eastern routes nested, with the Doha arc south of Bahrain.
    const cx = (x+ox)/2 - (city==='Kuwait City' ? 46 : 0);
    const cy = city==='Kuwait City' ? (oy+y)/2 : Math.min(oy,y) - (city==='Doha' ? 23 : 54);
    arc.setAttribute('d',`M${ox},${oy} Q${cx},${cy} ${x},${y}`);
    arc.setAttribute('pathLength',1);
    arc.style.setProperty('--delay',i*.12+'s');
    svg.append(arc);
  }
  const row = document.createElement('button'), pin = document.createElement('button');
  const label = document.createElement('span'), count = document.createElement('b');
  label.textContent = city;
  count.textContent = won;
  count.id = 'office-count-'+i;
  row.setAttribute('aria-label',city);
  row.setAttribute('aria-describedby',count.id);
  row.append(label,count);
  const placement = {Jeddah:'west',Manama:'east',Doha:'coast','Kuwait City':'north'};
  pin.className = 'pin '+(placement[city]||'');
  pin.style.left = x/8+'%';
  pin.style.top = y/6.4+'%';
  pin.style.setProperty('--diameter',`clamp(${.77*Math.sqrt(won)}px, ${.15*Math.sqrt(won)}%, ${1.55*Math.sqrt(won)}px)`);
  const tip = document.createElement('span');
  tip.textContent = won;
  pin.append(document.createElement('i'),tip);
  pin.setAttribute('aria-label',city+', '+won+' won '+(won===1?'opportunity':'opportunities'));
  controls.push({row,pin,arc});
  for (const button of [row,pin]) button.onfocus = button.onpointerenter = button.onclick = ()=>select(i);
  cities.append(row);
  map.append(pin);
});
select(-1);

// Sample only the regional polygons. Use a denser pitch on the small Gulf coasts.
const atlas = await world;
const canvas = map.querySelector('canvas'), ctx = canvas.getContext('2d');
const path = geoPath(project,ctx);
const neighbours = ['368','364','400','784','512','887'];
const focus = ['682','048','414','634'];
for (const country of feature(atlas,atlas.objects.countries).features) {
  if (!focus.includes(country.id) && !neighbours.includes(country.id)) continue;
  ctx.fillStyle = neighbours.includes(country.id) ? '#400' : country.id==='682' ? '#a00' : '#f00';
  ctx.beginPath();
  path(country);
  ctx.fill();
  ctx.strokeStyle = '#000';
  ctx.lineWidth = country.id==='048' ? .35 : 1.4;
  ctx.stroke();
}
const mask = ctx.getImageData(0,0,800,640).data;
// A fractional pitch produces visible interference bands when a large canvas
// shrinks to phone width. Snap each grid to device pixels at its actual size.
new ResizeObserver(([{contentRect}])=>{
  const dpr=Math.min(devicePixelRatio,2);
  const w=canvas.width=Math.round(contentRect.width*dpr);
  const h=canvas.height=Math.round(contentRect.height*dpr);
  if(!w || !h)return;
  for (const [value,spacing,radius,colour] of [
    [68,4,.35,'rgba(229,190,130,.18)'],
    [170,4,.31,'rgba(227,168,80,.72)'],
    [255,2.5,.37,'#f4c477']
  ]) {
    const pitch=Math.max(Math.round((value===255?2:3)*dpr),Math.round(spacing*w/800));
    ctx.fillStyle=colour;
    ctx.beginPath();
    for(let y=pitch/2;y<h;y+=pitch) for(let x=pitch/2;x<w;x+=pitch){
      if(mask[4*(Math.floor(y*640/h)*800+Math.floor(x*800/w))]!==value)continue;
      ctx.moveTo(x+pitch*radius,y);
      ctx.arc(x,y,pitch*radius,0,Math.PI*2);
    }
    ctx.fill();
  }
}).observe(map);
new IntersectionObserver(([entry],observer)=>{
  if (!entry.isIntersecting) return;
  map.classList.add('in');
  observer.disconnect();
},{threshold:.22}).observe(map);
