// Bake the destination points once. Stratified samples give thin strokes and
// counters the same density as the broad faces, even on the phone budget.
export function sampleShape(text, count, phone) {
  const ctx = document.createElement('canvas').getContext('2d',{willReadFrequently:true});
  const width = ctx.canvas.width = 1024, height = ctx.canvas.height = 560;
  if (text) {
    ctx.font = '600 420px "Clash Display", sans-serif';
    const bounds = ctx.measureText(text);
    const w = bounds.actualBoundingBoxLeft + bounds.actualBoundingBoxRight;
    const h = bounds.actualBoundingBoxAscent + bounds.actualBoundingBoxDescent;
    const scale = Math.min(980/w, 410/h);
    ctx.translate(width/2,height/2);
    ctx.scale(scale,scale);
    ctx.fillText(text,bounds.actualBoundingBoxLeft-w/2,bounds.actualBoundingBoxAscent-h/2);
  } else {
    ctx.scale(width/68,width/68);
    ctx.fill(new Path2D(document.querySelector('#mark path').getAttribute('d')));
  }
  const pixels = ctx.getImageData(0,0,width,height).data;
  const inside = (x,y)=>pixels[4*(Math.floor(y)*width+Math.floor(x))+3]>127;
  const samples = [];
  const step = text ? (phone ? 5.9 : 3.5) : (phone ? 6.3 : 4.55);
  for (let y=0;y<height;y+=step) for (let x=0;x<width;x+=step) {
    const u=x+step*Math.random()*.8, v=y+step*Math.random()*.8;
    if (!inside(u,v)) continue;
    const edge = !inside(u-step,v)||!inside(u+step,v)||!inside(u,v-step)||!inside(u,v+step);
    samples.push([(u-width/2)/width, (v-(text ? height/2 : width*18/68))/width, edge ? 1.7 : 1]);
  }
  const result = new Float32Array(count*3);
  for (let i=0;i<count && samples.length;i++) {
    const j = Math.floor(Math.random()*samples.length);
    result.set(samples[j],i*3);
    samples[j] = samples[samples.length-1];
    samples.pop();
  }
  return result;
}
