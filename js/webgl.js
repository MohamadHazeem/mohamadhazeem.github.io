import * as THREE from 'three';

const canvas = document.querySelector('#world');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const small = matchMedia('(max-width: 900px)');
const $ = s => document.querySelector(s);
const context = canvas.getContext('webgl2', {alpha:true, antialias:false, powerPreference:'high-performance'});
if (context) build();
else document.body.classList.add('poster');

function build() {
  const renderer = new THREE.WebGLRenderer({canvas,context,alpha:true});
  renderer.setClearColor(0x0b0b0d,1);
  const scene = new THREE.Scene(), camera = new THREE.Camera();
  const uniforms = {};
  for (const [k,v] of Object.entries({
    screenSize:new THREE.Vector2(), tilt:new THREE.Vector2(), centre:new THREE.Vector2(),
    endCentre:new THREE.Vector2(), size:0, endSize:0, time:0, dpr:1, open:0, dissolve:0, closing:0,
    number:0, mobile:0, phase:0
  })) uniforms[k]={value:v};
  const set = (key,x) => uniforms[key].value = x;

  // Orthographic projection shared by the filament network and the point cloud.
  const projection = `
    uniform vec2 screenSize, tilt, centre, endCentre;
    uniform float size, endSize, time, dpr, open, dissolve, closing, number, mobile, phase;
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
      attribute vec2 glyph, monogram;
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
          if(kind>1.5) {
            p.z = (fract(.5+p.z+time*sign(p.x+p.y+.01)*.23)-.5)*2.;
          }
          pos=iso(p);
          strength*=visibility(pos,p.z);
          if(kind<.5) {
            pos+=vec2(sin(f+time),cos(time*.9+f))*size*.0012;
            strength*=.85+.15*cos((p.x+p.y)*13.-time);
          }
          strength*=pulse*mix(1.,1.55,mobile);
          // Brush the plates away into successive typographic silhouettes.
          vec2 goal=centre+glyph*size*.76;
          float m=smoothstep(seed*.26,.72+seed*.28,dissolve);
          vec2 disperse=vec2(sin(f),cos(f))*(.04+seed*.4)*size;
          pos=mix(pos,goal,m)+disperse*(sin(m*3.14159)+number*.55);
          strength=mix(strength,(1.-glow)*(.18+seed*.47)*pulse,m);
          radius=mix(radius,1.35,m);
          strength*=1.-smoothstep(.04,.75,phase);
          radius*=clamp(size/560.,.77,1.6);
        } else if(kind<3.5) {
          // Low ribbons sweep across the intervening chapters.
          float x=p.x, v=p.y;
          float t=time*.23+phase*1.3;
          float y=.864+.066*sin(x*8.+t+v*1.9)+.047*cos(x*11.-v*1.9-t*.5)
            +v*.062+(x-.48)*v*.26+sin(x*4.+v*3.+t)*.043;
          y-=.25*smoothstep(.8,1.15,x);
          y+=.12*sin(phase*1.6+x*5.)*min(1.,phase);
          pos=vec2(x,y+p.z)*screenSize;
          strength*=pulse*(.53+.68*smoothstep(.24,.75,x))*(1.-.7*dissolve);
        } else {
          pos=p.xy*screenSize+vec2(sin(time*.13+f),cos(time*.15+f))*12.;
          strength*=pulse*(.23+.77*smoothstep(.22,.67,p.x))*(1.-dissolve*.56);
        }
        if(closing>0. && kind<2.5) {
          float m=smoothstep(.07+seed*.25,.67+seed*.29,closing);
          pos=endCentre+(monogram+(1.-m)*vec2(cos(f),sin(f))*(seed+.3))*endSize;
          strength=m*(.19+seed*.52)*pulse*(1.-glow);
          radius=1.+seed*1.25;
        }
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
        energy=light*visibility(iso(position),position.z)*(1.-smoothstep(0.,.65,dissolve));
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
        float power=(.083+rim*.15+glint*.31)*occlusion;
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

  // Sample a text mask only when a metric changes, never during a steady frame.
  const ctx = document.createElement('canvas').getContext('2d',{willReadFrequently:true});
  ctx.canvas.width=600; ctx.canvas.height=300;
  function mask(text){
    ctx.clearRect(0,0,600,300);
    ctx.textAlign='center';
    ctx.font='600 274px "Clash Display", Arial';
    ctx.fillText(text,300,244,580);
    const pixels=ctx.getImageData(0,0,600,300).data;
    const coords=[];
    for(let i=0;i<pixels.length;i+=4) if(pixels[i+3]>120) coords.push(i/4);
    const attr=new Float32Array(points.geometry.attributes.position.count*2);
    for(let i=0;i<attr.length;i+=2){
      const index=coords[Math.floor(Math.random()*coords.length)];
      attr[i]=(index%600-300)/600;
      attr[i+1]=(Math.floor(index/600)-150)/600;
    }
    return new THREE.BufferAttribute(attr,2);
  }
  const values=[...document.querySelectorAll('.metric strong span')].map(el=>el.getAttribute("aria-label") || el.textContent);
  let current=0;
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
    points.geometry.setAttribute('glyph',mask(values[current]));
    points.geometry.setAttribute('monogram',mask('MH'));
    wires.geometry.setAttribute('position',new THREE.Float32BufferAttribute(lines,3));
    wires.geometry.setAttribute('light',new THREE.Float32BufferAttribute(opacity,1));
    set('mobile',+phone);
  }

  const art=$('.number-art');
  const model=$('.model'), monogram=$('.monogram'), home=$('#home'), impact=$('#impact'), contact=$('#contact');
  const pointer=new THREE.Vector2();
  let width,height,ratio,previous=0,elapsed=0,transition=0,expansion=0,visible=false,frame=0;
  let samples=0,cost=0;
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
    request();
  }
  const clamp=x=>Math.max(0,Math.min(1,x));
  function draw(now){
    frame=0;
    if(document.hidden||!visible)return;
    const dt=Math.min(80,now-previous);
    previous=now;
    if(!reduced.matches){
      elapsed+=dt*.001;
      if(dt>0 && ++samples<=120)cost+=dt;
      if(samples===120){
        if(cost>2620&&ratio>1){ratio=Math.max(1,ratio*.8);resolution();}
        samples=cost=0;
      }
    }
    const hero=model.getBoundingClientRect(), end=monogram.getBoundingClientRect();
    const distance=home.offsetHeight-home.firstElementChild.offsetHeight;
    const metricDistance=impact.offsetHeight-impact.firstElementChild.offsetHeight;
    const start=impact.getBoundingClientRect().top;
    const progress=metricDistance>0?clamp(-start/metricDistance):0;
    const index=Math.min(4,Math.floor(progress*5));
    if(current!==index){
      current=index;
      points.geometry.setAttribute('glyph',mask(values[index]));
      transition=1;
    }
    transition=reduced.matches?0:Math.max(0,transition-dt*.002);
    const leave=reduced.matches?0:clamp(1-start/height);
    const phase=reduced.matches?0:Math.max(0,(-start-metricDistance)/height);
    const enter=reduced.matches?Number(contact.getBoundingClientRect().top<height):clamp(1-contact.getBoundingClientRect().top/height);
    const desired=distance>0?clamp(scrollY/distance):+model.classList.contains('expanded');
    expansion=distance>0||reduced.matches?desired:expansion+(desired-expansion)*.12;
    const target=art.getBoundingClientRect();
    const mix=THREE.MathUtils.lerp;
    uniforms.centre.value.set(mix(hero.left+hero.width/2,target.left+hero.width*.375,leave),mix(hero.top+hero.height*.5,target.height?target.top+target.height*.5:-height,leave));
    uniforms.endCentre.value.set(end.left+end.width/2,end.top+end.height*.5);
    uniforms.tilt.value.lerp(pointer,.065);
    set('size',hero.width);set('endSize',end.width);
    set('time',elapsed);set('open',expansion);set('phase',phase);
    set('dissolve',leave);set('number',transition);set('closing',enter);
    renderer.render(scene,camera);
    if(!reduced.matches)request();
  }
  function request(){
    if(!frame&&visible&&!document.hidden)frame=requestAnimationFrame(draw);
  }
  function resume(){
    cancelAnimationFrame(frame);frame=0;previous=performance.now();request();
  }
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;resume();}).observe(canvas);
  document.addEventListener('visibilitychange',resume);
  $('.layers-toggle').addEventListener('click',request);
  addEventListener('resize',resize);
  addEventListener('scroll',request,{passive:true});
  addEventListener('pointermove',e=>{
    if(!small.matches&&!reduced.matches)pointer.set(e.clientX/width*2-1,e.clientY/height*2-1);
  });
  small.addEventListener('change',assemble);
  reduced.addEventListener('change',resize);
  assemble();resize();
  document.fonts.ready.then(()=>{
    points.geometry.setAttribute('monogram',mask('MH'));
    request();
  });
}
