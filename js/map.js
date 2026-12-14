import {geoMercator,geoPath} from 'https://cdn.jsdelivr.net/npm/d3-geo@3.1.1/+esm';
import {feature} from 'https://cdn.jsdelivr.net/npm/topojson-client@3.1.0/+esm';

const map=document.querySelector('.map');
const svg=map.querySelector('svg');
const project=geoMercator().center([46.8,23.6]).translate([400,320]).scale(1570);
const data=await fetch('../docs/wins-by-office.json').then(r=>r.json());
const offices=data.offices.filter(d=>d.lat!==null);
const origin=project([offices[0].lon,offices[0].lat]);
const controls=[];
document.querySelector('.other').textContent='Other offices · '+data.offices.find(d=>d.lat===null).won;
offices.forEach(({city,lon,lat,won},i)=>{
  const [x,y]=project([lon,lat]);
  if(i){
    const arc=document.createElementNS(svg.namespaceURI,'path');
    arc.setAttribute('d',`M${origin.join(',')} Q${(x+origin[0])/2-26},${Math.min(y,origin[1])-52} ${x},${y}`);
    arc.setAttribute('pathLength',1);
    arc.style.transitionDelay=i*.12+'s';
    svg.append(arc);
  }
  const row=document.createElement('button'),pin=document.createElement('button');
  row.innerHTML=`<span>${city}</span><b>${won}</b>`;
  pin.className='pin';
  pin.style.left=x/8+'%';
  pin.style.top=y/6.4+'%';
  pin.innerHTML=`<span>${city} · ${won}</span>`;
  pin.setAttribute('aria-label',city+', '+won+' won opportunities');
  controls.push([row,pin]);
  for(const button of [row,pin]){
    button.onfocus=button.onpointerenter=button.onclick=()=>controls.forEach((pair,k)=>
      pair.forEach(el=>el.classList.toggle('active',k===i)));
  }
  document.querySelector('.cities').append(row);
  map.append(pin);
});
controls[0][0].onclick();
new IntersectionObserver(([entry])=>{
  if(entry.isIntersecting)map.classList.add('in');
},{threshold:.22}).observe(map);

// Paint land to an offscreen mask and sample at a uniform pitch in projected space.
const world=await fetch('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json').then(r=>r.json());
const canvas=map.querySelector('canvas'), ctx=canvas.getContext('2d');
const path=geoPath(project,ctx);
for(const country of feature(world,world.objects.countries).features){
  ctx.fillStyle=['682','048','414','634','784','512','887'].includes(country.id)?'#f00':'#400';
  ctx.beginPath();path(country);ctx.fill();
  ctx.strokeStyle='black';ctx.lineWidth=1.6;ctx.stroke();
}
const mask=ctx.getImageData(0,0,800,640).data;
ctx.clearRect(0,0,1600,1280);ctx.scale(2,2);
for(let y=0;y<640;y+=5)for(let x=0;x<800;x+=5){
  const coverage=mask[4*(y*800+x)];
  if(coverage<30)continue;
  ctx.fillStyle=coverage>150?'#dca953b3':'#a78c654f';
  ctx.beginPath();ctx.arc(x,y,coverage>150?1.55:1.2,0,Math.PI*2);ctx.fill();
}
