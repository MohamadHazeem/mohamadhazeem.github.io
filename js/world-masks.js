// Coordinates are fractions of the slot width. Keep a separate budget for the
// one-pixel contour so thinning the interior never breaks a hairline or counter.
export function sampleShape(text, count, phone) {
  const ctx = document.createElement('canvas').getContext('2d',{willReadFrequently:true});
  const width = ctx.canvas.width = 1024, height = ctx.canvas.height = 560;
  ctx.translate(width/2,height/2);
  if (text) {
    ctx.font = '600 420px "Clash Display", sans-serif';
    const bounds = ctx.measureText(text);
    const w = bounds.actualBoundingBoxLeft + bounds.actualBoundingBoxRight;
    const h = bounds.actualBoundingBoxAscent + bounds.actualBoundingBoxDescent;
    const scale = Math.min(980/w, 404/h);
    ctx.scale(scale,scale);
    ctx.fillText(text,bounds.actualBoundingBoxLeft-w/2,bounds.actualBoundingBoxAscent-h/2);
  } else {
    ctx.scale(width/68,width/68);
    ctx.translate(-32.5,-18);
    ctx.fill(new Path2D(document.querySelector('#mark path').getAttribute('d')));
  }
  const pixels = ctx.getImageData(0,0,width,height).data;
  const edge = [];
  let area = 0;
  for (let i=3;i<pixels.length;i+=4) {
    if (pixels[i]<128) continue;
    area++;
    if (pixels[i-4]<128 || pixels[i+4]<128 || pixels[i-4*width]<128 || pixels[i+4*width]<128)
      edge.push((i-3)/4);
  }
  const result = new Float32Array(count*3);
  let used = 0;
  function add(x,y,light) {
    const i = used++*3;
    result[i]=(x-width/2)/width;
    result[i+1]=(y-height/2)/width;
    result[i+2]=light;
  }
  const outline = Math.min(Math.floor(count*.32), Math.ceil(edge.length/(phone?2.2:1.65)));
  for (let i=0;i<outline;i++) {
    const pixel=edge[Math.floor(i*edge.length/outline)];
    add(pixel%width+.5,Math.floor(pixel/width)+.5,1.42);
  }
  // Vary the light with distance from the rim, keeping the faces translucent.
  const step = Math.max(phone?6:3.85,Math.sqrt(area/(count-outline)*1.2));
  for (let y=step/2,row=0;y<height;y+=step*.88,row++) {
    for (let x=step*(row%2)/2;x<width;x+=step) {
      const u=x+step*(Math.random()-.5)*.8, v=y+step*(Math.random()-.5)*.88;
      const i=4*(Math.floor(v)*width+Math.floor(u))+3;
      if (u<0 || u>=width || v>=height || pixels[i]<128 || used>=count) continue;
      let light=.4;
      for(const r of [8,18,32]){
        const d=r*4;
        if(pixels[i-d]<128 || pixels[i+d]<128 || pixels[i-d*width]<128 || pixels[i+d*width]<128)
          light+=.18;
      }
      add(u,v,light);
    }
  }
  // Interleave edges and faces so the stack's planes each receive the full mark.
  for (let i=used-1;i>0;i--) {
    const j=Math.floor(Math.random()*(i+1));
    for(let k=0;k<3;k++){
      const value=result[3*i+k];
      result[3*i+k]=result[3*j+k];
      result[3*j+k]=value;
    }
  }
  return result;
}
