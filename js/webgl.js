import * as THREE from 'three';
import {sampleShape} from './world-masks.js';

const canvas = document.querySelector('#world');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const small = matchMedia('(max-width: 900px)');
const $ = s => document.querySelector(s);
const context = canvas.getContext('webgl2', {alpha:true, antialias:false, powerPreference:'high-performance'});
if (context) build();
else document.body.classList.add('poster');

// Paint connections in each ribbon's own coordinates. The CSS marquee carries
// them with the logos even when the world is asleep or the ribbon is paused.
function linkLogos() {
  const ribbons=new ResizeObserver(entries=>{
    const groups=new Set(entries.map(({target})=>target.closest('.ribbon>div')));
    for(const group of groups) {
      if(reduced.matches) {
        group.style.backgroundImage='';
        continue;
      }
      const logos=[...group.querySelectorAll('img')];
      const w=group.offsetWidth, h=group.offsetHeight;
      if(!w || logos.some(img=>!img.offsetWidth))continue;
      let nodes='',lines='';
      const anchors=logos.map((img,i)=>{
        const x=img.offsetLeft+img.offsetWidth/2;
        const y=h/2+(i%2?1:-1)*(img.offsetHeight/2+6);
        nodes+='<circle cx="'+x+'" cy="'+y+'" r="2"/>';
        return {x,y};
      });
      // Cross the row only in the gap between adjacent marks. Wrap at the seam.
      for(let i=0;i<logos.length;i++){
        const a=anchors[i], b=anchors[(i+1)%logos.length];
        const right=logos[i].offsetLeft+logos[i].offsetWidth;
        const left=i+1<logos.length?logos[i+1].offsetLeft:w+logos[0].offsetLeft;
        const mid=(left+right)/2, end=b.x+(i+1===logos.length?w:0);
        lines+='M'+a.x+' '+a.y+' L'+right+' '+a.y+' '+mid+' '+h/2+' '+left+' '+b.y+' '+end+' '+b.y;
        nodes+='<circle cx="'+mid+'" cy="'+h/2+'" r="1.4"/>';
      }
      const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'">'+
        '<g id="links"><path d="'+lines+'" fill="none" stroke="#efb253" stroke-opacity=".27"/>'+
        '<g fill="#ffca79" opacity=".76">'+nodes+'</g></g><use href="#links" x="-'+w+'"/></svg>';
      group.style.backgroundImage='url("data:image/svg+xml,'+encodeURIComponent(svg)+'")';
    }
  });
  for(const group of document.querySelectorAll('#wins .wall .ribbon>div')){
    group.style.position='relative';
    ribbons.observe(group);
    for(const img of group.querySelectorAll('img')) ribbons.observe(img);
  }
}
document.addEventListener('DOMContentLoaded',linkLogos,{once:true});

function build() {
  const renderer = new THREE.WebGLRenderer({canvas,context,alpha:true});
  renderer.setClearColor(0x0b0b0d,1);
  const scene = new THREE.Scene(), camera = new THREE.Camera();
  const uniforms = {};
  for (const [k,v] of Object.entries({
    screenSize:new THREE.Vector2(), tilt:new THREE.Vector2(), centre:new THREE.Vector2(),
    endCentre:new THREE.Vector2(), size:0, endSize:0, time:0, dpr:1, open:0, dissolve:0, closing:0,
    number:0, mobile:0, artCentre:new THREE.Vector2(), artSize:0, fade:1,
    track:new THREE.Vector4(), axis:new THREE.Vector2(), deck:new THREE.Vector4(),
    engine:0, floorMix:0, stars:0, starlight:0, winsBounds:new THREE.Vector2(),
    launch:new THREE.Vector3(), arrival:1, markOpacity:1
  })) uniforms[k]={value:v};
  const set = (key,x) => uniforms[key].value = x;

  // Orthographic projection shared by the filament network and the point cloud.
  const projection = `
    uniform vec2 screenSize, tilt, centre, endCentre;
    uniform float size, endSize, time, dpr, open, dissolve, closing, number, mobile;
    uniform vec2 artCentre, axis, winsBounds;
    uniform vec3 launch;
    uniform float arrival, markOpacity;
    uniform vec4 track, deck;
    uniform float artSize, fade, engine, floorMix, stars, starlight;
    vec2 clip(vec2 pixel) { return (pixel/screenSize-.5)*vec2(2.,-2.); }
    vec2 iso(vec3 p) {
      vec2 pos = vec2((p.x-p.y)*.5,(p.x+p.y)*.238);
      pos.x += (p.x+p.y)*tilt.x*.036 - p.z*tilt.x*.016;
      pos.y += (p.x+p.y)*tilt.y*.032 + p.z*(.217+open*.116);
      return centre + size*(pos*(1.-open*.14)+vec2(0.,sin(time*.65)*.007));
    }
    float visibility(vec2 pos,float layer){
      vec2 local=(pos-centre)/size/(1.-open*.14);
      local.y -= sin(time*.65)*.007;
      float gap=.217+open*.116;
      float upper=abs(local.x)*2.+abs(local.y+gap)*4.2;
      float middle=abs(local.x)*2.+abs(local.y)*4.2;
      float shade=mix(1.,.13+.87*smoothstep(.96,1.03,upper),smoothstep(-.94,-.74,layer));
      shade*=mix(1.,.18+.82*smoothstep(.96,1.03,middle),smoothstep(.08,.24,layer));
      return shade*smoothstep(-.84,-.51,local.x);
    }
  `;
  const shared = {uniforms,blending:THREE.AdditiveBlending,transparent:true,depthTest:false,depthWrite:false};
  const pointMaterial = new THREE.ShaderMaterial({
    ...shared,
    vertexShader: projection+`
      attribute vec4 info;
      attribute vec3 glyph, nextGlyph, monogram, sky;
      varying vec3 colour;
      varying float glow;
      void main() {
        float seed=info.x, kind=info.y, radius=info.z, strength=info.w;
        float f=seed*512.7;
        vec3 p=position;
        glow = step(9.,radius);
        float pulse=.78+.22*sin(time*(.9+seed)+f);
        vec2 pos;
        if(kind<2.5) {
          if(closing>0.) {
            float m=smoothstep(seed*.22,.74+seed*.26,closing);
            vec2 outwards=vec2(cos(f),sin(f));
            vec2 mark=monogram.xy;
            pos=endCentre+endSize*(mark+(1.-m)*outwards*(seed+.28));
            float sheen=.96+.34*cos(9.*mark.x+6.*mark.y-time*.6)-.78*mark.y;
            strength=monogram.z*m*(.65+seed*.72)*(.86+.14*pulse)*sheen*markOpacity;
            radius=(1.28+seed*.94)*clamp(endSize/465.,.9,1.65);
            glow=0.;
          } else {
            if(kind>1.5) p.z=(fract(.5+p.z+time*sign(p.x+p.y+.01)*.23)-.5)*2.;
            pos=iso(p);
            strength*=visibility(pos,p.z);
            if(kind<.5) {
              pos+=vec2(sin(f+time),cos(time*.9+f))*size*.0012;
              strength*=.85+.15*cos((p.x+p.y)*13.-time);
            }
            strength*=pulse*mix(1.,1.55,mobile);
            radius*=clamp(size/560.,.77,1.6);
            if(arrival<1.) {
              // The stack particles' unused sky slots carry the intro canvas samples.
              float t=smoothstep(seed*.24,.76+seed*.24,arrival);
              vec2 start=launch.xy+launch.z*sky.xy;
              vec2 arc=vec2(cos(f),sin(f))*(.035+.12*seed)*size;
              pos=mix(start,pos,t)+arc*sin(t*3.14159);
              float reveal=smoothstep(.28,1.,t);
              strength=mix(sky.z*(.76+.52*seed),strength,reveal);
              radius=mix(1.66+seed*.8,radius,reveal);
            }
            if(dissolve>0.) {
              float m=smoothstep(seed*.19,.81+seed*.19,dissolve);
              float n=smoothstep(seed*.18,.82+seed*.18,number);
              vec3 ink=mix(glyph,nextGlyph,n);
              vec2 scatter=vec2(sin(f),cos(f))*(.02+seed*.29);
              vec2 target=artCentre+artSize*(ink.xy+scatter*sin(n*3.14159)*.32);
              float flight=sin(m*3.14159);
              pos=mix(pos,target,m)+scatter*size*flight;
              float light=(.97-.32*ink.x-.65*ink.y)*(.64+.66*seed);
              strength=mix(strength,ink.z*light*(.89+.11*pulse),m)*fade;
              float transit=mix(.28,.09,smoothstep(.55,.72,dissolve));
              strength*=mix(1.,transit,smoothstep(.04,.56,flight));
              glow*=smoothstep(3.,9.,radius*(1.-m));
              radius=mix(radius,(1.45+seed*.95)*clamp(artSize/500.,.9,1.6),m);
              if(mobile<.5 && seed>.9988 && ink.z>0.){
                radius=mix(radius,23.+8.*sin(f+time),m);
                glow=mix(glow,1.,m);
              }
            }
          }
        } else if(kind<3.5) {
          float x=p.x, v=p.y;
          float t=time*.23;
          float y=.864+.066*sin(x*8.+t+v*1.9)+.047*cos(x*11.-v*1.9-t*.5)
            +v*.062+(x-.48)*v*.26+sin(x*4.+v*3.+t)*.043;
          y-=.25*smoothstep(.8,1.15,x);
          pos=vec2(x,y+p.z)*screenSize;
          strength*=pulse;
          float power=(.53+.68*smoothstep(.24,.75,x))*(1.-.83*dissolve)*fade;
          if(engine>0.) {
            float u=fract(x+time*.031);
            float wave=sin(u*15.+v*4.-time*.54)*(.2+abs(v));
            float offset=(v+wave+p.z*6.)*min(screenSize.y*.033,32.);
            vec2 route=track.xy+track.zw*u+vec2(offset*.42,offset)*axis;
            pos=mix(pos,route,engine);
            power=mix(power,(.36+.2*sin(u*24.-time*2.))*mix(1.,1.45,mobile),engine);
          }
          if(floorMix>0.) {
            // Project parallel rows towards the carousel's vanishing point.
            float z=fract(x+time*.025);
            float depth=z*z;
            float lane=floor(v*170.)/170.+p.z*.13;
            float side=lane*(1.+depth*.95);
            float spread=abs(side);
            float ripple=sin(side*21.+time*.55+z*4.)*.018;
            vec2 grid=deck.xy+deck.zw*vec2(side,depth+p.z*.56+ripple);
            pos=mix(pos,grid,floorMix);
            float shine=.42+1.75*exp(-pow(abs(spread-.41)*7.,2.));
            radius*=1.+floorMix*(.24+mobile*.3);
            power=mix(power,shine*(1.-smoothstep(.24,1.,depth)),floorMix);
          }
          if(stars>0.) {
            vec2 star=sky.xy*screenSize;
            star+=vec2(sin(time*.13+sky.y*13.),cos(time*.11+sky.x*11.))*18.;
            pos=mix(pos,star,stars);
            // Leave the entire wins section to the connections anchored to its wall.
            float clearOfWins=max(winsBounds.x-pos.y,pos.y-winsBounds.y);
            power=mix(power,sky.z*starlight,stars)*smoothstep(0.,48.,clearOfWins);
            radius=mix(radius,sky.z>1.?2.9:1.25,stars);
          }
          strength*=power;
        } else {
          pos=p.xy*screenSize+vec2(sin(time*.13+f),cos(time*.15+f))*12.;
          strength*=pulse*(.23+.77*smoothstep(.22,.67,p.x))*(1.-dissolve*.56);
        }
        if(kind>2.5) strength*=smoothstep(.07,.94,arrival);
        if(strength<.004) pos=vec2(-200.);
        gl_Position=vec4(clip(pos),0.,1.);
        gl_PointSize=max(1.,radius*dpr);
        colour=mix(vec3(1.,.48,.105),vec3(1.,.85,.52),seed)*strength;
      }
    `,
    fragmentShader:`
      varying vec3 colour;
      varying float glow;
      void main() {
        vec2 q=gl_PointCoord*2.-1.;
        float r=dot(q,q);
        float core=1.-smoothstep(.05,1.,r);
        float aura=exp(-r*6.)*.34+exp(-r*54.)*.6+exp(-r*440.);
        gl_FragColor=vec4(colour*mix(core,aura,glow),1.);
      }
    `
  });
  const lineMaterial = new THREE.ShaderMaterial({
    ...shared,
    vertexShader:projection+`
      attribute float light;
      varying float energy;
      void main(){
        gl_Position=vec4(clip(iso(position)),0.,1.);
        energy=smoothstep(.52,1.,arrival)*light*visibility(iso(position),position.z)*(1.-smoothstep(0.,.65,dissolve));
      }
    `,
    fragmentShader:`
      varying float energy;
      void main(){gl_FragColor=vec4(vec3(1.,.665,.26)*energy,1.);}
    `
  });
  // A thin amber substrate separates the three transparent planes.
  const layers = new THREE.Mesh(new THREE.BufferGeometry(),new THREE.ShaderMaterial({
    ...shared, side:THREE.DoubleSide,forceSinglePass:true,
    vertexShader:projection+`
      varying vec2 uvPlane;
      varying float layer;
      void main(){
        gl_Position=vec4(clip(iso(position)),0.,1.);
        uvPlane=position.xy;
        layer=position.z;
      }
    `,
    fragmentShader:projection+`
      varying vec2 uvPlane;
      varying float layer;
      void main(){
        vec2 q=abs(uvPlane);
        float rim=pow(max(q.x,q.y)*2.,10.);
        float glint=pow(1.-min(1.,length(q-.5)*3.),4.);
        float occlusion=visibility(iso(vec3(uvPlane,layer)),layer);
        float power=smoothstep(.42,1.,arrival)*(.083+rim*.15+glint*.31)*occlusion;
        gl_FragColor=vec4(vec3(1.,.59,.18)*power*(1.-smoothstep(0.,.6,dissolve)),1.);
      }
    `
  }));
  const planes=[];
  for(const z of [-1,0,1])planes.push(-.5,-.5,z,.5,-.5,z,.5,.5,z, -.5,-.5,z,.5,.5,z,-.5,.5,z);
  layers.geometry.setAttribute('position',new THREE.Float32BufferAttribute(planes,3));
  layers.frustumCulled=false;
  const points = new THREE.Points(new THREE.BufferGeometry(),pointMaterial);
  const wires = new THREE.LineSegments(new THREE.BufferGeometry(),lineMaterial);
  points.frustumCulled=wires.frustumCulled=false;
  scene.add(layers,wires,points);

  const metrics = [...document.querySelectorAll('#impact .metric')];
  const values = ['660','430M','190','14','5'];
  let masks, stackCount, current=0;
  function prepareNumbers() {
    masks = values.map(value=>sampleShape(value,stackCount,small.matches));
    for (const name of ['glyph','nextGlyph']) {
      const attr=points.geometry.getAttribute(name);
      attr.array.set(masks[current]);
      attr.needsUpdate=true;
    }
  }

  // Scatter short trails between stars. All points on a trail share a slow drift.
  function constellation(count) {
    const sky=new Float32Array(count*3);
    let x=0,y=0,dx=0,dy=0;
    const length=small.matches?28:72;
    for(let i=stackCount;i<count;i++){
      const k=i-stackCount;
      if(k%(length*4)===0){x=Math.random(); y=Math.random();}
      if(k%length===0){
        dx=(Math.random()-.5)*.15;
        dy=(Math.random()-.5)*.19;
      }
      sky.set([x,y,k%length===0?1.4:.3],i*3);
      x+=dx/length;
      y+=dy/length;
    }
    return new THREE.BufferAttribute(sky,3);
  }

  function assemble(){
    const phone=small.matches, scale=phone ? .19 : navigator.hardwareConcurrency <= 4 ? .8 : 1;
    const coords=[],info=[],lines=[],opacity=[];
    const rand=Math.random, centred=()=>rand()-.5;
    function dot(x,y,z,type,r,a){
      coords.push(x,y,z);
      info.push(rand(),type,r,a);
    }
    function line(a,b,power){
      lines.push(...a,...b);
      opacity.push(power,power);
    }
    function lamp(x,y,z,energy=1,type=1){
      dot(x,y,z,type,phone?3:4.6,2.6*energy);
      // Desktop bloom is local to the brightest emitters to avoid a full-screen blur pass.
      if(!phone){
        dot(x,y,z,type,42,1.7*energy);
        dot(x,y,z,type,112,.26*energy);
      }
    }
    for(let z=-1;z<=1;z++){
      // Three dotted substrates, edge rails, fine etched grid and branching traces.
      for(let i=0;i<8700*scale;i++){
        const u=centred(),v=centred();
        const bright=rand()**5;
        dot(u,v,z+centred()*.034,0,1.37+bright*1.44,.28+bright*.89);
      }
      for(let i=0;i<2800*scale;i++){
        const side=rand()<.5?-.5:.5, depth=rand()**3*.087;
        const [x,y]=rand()<.5?[side,centred()]:[centred(),side];
        dot(x+centred()*.006,y+centred()*.006,z+depth,0,1+rand()*.95,.32+rand()*.87);
      }
      for(let s=0;s<2;s++){
        const v=(a,b,h=z)=>s?[b,a,h]:[a,b,h];
        for(let i=-12;i<=12;i++){
          line(v(-.5,i/24),v(.5,i/24),Math.abs(i)===12?1.3:.155);
          if(Math.abs(i)===12) line(v(-.5,i/24,z+.073),v(.5,i/24,z+.073),.45);
        }
        for(let j=0;j<32;j++){
          const x=centred(),y=centred(),ex=x+centred()*.42,ey=y+centred()*.17;
          line(v(x,y),v(ex,y),.32);
          line(v(ex,y),v(ex,ey),.28);
          dot(...v(ex,ey),1,2.4,1.2);
        }
        for(const side of [-1,1]){
          if(s===0 || side===-1)lamp(...v(.5,side),1.6);
          for(let j=0;j<16;j++){
            const x=centred(),y=side*.5,yy=y+side*(.05+rand()*.45);
            const end=x+centred()*.45;
            line(v(x,y),v(x,yy),.13);
            line(v(x,yy),v(end,yy),.11);
            if(rand()>.92) lamp(...v(end,yy),.45);
            else dot(...v(end,yy),1,2.7,.76);
          }
        }
      }
      lamp(-.5,-.5,z,1.6);
      for(const r of [.12,.245,.375]){
        const box=[[-r,-r,z],[r,-r,z],[r,r,z],[-r,r,z]];
        box.forEach((a,i)=>{line(a,box[(i+1)%4],.72);if(r===.245) lamp(...a);});
      }
      lamp(0,0,z,1.75);
    }
    for(let i=0;i<66;i++){
      const x=i<4?(i%2?-.5:.5):centred(),y=i<4?(i<2?-.5:.5):centred();
      line([x,y,-1],[x,y,1],i<4?.86:.2);
      const p=centred();
      if(i<18) lamp(x,y,p,.9,2);
      for(let j=0;j<12*scale;j++)dot(x,y,p+j*.004,2,1.8,1-j/12);
    }
    stackCount=coords.length/3;
    for(let i=0;i<16600*scale;i++)
      dot(rand()*1.06-.03,centred(),centred()*rand()**3*.19,3,1+rand()**4*1.25,.23+rand()*.59);
    for(let i=0;i<4700*scale;i++)
      dot(rand(),rand(),0,4,rand()>.991&&!phone?14:1+rand()**4*2.2,.1+rand()**3*1.1);
    for(const obj of [points,wires]){
      obj.geometry.dispose();
      obj.geometry=new THREE.BufferGeometry();
    }
    points.geometry.setAttribute('position',new THREE.Float32BufferAttribute(coords,3));
    points.geometry.setAttribute('info',new THREE.Float32BufferAttribute(info,4));
    const count=coords.length/3;
    points.geometry.setAttribute('sky',constellation(count));
    for(const name of ['monogram','glyph','nextGlyph'])
      points.geometry.setAttribute(name,new THREE.BufferAttribute(new Float32Array(count*3),3));
    points.geometry.attributes.monogram.array.set(sampleShape(null,stackCount,phone));
    masks=null;
    wires.geometry.setAttribute('position',new THREE.Float32BufferAttribute(lines,3));
    wires.geometry.setAttribute('light',new THREE.Float32BufferAttribute(opacity,1));
    set('mobile',+phone);
  }

  const model=$('#home .model'), art=$('#impact .number-art'), monogram=$('#contact .monogram');
  const home=$('#home'), impact=$('#impact'), offices=$('#offices'), approach=$('#approach');
  const gallery=$('#architecture'), carousel=$('#architecture .carousel'), process=$('#approach .process'), wins=$('#wins');
  const platforms=$('#platforms'), contact=$('#contact'), labels=$('#layers'), toggle=$('.layers-toggle');
  const pointer=new THREE.Vector2();
  const clamp=x=>Math.max(0,Math.min(1,x));
  const smooth=x=>THREE.MathUtils.smoothstep(x,0,1);
  let width,height,ratio,previous=0,elapsed=0,transition=1,expansion=0,frame=0;
  let samples=0,cost=0,activeUntil=0,autoAt=Infinity,manual=false;
  function resolution(){
    renderer.setPixelRatio(ratio);
    renderer.setSize(width,height,false);
    set('dpr',ratio);
  }
  function resize(){
    width=canvas.clientWidth; height=canvas.clientHeight;
    uniforms.screenSize.value.set(width,height);
    ratio=Math.min(devicePixelRatio,small.matches?1.35:1.75,Math.sqrt(4400000/(width*height)));
    resolution();
    // Older layouts only reserve the numeral slot while the chapter is pinned.
    art.style.removeProperty('min-height');
    if(!art.offsetHeight)art.style.minHeight='min(43vw, 24svh)';
    wake();
  }
  const intro=$('.intro');
  let launchAt=-Infinity;
  function automatic(event) {
    const now=performance.now();
    if(event?.detail && !reduced.matches && scrollY===0) {
      const {points:source,size,cx,cy}=event.detail;
      uniforms.launch.value.set(cx,cy,size);
      const sky=points.geometry.attributes.sky;
      // Every original dot flies. Additional stack particles emerge along the same paths.
      let n=0;
      while(source[n+2])n+=3;
      if(n){
        for(let i=0;i<stackCount*3;i+=3){
          sky.array[i]=source[i%n];
          sky.array[i+1]=source[i%n+1];
          sky.array[i+2]=i<n?source[i+2]:0;
        }
        sky.needsUpdate=true;
        launchAt=now;
      }
    }
    autoAt=now+1150;
    wake();
  }

  function openLayers(amount) {
    const expanded=amount>.5;
    if(!manual && toggle.getAttribute('aria-expanded')!==String(expanded)){
      toggle.setAttribute('aria-expanded',String(expanded));
      toggle.textContent=expanded?'Hide layers':'View layers';
      model.classList.toggle('expanded',expanded);
    }
    // Keep the label leaders locked to the animated plates on either input.
    const show=smooth((amount-.22)*1.65).toFixed(3);
    if(labels.style.getPropertyValue('--show')!==show) labels.style.setProperty('--show',show);
  }
  document.addEventListener('click',event=>{
    if(toggle.contains(event.target)){
      manual=true;
      wake();
    }
  });

  function changeNumber(index,dt) {
    if(!masks)prepareNumbers();
    if(index!==current){
      const {glyph,nextGlyph}=points.geometry.attributes;
      // If the user flicks past a row, continue from the in-flight positions.
      const t=smooth(transition);
      for(let i=0;i<stackCount*3;i++)glyph.array[i]+=(nextGlyph.array[i]-glyph.array[i])*t;
      nextGlyph.array.set(masks[index]);
      glyph.needsUpdate=nextGlyph.needsUpdate=true;
      transition=0;
      current=index;
    }
    transition=reduced.matches?1:clamp(transition+dt/560);
    set('number',transition);
  }

  function draw(now){
    frame=0;
    if(document.hidden)return;
    const still=reduced.matches;
    const hero=model.getBoundingClientRect(), target=art.getBoundingClientRect();
    const end=monogram.getBoundingClientRect(), start=impact.getBoundingClientRect().top;
    const distance=home.offsetHeight-home.firstElementChild.offsetHeight;
    const scroll=distance>0?clamp(scrollY/distance):0;
    const auto=still?1:smooth((now-autoAt)/770);
    const requested=manual?+model.classList.contains('expanded'):auto*.91;
    const desired=still?requested:requested+(1-requested)*scroll;
    const leave=still?Number(hero.bottom<=0):clamp(1-start/height);
    const fade=1-smooth((height-offices.getBoundingClientRect().top)/height);
    const closing=clamp(1-contact.getBoundingClientRect().top/height);
    const arrival=still ? 1 : clamp((now-launchAt)/600);
    set('arrival',arrival);
    const dt=Math.min(80,Math.max(0,now-previous));
    previous=now;
    if(!still){
      elapsed+=dt*.001;
      // Idle frames and background tabs must not bias the DPR governor.
      if(dt>0 && dt<80){
        cost+=dt;
        if(++samples===120){
          if(cost>2620&&ratio>1){ratio=Math.max(1,ratio*.8);resolution();}
          samples=cost=0;
        }
      }
    }

    const route=process.getBoundingClientRect(), deck=carousel.getBoundingClientRect();
    const engine=smooth((height-approach.getBoundingClientRect().top)/height);
    const floorMix=smooth((height-gallery.getBoundingClientRect().top)/height);
    const section=wins.getBoundingClientRect();
    uniforms.winsBounds.value.set(section.top,section.bottom);
    const stars=smooth((height-section.top)/height);
    const starlight=1-.78*smooth((height-platforms.getBoundingClientRect().top)/height);
    if(width<=580){
      uniforms.track.value.set(route.left,route.top,0,route.height);
      uniforms.axis.value.set(1,0);
    }else{
      uniforms.track.value.set(0,route.top,width,0);
      uniforms.axis.value.set(0,1);
    }
    uniforms.deck.value.set(deck.left+deck.width/2,deck.bottom-deck.height*.036,deck.width*1.48,deck.height*.56);
    set('engine',engine);
    set('floorMix',floorMix);
    set('stars',stars);
    set('starlight',starlight*(1-.8*closing));

    expansion=still||!manual?desired:THREE.MathUtils.lerp(expansion,desired,1-Math.exp(-dt/110));
    const showingNumber=still ? target.top<height && target.bottom>0 : leave>0 && fade>0;
    if(showingNumber){
      const active=metrics.findIndex(row=>row.classList.contains('lit'));
      changeNumber(active>=0 && active<values.length?active:0,dt);
    }
    uniforms.centre.value.set(hero.left+hero.width/2,hero.top+hero.height/2);
    uniforms.artCentre.value.set(target.left+target.width/2,target.top+target.height/2);
    uniforms.endCentre.value.set(end.left+end.width/2,end.top+end.height/2);
    if(still)uniforms.tilt.value.set(0,0);
    else uniforms.tilt.value.lerp(pointer,.065);
    set('size',hero.width);
    set('artSize',Math.min(target.width,target.height*2.47));
    set('endSize',Math.min(end.width,end.height*1.9));
    if(closing>0 || still)set('markOpacity',Number(getComputedStyle(monogram).opacity));
    breathe(!still && closing===1,end);
    set('time',still?0:elapsed);
    set('open',expansion);
    if(leave<1)openLayers(expansion*(1-smooth(leave*2)));
    if(still){
      posters(hero,target,end,route,deck);
      return;
    }
    set('dissolve',leave);
    set('fade',fade);
    set('closing',closing);
    layers.visible=wires.visible=leave<1;
    const skip=fade===0 && closing===0?stackCount:0;
    points.geometry.setDrawRange(skip,points.geometry.attributes.position.count-skip);
    renderer.render(scene,camera);
    const opening=leave<1 && (!manual && now<autoAt+770 || Math.abs(expansion-desired)>.001);
    if(!intro.hidden)return;
    if(now<activeUntil || opening || arrival<1 || (showingNumber && transition<1))request();
  }

  // Keep the settled contact poster breathing on the compositor while WebGL sleeps.
  let breath;
  function breathe(active,end){
    if(!active){
      breath?.cancel();
      breath=null;
      return;
    }
    canvas.style.transformOrigin=(end.left+end.width/2)+'px '+(end.top+end.height/2)+'px';
    if(!breath)breath=canvas.animate([{scale:'.98',easing:'ease-in-out'},{scale:'1.02',easing:'ease-in-out'},{scale:'.98'}],
      {duration:6000,iterations:Infinity,delay:-1500,easing:'linear'});
  }

  // Draw each visible poster in its own slot. Two can share the viewport
  // without any interpolation between them, even halfway through a scroll.
  function posters(hero,target,end,route,deck){
    renderer.autoClear=false;
    renderer.clear();
    const visible=rect=>rect.top<height && rect.bottom>0;
    const count=points.geometry.attributes.position.count;
    set('fade',1);
    set('dissolve',1);
    set('closing',0);
    set('engine',+visible(route));
    set('floorMix',+visible(deck));
    set('stars',+(wins.getBoundingClientRect().top<height && !visible(deck)));
    layers.visible=wires.visible=false;
    points.geometry.setDrawRange(stackCount,count-stackCount);
    renderer.render(scene,camera);
    points.geometry.setDrawRange(0,stackCount);
    if(visible(target))renderer.render(scene,camera);
    if(visible(end)){
      set('closing',1);
      renderer.render(scene,camera);
    }
    if(visible(hero)){
      layers.visible=wires.visible=true;
      set('closing',0);
      set('dissolve',0);
      renderer.render(scene,camera);
    }
    renderer.autoClear=true;
  }
  function request(){
    if(!frame&&!document.hidden)frame=requestAnimationFrame(draw);
  }
  function wake(){
    const now=performance.now();
    if(!frame)previous=now;
    activeUntil=now+1500;
    request();
  }
  document.addEventListener('visibilitychange',()=>{
    cancelAnimationFrame(frame);
    frame=0; previous=performance.now();
    if(document.hidden)breath?.pause();
    else {breath?.play();wake();}
  });
  addEventListener('resize',resize);
  addEventListener('scroll',wake,{passive:true});
  addEventListener('pointerdown',()=>{if(!reduced.matches)wake();},{passive:true});
  addEventListener('pointermove',e=>{
    if(!reduced.matches)wake();
    if(!small.matches&&!reduced.matches)pointer.set(e.clientX/width*2-1,e.clientY/height*2-1);
  });
  small.addEventListener('change',()=>{assemble();resize();});
  reduced.addEventListener('change',resize);
  assemble();resize();
  if(intro.hidden)automatic();
  else {
    document.addEventListener('introend',automatic,{once:true});
    intro.dataset.ready='true';
    document.dispatchEvent(new Event('worldready'));
  }
  const layout=new ResizeObserver(wake);
  for(const box of [$('main'),model,art,monogram,carousel])layout.observe(box);
  const highlight=new MutationObserver(wake);
  for(const row of metrics)highlight.observe(row,{attributes:true,attributeFilter:['class']});
  document.fonts.ready.then(()=>{prepareNumbers();wake();});
}
