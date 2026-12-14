import {geoMercator,geoPath} from 'https://cdn.jsdelivr.net/npm/d3-geo@3.1.1/+esm';
import {feature} from 'https://cdn.jsdelivr.net/npm/topojson-client@3.1.0/+esm';

const map = document.querySelector('#offices .map');
const svg = map.querySelector('svg');
const project = geoMercator().center([46.3,24.1]).translate([400,320]).scale(1800);
const world = fetch('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-50m.json').then(r=>r.json());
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
  #offices .pin.active {background:#fff0bd}
  #offices .pin:before {
    inset:50% auto auto 50%; transform:translate(-50%,-50%);
    width:calc(100% + 12px); aspect-ratio:1; border:1px solid #ffcd72ac;
    background:transparent; box-shadow:0 0 9px #ffba4166, inset 0 0 0 5px #211507be;
  }
  #offices .pin:after {inset:-4px; pointer-events:none}
  #offices .pin i {position:absolute; inset:50% auto auto 50%; transform:translate(-50%,-50%); width:30px; height:30px; border-radius:50%}
  #offices .pin span {pointer-events:none; bottom:auto; top:calc(100% + 16px); font-variant-numeric:tabular-nums}
  #offices .pin.north span {top:auto; bottom:calc(100% + 16px)}
  #offices .pin.east span {top:auto; bottom:calc(50% + 6px); left:calc(100% + 12px); transform:none}
  @media(max-width:580px){
    #offices .pin i {width:21px; height:21px}
    #offices .pin:after {inset:-2px}
    #offices .pin:before {width:calc(100% + 8px); box-shadow:inset 0 0 0 3px #201405bc}
  }
  @media(max-width:380px){
    #offices .pin.east span {left:calc(100% + 7px); padding-inline:.4em}
  }
  #offices .pin.coast span {transform:translateX(-25%)}
`;
map.append(style);
const controls = [];
function select(index) {
  controls.forEach((pair,k)=>pair.forEach(el=>{
    el.classList.toggle('active',k===index);
    el.setAttribute('aria-pressed',String(k===index));
  }));
}
offices.forEach((office,i)=>{
  const {city,lon,lat,won} = office;
  const [x,y] = project([lon,lat]);
  if (office!==hub) {
    const arc = document.createElementNS(svg.namespaceURI,'path');
    // Keep the short eastern routes nested, with the Doha arc south of Bahrain.
    const cx = (x+ox)/2 - (city==='Kuwait City' ? 46 : 0);
    const cy = city==='Kuwait City' ? (oy+y)/2 : Math.min(oy,y) - (city==='Doha' ? 23 : 54);
    arc.setAttribute('d',`M${ox},${oy} Q${cx},${cy} ${x},${y}`);
    arc.setAttribute('pathLength',1);
    arc.style.transitionDelay = i*.12+'s';
    svg.append(arc);
  }
  const row = document.createElement('button'), pin = document.createElement('button');
  const label = document.createElement('span'), count = document.createElement('b');
  label.textContent = city;
  count.textContent = won;
  row.append(label,count);
  const placement = {Manama:'east',Doha:'coast','Kuwait City':'north'};
  pin.className = 'pin '+(placement[city]||'');
  pin.style.left = x/8+'%';
  pin.style.top = y/6.4+'%';
  pin.style.setProperty('--diameter',`clamp(${.77*Math.sqrt(won)}px, ${.15*Math.sqrt(won)}%, ${1.55*Math.sqrt(won)}px)`);
  const tip = document.createElement('span');
  tip.textContent = city+' · '+won;
  pin.append(document.createElement('i'),tip);
  pin.setAttribute('aria-label',city+', '+won+' won '+(won===1?'opportunity':'opportunities'));
  controls.push([row,pin]);
  for (const button of [row,pin]) button.onfocus = button.onpointerenter = button.onclick = ()=>select(i);
  cities.append(row);
  map.append(pin);
});
select(offices.indexOf(hub));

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
ctx.clearRect(0,0,canvas.width,canvas.height);
ctx.scale(canvas.width/800,canvas.height/640);
const dot = (x,y,r)=>{
  ctx.beginPath();
  ctx.arc(x,y,r,0,Math.PI*2);
  ctx.fill();
};
for (const [value,pitch,radius,colour] of [
  [68,4,1.4,'rgba(229,190,130,.12)'],
  [170,4,1.25,'rgba(227,168,80,.72)'],
  [255,2.5,.94,'#f4c477']
]) {
  ctx.fillStyle = colour;
  for (let y=0;y<640;y+=pitch) for (let x=0;x<800;x+=pitch) {
    if (mask[4*(Math.floor(y)*800+Math.floor(x))]===value) dot(x,y,radius);
  }
}
new IntersectionObserver(([entry],observer)=>{
  if (!entry.isIntersecting) return;
  map.classList.add('in');
  observer.disconnect();
},{threshold:.22}).observe(map);
