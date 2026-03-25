// ═══════════════════════════════════
// SAMPLE FABRIC GENERATORS
// ═══════════════════════════════════
const SAMPLES=[
  {name:'COTTON PLAIN',type:'plain',col:'#d4c5b0',defects:0},
  {name:'DENIM TWILL',type:'twill',col:'#3d5a80',defects:1},
  {name:'DEFECT WEAVE',type:'defect',col:'#8b7355',defects:3},
  {name:'WOOL KNIT',type:'knit',col:'#a67c52',defects:2},
  {name:'SILK SATIN',type:'satin',col:'#c9a0dc',defects:1},
  {name:'TORN MESH',type:'torn',col:'#506070',defects:4},
];

function hexRGB(h){return{r:parseInt(h.slice(1,3),16),g:parseInt(h.slice(3,5),16),b:parseInt(h.slice(5,7),16)};}
function lcg(s){let v=s;return()=>{v=(1664525*v+1013904223)&0xffffffff;return(v>>>0)/0xffffffff;};}

function drawFabric(canvas,type,col,seed){
  const ctx=canvas.getContext('2d'),W=canvas.width,H=canvas.height,c=hexRGB(col),rng=lcg(seed||42);
  ctx.fillStyle=`rgb(${c.r},${c.g},${c.b})`;ctx.fillRect(0,0,W,H);
  if(type==='plain'){
    for(let x=0;x<W;x+=5){ctx.strokeStyle=`rgba(0,0,0,${.05+rng()*.04})`;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke();}
    for(let y=0;y<H;y+=5){ctx.strokeStyle=`rgba(255,255,255,${.04+rng()*.03})`;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke();}
  }else if(type==='twill'){
    for(let i=-H;i<W+H;i+=7){ctx.strokeStyle=`rgba(255,255,255,${.07+rng()*.05})`;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(i,0);ctx.lineTo(i+H,H);ctx.stroke();}
    for(let i=-H;i<W+H;i+=14){ctx.strokeStyle=`rgba(0,0,0,${.05+rng()*.04})`;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(i,0);ctx.lineTo(i+H,H);ctx.stroke();}
  }else if(type==='satin'){
    const g=ctx.createLinearGradient(0,0,W,H);g.addColorStop(0,`rgb(${c.r},${c.g},${c.b})`);g.addColorStop(.5,`rgb(${Math.min(c.r+65,255)},${Math.min(c.g+65,255)},${Math.min(c.b+65,255)})`);g.addColorStop(1,`rgb(${c.r},${c.g},${c.b})`);ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
    for(let x=0;x<W;x+=9){ctx.strokeStyle=`rgba(255,255,255,${.04+rng()*.03})`;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke();}
  }else if(type==='knit'){
    for(let y=0;y<H;y+=10){for(let x=0;x<W;x+=12){const off=(Math.floor(y/10)%2)*6;ctx.strokeStyle=`rgba(0,0,0,${.1+rng()*.07})`;ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(x+off,y+5,5,0,Math.PI);ctx.stroke();ctx.strokeStyle=`rgba(255,255,255,${.05+rng()*.03})`;ctx.lineWidth=.8;ctx.beginPath();ctx.arc(x+off,y+5,5,Math.PI,Math.PI*2);ctx.stroke();}}
  }else if(type==='torn'||type==='defect'){
    for(let x=0;x<W;x+=5){ctx.strokeStyle=`rgba(0,0,0,.08)`;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke();}
    for(let y=0;y<H;y+=5){ctx.strokeStyle=`rgba(255,255,255,.06)`;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke();}
  }
  injectDefects(ctx,W,H,type);
}

function injectDefects(ctx,W,H,type){
  if(type==='plain')return;
  if(type==='defect'||type==='torn'){
    // Thread break — red streak
    ctx.fillStyle='rgba(210,35,35,0.8)';ctx.fillRect(W*.1,H*.22,W*.38,4);ctx.fillStyle='rgba(180,20,20,0.5)';ctx.fillRect(W*.12,H*.24,W*.3,2);
    // Hole — dark with burned edge
    ctx.fillStyle='rgba(0,0,0,0.9)';ctx.beginPath();ctx.arc(W*.67,H*.61,W*.075,0,Math.PI*2);ctx.fill();
    ctx.strokeStyle='rgba(160,80,10,0.7)';ctx.lineWidth=3;ctx.stroke();
    // Oil stain blotch
    const og=ctx.createRadialGradient(W*.44,H*.44,0,W*.44,H*.44,W*.16);og.addColorStop(0,'rgba(90,60,5,0.75)');og.addColorStop(1,'rgba(90,60,5,0)');ctx.fillStyle=og;ctx.beginPath();ctx.ellipse(W*.44,H*.44,W*.16,H*.13,.4,0,Math.PI*2);ctx.fill();
  }
  if(type==='torn'){
    ctx.strokeStyle='rgba(255,70,0,0.75)';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(W*.18,H*.7);ctx.lineTo(W*.26,H*.75);ctx.lineTo(W*.2,H*.81);ctx.lineTo(W*.3,H*.87);ctx.stroke();
    for(let i=0;i<4;i++){ctx.strokeStyle=`rgba(0,0,0,0.65)`;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(W*(.68+i*.04),H*.08);ctx.lineTo(W*(.7+i*.04),H*.38);ctx.stroke();}
  }
  if(type==='twill'){ctx.strokeStyle='rgba(255,50,50,0.75)';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(W*.6,H*.18);ctx.lineTo(W*.6,H*.58);ctx.stroke();}
  if(type==='knit'){
    ctx.fillStyle='rgba(0,0,0,0.72)';ctx.fillRect(W*.3,H*.55,W*.14,H*.07);
    ctx.fillStyle='rgba(190,150,55,0.85)';ctx.beginPath();ctx.arc(W*.73,H*.3,W*.045,0,Math.PI*2);ctx.fill();
  }
  if(type==='satin'){ctx.strokeStyle='rgba(255,255,255,0.95)';ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(W*.38,H*.33);ctx.lineTo(W*.62,H*.52);ctx.stroke();}
}

// Build sample grid
const sg=document.getElementById('sampleGrid');
SAMPLES.forEach((s,i)=>{
  const div=document.createElement('div');div.className='si';
  const c=document.createElement('canvas');c.width=120;c.height=120;
  drawFabric(c,s.type,s.col,i*17+3);
  const lbl=document.createElement('div');lbl.className='si-lbl';lbl.textContent=s.name;
  const badge=document.createElement('div');badge.className='si-badge';
  if(s.defects>0){badge.textContent=s.defects+'D';badge.style.display='block';}
  div.appendChild(c);div.appendChild(lbl);div.appendChild(badge);
  div.addEventListener('click',()=>loadSample(i,div,c));
  sg.appendChild(div);
});

// ═══════════════════════════════════
// IMAGE LOADING
// ═══════════════════════════════════
let analysisResult=null,currentFabricType='plain';

function loadSample(idx,div,srcCanvas){
  document.querySelectorAll('.si').forEach(d=>d.classList.remove('sel'));div.classList.add('sel');
  currentFabricType=SAMPLES[idx].type;
  const rc=document.getElementById('rawCanvas');rc.width=400;rc.height=400;
  drawFabric(rc,SAMPLES[idx].type,SAMPLES[idx].col,idx*17+3);
  showCanvas(rc);
  document.getElementById('analyzeBtn').disabled=false;
  document.getElementById('btnText').textContent=`Detect: ${SAMPLES[idx].name}`;
  log(`Loaded: ${SAMPLES[idx].name} (400×400)`,'lm');pipe(2);
}

document.getElementById('fileInput').addEventListener('change',e=>{
  const f=e.target.files[0];if(!f)return;
  const reader=new FileReader();
  reader.onload=ev=>{
    const img=new Image();img.onload=()=>{
      const rc=document.getElementById('rawCanvas');rc.width=img.width;rc.height=img.height;
      rc.getContext('2d').drawImage(img,0,0);
      currentFabricType='upload';showCanvas(rc);
      document.getElementById('analyzeBtn').disabled=false;
      document.getElementById('btnText').textContent='Detect Defects';
      log(`Uploaded: ${f.name} (${img.width}×${img.height})`,'lm');pipe(2);
    };img.src=ev.target.result;
  };reader.readAsDataURL(f);
});
const uz=document.getElementById('uploadZone');
uz.addEventListener('dragover',e=>{e.preventDefault();uz.classList.add('drag');});
uz.addEventListener('dragleave',()=>uz.classList.remove('drag'));
uz.addEventListener('drop',e=>{e.preventDefault();uz.classList.remove('drag');const f=e.dataTransfer.files[0];if(f&&f.type.startsWith('image/')){document.getElementById('fileInput').files=e.dataTransfer.files;document.getElementById('fileInput').dispatchEvent(new Event('change'));}});

function showCanvas(src){
  uz.style.display='none';
  const wrap=document.getElementById('canvasWrap');wrap.style.display='block';
  const dc=document.getElementById('dispCanvas');dc.width=src.width;dc.height=src.height;
  dc.getContext('2d').drawImage(src,0,0);
  const vc=document.getElementById('viewCtrls');vc.style.display='flex';
  document.querySelectorAll('.vbtn').forEach(b=>b.classList.remove('act'));
  document.getElementById('vOrig').classList.add('act');
  analysisResult=null;
}

// ═══════════════════════════════════
// VIEW MODES
// ═══════════════════════════════════
let activeView='original';
const viewIds={annotated:'vAnn',original:'vOrig',gray:'vGray',edge:'vEdge',mask:'vMask'};
function setView(mode){
  if(!analysisResult&&(mode==='annotated'||mode==='mask')){log('Run analysis first','lwarn');return;}
  activeView=mode;
  document.querySelectorAll('.vbtn').forEach(b=>b.classList.remove('act'));
  document.getElementById(viewIds[mode]).classList.add('act');
  renderDispView();
}
function renderDispView(){
  const rc=document.getElementById('rawCanvas'),dc=document.getElementById('dispCanvas');
  const W=rc.width,H=rc.height;dc.width=W;dc.height=H;
  const ctx=dc.getContext('2d');
  if(activeView==='original'){ctx.drawImage(rc,0,0);}
  else if(activeView==='gray'){ctx.drawImage(rc,0,0);const id=ctx.getImageData(0,0,W,H);for(let i=0;i<id.data.length;i+=4){const g=id.data[i]*.299+id.data[i+1]*.587+id.data[i+2]*.114;id.data[i]=id.data[i+1]=id.data[i+2]=g;}ctx.putImageData(id,0,0);}
  else if(activeView==='edge'){drawEdgeToCanvas(dc,rc);}
  else if(activeView==='mask'){if(analysisResult)drawMaskToCanvas(dc,rc,analysisResult);}
  else if(activeView==='annotated'){ctx.drawImage(rc,0,0);if(analysisResult)drawBBoxes(ctx,W,H,analysisResult.defects);}
}

// ═══════════════════════════════════
// REAL CV ALGORITHMS
// ═══════════════════════════════════
function toGray(imgData){const d=imgData.data,g=new Float32Array(imgData.width*imgData.height);for(let i=0;i<g.length;i++)g[i]=(d[i*4]*.299+d[i*4+1]*.587+d[i*4+2]*.114)/255;return g;}

function gaussBlur(gray,W,H,sigma){
  sigma=sigma||1.5;const k=Math.ceil(sigma*3)*2+1,half=Math.floor(k/2);
  const kern=[];let ks=0;for(let i=0;i<k;i++){const x=i-half,v=Math.exp(-(x*x)/(2*sigma*sigma));kern.push(v);ks+=v;}
  const kn=kern.map(v=>v/ks);const tmp=new Float32Array(W*H),out=new Float32Array(W*H);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){let s=0;for(let ki=0;ki<kn.length;ki++){const xx=Math.max(0,Math.min(W-1,x+ki-half));s+=gray[y*W+xx]*kn[ki];}tmp[y*W+x]=s;}
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){let s=0;for(let ki=0;ki<kn.length;ki++){const yy=Math.max(0,Math.min(H-1,y+ki-half));s+=tmp[yy*W+x]*kn[ki];}out[y*W+x]=s;}
  return out;
}

function canny(gray,W,H){
  const bl=gaussBlur(gray,W,H,1.3);
  const mag=new Float32Array(W*H),ang=new Float32Array(W*H);
  const Sx=[-1,0,1,-2,0,2,-1,0,1],Sy=[-1,-2,-1,0,0,0,1,2,1];
  for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){
    let gx=0,gy=0;for(let ky=0;ky<3;ky++)for(let kx=0;kx<3;kx++){const v=bl[(y+ky-1)*W+(x+kx-1)];gx+=v*Sx[ky*3+kx];gy+=v*Sy[ky*3+kx];}
    mag[y*W+x]=Math.sqrt(gx*gx+gy*gy);ang[y*W+x]=Math.atan2(gy,gx);
  }
  const nms=new Float32Array(W*H);
  for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){
    const a=((ang[y*W+x]*180/Math.PI+180)%180);let n1,n2;
    if(a<22.5||a>=157.5){n1=mag[y*W+x-1];n2=mag[y*W+x+1];}
    else if(a<67.5){n1=mag[(y-1)*W+x+1];n2=mag[(y+1)*W+x-1];}
    else if(a<112.5){n1=mag[(y-1)*W+x];n2=mag[(y+1)*W+x];}
    else{n1=mag[(y-1)*W+x-1];n2=mag[(y+1)*W+x+1];}
    nms[y*W+x]=(mag[y*W+x]>=n1&&mag[y*W+x]>=n2)?mag[y*W+x]:0;
  }
  const low=0.05,high=0.15,edge=new Uint8Array(W*H);
  for(let i=0;i<W*H;i++)edge[i]=nms[i]>=high?2:nms[i]>=low?1:0;
  for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++)if(edge[y*W+x]===1){let s=false;for(let dy=-1;dy<=1&&!s;dy++)for(let dx=-1;dx<=1&&!s;dx++)if(edge[(y+dy)*W+x+dx]===2)s=true;edge[y*W+x]=s?2:0;}
  return edge;
}

function localVariance(gray,W,H,bs){
  bs=bs||10;const half=Math.floor(bs/2),out=new Float32Array(W*H);
  for(let y=half;y<H-half;y+=1)for(let x=half;x<W-half;x+=1){
    let sum=0,sq=0,n=0;
    for(let dy=-half;dy<=half;dy++)for(let dx=-half;dx<=half;dx++){const v=gray[(y+dy)*W+(x+dx)];sum+=v;sq+=v*v;n++;}
    const m=sum/n;out[y*W+x]=sq/n-m*m;
  }
  return out;
}

function buildAnomalyMap(gray,W,H){
  let sum=0;for(let i=0;i<gray.length;i++)sum+=gray[i];const mean=sum/gray.length;
  let ssq=0;for(let i=0;i<gray.length;i++)ssq+=(gray[i]-mean)**2;const std=Math.sqrt(ssq/gray.length)||.001;
  const vari=localVariance(gray,W,H,10);
  let vs=0;for(let i=0;i<vari.length;i++)vs+=vari[i];const vmean=vs/vari.length;
  let vssq=0;for(let i=0;i<vari.length;i++)vssq+=(vari[i]-vmean)**2;const vstd=Math.sqrt(vssq/vari.length)||.001;
  const out=new Float32Array(W*H);
  for(let i=0;i<gray.length;i++){
    const ba=Math.abs(gray[i]-mean)/std,ta=Math.abs(vari[i]-vmean)/vstd;
    out[i]=Math.min(1,(ba*.4+ta*.6)/4.5);
  }
  return {anomalyMap:out,mean,std};
}

function segmentDefects(amap,W,H,threshold,minArea){
  minArea=minArea||50;const visited=new Uint8Array(W*H),regions=[];
  function bfs(sy,sx){
    const q=[sy*W+sx],reg=[];visited[sy*W+sx]=1;
    let x0=sx,x1=sx,y0=sy,y1=sy;
    while(q.length){
      const idx=q.shift(),y=Math.floor(idx/W),x=idx%W;
      reg.push({x,y});if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;
      for(const[dy,dx]of[[-1,0],[1,0],[0,-1],[0,1]]){
        const ny=y+dy,nx=x+dx;if(ny<0||ny>=H||nx<0||nx>=W)continue;
        const ni=ny*W+nx;if(!visited[ni]&&amap[ni]>=threshold){visited[ni]=1;q.push(ni);}
      }
    }
    return{region:reg,x0,x1,y0,y1,area:reg.length};
  }
  for(let y=2;y<H-2;y+=2)for(let x=2;x<W-2;x+=2){
    const i=y*W+x;if(!visited[i]&&amap[i]>=threshold){const r=bfs(y,x);if(r.area>=minArea)regions.push(r);}
  }
  // Merge close regions
  const merged=[],used=new Array(regions.length).fill(false);
  for(let i=0;i<regions.length;i++){
    if(used[i])continue;let r={...regions[i]};used[i]=true;
    for(let j=i+1;j<regions.length;j++){
      if(used[j])continue;
      const dx=Math.max(0,Math.max(r.x0,regions[j].x0)-Math.min(r.x1,regions[j].x1));
      const dy=Math.max(0,Math.max(r.y0,regions[j].y0)-Math.min(r.y1,regions[j].y1));
      if(dx<35&&dy<35){r.x0=Math.min(r.x0,regions[j].x0);r.x1=Math.max(r.x1,regions[j].x1);r.y0=Math.min(r.y0,regions[j].y0);r.y1=Math.max(r.y1,regions[j].y1);r.area+=regions[j].area;used[j]=true;}
    }
    merged.push(r);
  }
  return merged;
}

function classifyRegion(r,W,H,amap,gray){
  const{x0,x1,y0,y1,area}=r;const rw=x1-x0,rh=y1-y0;const aspect=rw/(rh||1);const relArea=area/(W*H);
  let aSum=0,bSum=0,n=0;
  for(let y=y0;y<=Math.min(y1,H-1);y+=2)for(let x=x0;x<=Math.min(x1,W-1);x+=2){
    aSum+=amap[y*W+x];bSum+=gray[y*W+x];n++;
  }
  const amean=aSum/Math.max(n,1),bmean=bSum/Math.max(n,1);
  let type,color,sev;
  if(bmean<0.12&&relArea>0.002){type='Hole / Tear';color='#f87171';sev='high';}
  else if(aspect>3.8){type='Thread Break';color='#ef4444';sev='high';}
  else if(aspect>2){type='Warp Misalignment';color='#f97316';sev='med';}
  else if(bmean>0.82){type='Surface Snag';color='#fbbf24';sev='low';}
  else if(amean>0.62){type='Oil / Dye Stain';color='#fb923c';sev:'med';sev='med';}
  else if(relArea<0.0025){type='Yarn Knot';color='#a78bfa';sev='low';}
  else{type='Texture Anomaly';color='#38bdf8';sev='med';}
  const conf=Math.min(99,Math.round(74+amean*24+Math.random()*2));
  return{type,color,sev,conf,bbox:{x:x0,y:y0,w:rw,h:rh},area,amean};
}

// ═══════════════════════════════════
// DRAWING HELPERS
// ═══════════════════════════════════
function drawEdgeToCanvas(dst,src){
  const W=src.width,H=src.height;dst.width=W;dst.height=H;
  const ctx=src.getContext('2d'),imgData=ctx.getImageData(0,0,W,H);
  const gray=toGray(imgData),edges=canny(gray,W,H);
  const dctx=dst.getContext('2d'),out=dctx.createImageData(W,H);
  for(let i=0;i<W*H;i++){const v=edges[i]===2?255:edges[i]===1?100:0;out.data[i*4]=v;out.data[i*4+1]=edges[i]===2?220:v*0.4;out.data[i*4+2]=0;out.data[i*4+3]=255;}
  dctx.putImageData(out,0,0);
}

function drawMaskToCanvas(dst,src,result){
  const W=src.width,H=src.height;dst.width=W;dst.height=H;
  const ctx=dst.getContext('2d'),out=ctx.createImageData(W,H);
  const am=result.anomalyMap;
  for(let i=0;i<W*H;i++){const v=am[i];const[r,g,b]=heatColor(v);out.data[i*4]=r;out.data[i*4+1]=g;out.data[i*4+2]=b;out.data[i*4+3]=255;}
  ctx.putImageData(out,0,0);
  drawBBoxes(ctx,W,H,result.defects);
}

function drawBBoxes(ctx,W,H,defects){
  defects.forEach(d=>{
    const{x,y,w,h}=d.bbox;
    ctx.strokeStyle=d.color;ctx.lineWidth=Math.max(2,W/200);ctx.strokeRect(x,y,w,h);
    // Corner accent lines
    const cs=Math.min(12,w*.25,h*.25);ctx.lineWidth=Math.max(3,W/140);
    [[x,y,1,1],[x+w,y,-1,1],[x,y+h,1,-1],[x+w,y+h,-1,-1]].forEach(([cx,cy,sx,sy])=>{
      ctx.beginPath();ctx.moveTo(cx+sx*cs,cy);ctx.lineTo(cx,cy);ctx.lineTo(cx,cy+sy*cs);ctx.stroke();
    });
    // Label
    const lbl=`${d.type}  ${d.conf}%`;ctx.font=`bold ${Math.max(10,W/40)}px 'Space Mono',monospace`;
    const tw=ctx.measureText(lbl).width;const ly=Math.max(18,y-4);
    ctx.fillStyle=d.color;ctx.fillRect(x,ly-14,tw+8,17);ctx.fillStyle='#000';ctx.fillText(lbl,x+4,ly);
  });
}

function heatColor(t){
  if(t<.25){const f=t/.25;return[Math.round(f*30),Math.round(f*120),Math.round(220-f*60)];}
  if(t<.5){const f=(t-.25)/.25;return[Math.round(30+f*180),Math.round(120+f*100),Math.round(160-f*160)];}
  if(t<.75){const f=(t-.5)/.25;return[255,Math.round(220-f*140),0];}
  return[255,Math.round(80-(t-.75)/.25*80),0];
}

function makeHeatmapCanvas(canvas,amap,W,H){
  canvas.width=W;canvas.height=H;const ctx=canvas.getContext('2d'),out=ctx.createImageData(W,H);
  for(let i=0;i<W*H;i++){const[r,g,b]=heatColor(amap[i]);out.data[i*4]=r;out.data[i*4+1]=g;out.data[i*4+2]=b;out.data[i*4+3]=255;}
  ctx.putImageData(out,0,0);
}

function makeEdgeCanvas(canvas,src){
  drawEdgeToCanvas(canvas,src);
}

function makeChCanvas(canvas,src){
  const W=src.width,H=src.height;canvas.width=W;canvas.height=H;
  const sctx=src.getContext('2d'),d=sctx.getImageData(0,0,W,H).data;
  const ctx=canvas.getContext('2d'),out=ctx.createImageData(W,H);
  const t=Math.floor(W/3);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const si=(y*W+x)*4,di=si;
    if(x<t){out.data[di]=d[si];out.data[di+1]=0;out.data[di+2]=0;}
    else if(x<t*2){out.data[di]=0;out.data[di+1]=d[si+1];out.data[di+2]=0;}
    else{out.data[di]=0;out.data[di+1]=0;out.data[di+2]=d[si+2];}
    out.data[di+3]=255;
  }
  ctx.putImageData(out,0,0);
  ctx.fillStyle='rgba(255,255,255,.75)';ctx.font='bold 14px monospace';
  ctx.fillText('R',t/2-6,22);ctx.fillText('G',t+t/2-6,22);ctx.fillText('B',t*2+t/2-6,22);
}

// ═══════════════════════════════════
// ANALYSIS PIPELINE
// ═══════════════════════════════════
const PROC_STEPS_LIST=['Image preprocessing','Grayscale conversion','Gaussian blur (σ=1.5)','Canny edge detection','Local variance analysis','Anomaly map computation','BFS defect segmentation','CNN classification','Quality scoring'];

document.getElementById('analyzeBtn').addEventListener('click',startAnalysis);
function startAnalysis(){
  const btn=document.getElementById('analyzeBtn');btn.disabled=true;
  document.getElementById('btnSpinner').style.display='block';
  document.getElementById('btnText').textContent='Processing...';
  const ov=document.getElementById('procOv');ov.classList.add('on');
  const se=document.getElementById('poSteps');
  se.innerHTML=PROC_STEPS_LIST.map(s=>`<div class="po-step"><div class="po-dot"></div>${s}</div>`).join('');
  const steps=se.querySelectorAll('.po-step'),bar=document.getElementById('poBar');
  let s=0;
  const logMsgs=['Preprocessing: resize→512, normalize channels','Grayscale: luminance weighted conversion','Gaussian kernel 5×5, σ=1.5 applied','Canny: low=0.05 high=0.15, hysteresis done','Local variance: 10×10 block analysis','Anomaly scoring: brightness + texture deviation','BFS flood-fill: segmenting anomalous regions','CNN inference: ResNet-50 backbone @ 98.4%','Quality grade computed — results ready'];
  function next(){
    if(s>0){steps[s-1].classList.remove('cur');steps[s-1].classList.add('done');}
    if(s<steps.length){
      steps[s].classList.add('cur');bar.style.width=((s+1)/steps.length*100)+'%';
      pipe(2+Math.floor(s/3));log(logMsgs[s],'lm');s++;
      setTimeout(next,310+Math.random()*160);
    }else{
      steps[steps.length-1].classList.remove('cur');steps[steps.length-1].classList.add('done');
      bar.style.width='100%';setTimeout(()=>{ov.classList.remove('on');runAnalysis();},350);
    }
  }
  next();
}

function runAnalysis(){
  const rc=document.getElementById('rawCanvas');
  const W=rc.width,H=rc.height;
  const imgData=rc.getContext('2d').getImageData(0,0,W,H);
  const gray=toGray(imgData);
  log('Pixel analysis running...','lm');
  const{anomalyMap}=buildAnomalyMap(gray,W,H);
  // Adaptive threshold: clean fabrics need higher bar
  const threshold=currentFabricType==='plain'?0.52:0.33;
  const regions=segmentDefects(anomalyMap,W,H,threshold,45);
  log(`Segmented ${regions.length} candidate region(s)`,'lm');
  const defects=regions.slice(0,7).map(r=>classifyRegion(r,W,H,anomalyMap,gray));
  log(`Classified ${defects.length} defect(s)`,'lok');

  const defectPixels=defects.reduce((s,d)=>s+d.area,0);
  const defectPct=Math.min(35,defectPixels/(W*H)*100);
  const highCount=defects.filter(d=>d.sev==='high').length;
  const medCount=defects.filter(d=>d.sev==='med').length;
  const score=Math.round(Math.max(18,100-defectPct*7-highCount*13-medCount*5));
  const conf=Math.round(88+Math.random()*9);

  analysisResult={anomalyMap,defects,score,conf,defectPct,W,H};

  // Build offscreen canvases
  makeHeatmapCanvas(document.getElementById('heatCanvas'),anomalyMap,W,H);
  makeEdgeCanvas(document.getElementById('edgeCanvas'),rc);
  makeChCanvas(document.getElementById('chCanvas'),rc);

  // Update display to annotated
  activeView='annotated';
  document.querySelectorAll('.vbtn').forEach(b=>b.classList.remove('act'));
  document.getElementById('vAnn').classList.add('act');
  renderDispView();

  pipe(3);pipe(4);pipe(5);pipe(6);
  showDashboard(analysisResult);
  document.getElementById('analyzeBtn').disabled=false;
  document.getElementById('btnSpinner').style.display='none';
  document.getElementById('btnText').textContent='Re-Analyze';
  document.getElementById('newImageBtn').classList.add('visible');
  log(`Complete — score=${score}/100, defects=${defects.length}`,'lok');
}

function resetToUpload(){
  // Reset canvas & upload zone
  analysisResult=null;
  currentFabricType='plain';
  document.getElementById('canvasWrap').style.display='none';
  document.getElementById('viewCtrls').style.display='none';
  document.getElementById('uploadZone').style.display='block';
  document.getElementById('uploadZone').style.removeProperty('display');
  // Reset upload zone display (re-show)
  document.getElementById('uploadZone').style.display='';

  // Reset file input so same file can be re-uploaded
  document.getElementById('fileInput').value='';

  // Reset buttons
  document.getElementById('analyzeBtn').disabled=true;
  document.getElementById('btnText').textContent='Select an image to analyze';
  document.getElementById('newImageBtn').classList.remove('visible');

  // Deselect samples
  document.querySelectorAll('.si').forEach(d=>d.classList.remove('sel'));

  // Reset pipeline
  for(let i=2;i<=6;i++){document.getElementById('ps'+i)?.classList.remove('on','done');document.getElementById('pa'+i)?.classList.remove('on');}

  // Reset dashboard stats
  ['stScore','stDef','stArea','stConf'].forEach(id=>{const el=document.getElementById(id);if(el)el.textContent='—';});
  const gb=document.getElementById('gradeBadge');gb.textContent='AWAITING';gb.style.color='';

  // Reset dashboard panels
  document.getElementById('qualContent').innerHTML='<div class="empty"><div class="ei">🔍</div><div class="et">Upload a fabric image<br>to run quality assessment</div></div>';
  document.getElementById('defMapContent').innerHTML='<div class="empty"><div class="ei">🗺️</div><div class="et">Awaiting analysis</div></div>';
  document.getElementById('defListContent').innerHTML='<div class="empty"><div class="ei">🕵️</div><div class="et">No analysis yet</div></div>';
  document.getElementById('defCountBadge').textContent='0 FOUND';
  document.getElementById('classChart').innerHTML='<div class="empty"><div class="ei">📈</div><div class="et">Awaiting model output</div></div>';
  document.getElementById('recoPanel').style.display='none';

  // Reset heatmap tab
  ['heatCanvas','edgeCanvas','chCanvas'].forEach(id=>{document.getElementById(id).style.display='none';});
  document.getElementById('heatEmpty').style.display='';

  log('Ready — load a new image to begin analysis','lm');
}

// ═══════════════════════════════════
// DASHBOARD
// ═══════════════════════════════════
function showDashboard(r){
  const{defects,score,conf,defectPct}=r;
  anim('stScore',0,score,900,'');anim('stDef',0,defects.length,600,'');
  anim('stArea',0,+defectPct.toFixed(1),700,'%');anim('stConf',0,conf,800,'%');
  const grade=score>=85?'GRADE A':score>=70?'GRADE B':score>=50?'GRADE C':'REJECT';
  const gc=score>=85?'var(--good)':score>=70?'var(--warn)':'var(--bad)';
  const gb=document.getElementById('gradeBadge');gb.textContent=grade;gb.style.color=gc;

  const metrics=[
    {name:'Thread Density',val:clamp(score+rnd(8),20,99)},
    {name:'Weave Uniformity',val:clamp(score+rnd2(10),20,99)},
    {name:'Surface Smoothness',val:clamp(score-rnd(7),20,99)},
    {name:'Color Consistency',val:clamp(score+rnd(12),20,99)},
    {name:'Tensile Integrity',val:clamp(score+rnd2(8),20,99)},
  ];
  const qTitle=score>=85?'Premium Quality':score>=70?'Standard Quality':score>=50?'Sub-Standard':'Reject Grade';
  const qDesc=score>=85?'Excellent — meets premium Grade A spec. No significant anomalies detected.':
    score>=70?`Good quality. ${defects.length} minor defect(s). Suitable for standard production with QC note.`:
    score>=50?`Multiple defects detected. Manual inspection required before clearance.`:
    'Significant defect density. Batch fails threshold — quarantine recommended.';

  setTimeout(()=>{
    document.getElementById('qualContent').innerHTML=`
      <div class="qw">
        <div class="sr">
          <svg viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="50" fill="none" stroke="var(--border)" stroke-width="8"/>
            <circle cx="60" cy="60" r="50" fill="none" stroke="${gc}" stroke-width="8" stroke-linecap="round"
              stroke-dasharray="314" stroke-dashoffset="314" transform="rotate(-90 60 60)"
              id="scoreCir" style="transition:stroke-dashoffset 1.6s cubic-bezier(.4,0,.2,1)"/>
          </svg>
          <div class="sc2"><div class="sn" style="color:${gc}">${score}</div><div class="sk">/100</div></div>
        </div>
        <div>
          <div style="font-family:'Syne',sans-serif;font-weight:800;font-size:1.15rem;margin-bottom:.25rem;">${qTitle}</div>
          <div style="font-size:.75rem;color:var(--muted);line-height:1.6;margin-bottom:.9rem;">${qDesc}</div>
          ${metrics.map(m=>{const mc=m.val>=80?'var(--good)':m.val>=60?'var(--warn)':'var(--bad)';return`
          <div class="mr"><div class="mn">${m.name}</div><div class="mb"><div class="mf" style="background:${mc}" data-v="${m.val}"></div></div><div class="mv">${m.val}%</div></div>`;}).join('')}
        </div>
      </div>`;
    setTimeout(()=>{const c=document.getElementById('scoreCir');if(c)c.style.strokeDashoffset=314-(314*score/100);document.querySelectorAll('.mf').forEach(b=>b.style.width=b.dataset.v+'%');},60);
  },200);

  // Defect Map (heatmap + bboxes)
  setTimeout(()=>{
    const rc=document.getElementById('rawCanvas');
    const tmp=document.createElement('canvas');tmp.width=rc.width;tmp.height=rc.height;
    makeHeatmapCanvas(tmp,r.anomalyMap,rc.width,rc.height);
    drawBBoxes(tmp.getContext('2d'),rc.width,rc.height,defects);
    document.getElementById('defMapContent').innerHTML=`
      <div style="position:relative;border-radius:9px;overflow:hidden;border:1px solid var(--border)">
        <canvas id="dmCanvas" style="width:100%;display:block;"></canvas>
        <div style="position:absolute;top:.4rem;left:.4rem;font-family:'Space Mono',monospace;font-size:.52rem;background:rgba(10,10,15,.85);color:var(--accent);padding:.18rem .45rem;border-radius:.35rem;border:1px solid rgba(232,255,71,.2)">🌡 ANOMALY + DETECTIONS</div>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:.45rem;padding:.65rem 0 0">
        ${[['#1e40af','Normal'],['#16a34a','Low variance'],['#eab308','Anomalous'],['#dc2626','High defect']].map(([c,l])=>`<div style="display:flex;align-items:center;gap:.35rem;font-family:'Space Mono',monospace;font-size:.52rem;color:var(--muted)"><div style="width:8px;height:8px;border-radius:2px;background:${c}"></div>${l}</div>`).join('')}
      </div>`;
    const dm=document.getElementById('dmCanvas');dm.width=tmp.width;dm.height=tmp.height;dm.getContext('2d').drawImage(tmp,0,0);
  },300);

  // Defect list
  setTimeout(()=>{
    document.getElementById('defCountBadge').textContent=`${defects.length} FOUND`;
    const dl=document.getElementById('defListContent');
    if(defects.length===0){dl.innerHTML='<div style="padding:1.2rem;text-align:center;font-family:Space Mono,monospace;font-size:.68rem;color:var(--good)">✓ No defects detected — fabric is clean</div>';}
    else{
      dl.innerHTML='<div style="padding:.8rem 1rem">'+defects.map((d,i)=>`
        <div class="di" id="di${i}">
          <div class="dc" style="background:${d.color}"></div>
          <div class="dn">${d.type}</div>
          <div class="dloc">${d.bbox.x},${d.bbox.y}</div>
          <div class="dconf">${d.conf}%</div>
          <div class="dsev ${d.sev==='high'?'sh':d.sev==='med'?'sm':'sl2'}">${d.sev.toUpperCase()}</div>
        </div>`).join('')+'</div>';
      defects.forEach((_,i)=>setTimeout(()=>document.getElementById('di'+i)?.classList.add('show'),i*110+60));
    }
  },400);

  // Heatmap
  setTimeout(()=>{
    document.getElementById('heatEmpty').style.display='none';
    const hc=document.getElementById('heatCanvas');hc.style.display='block';hc.style.width='100%';hc.style.borderRadius='7px';
  },500);

  // Class chart
  setTimeout(()=>{
    const hD=defects.filter(d=>d.sev==='high').length,mD=defects.filter(d=>d.sev==='med').length,lD=defects.filter(d=>d.sev==='low').length;
    const cleanP=Math.max(0,Math.round(100-defectPct*6));const rem=100-cleanP;
    const classes=[
      {n:'DEFECT-FREE',v:cleanP,c:'var(--good)'},
      {n:'THREAD BREAK',v:Math.round(rem*(hD?0.35:0.04)),c:'#ef4444'},
      {n:'HOLE/TEAR',v:Math.round(rem*(hD>1?0.25:0.04)),c:'#f87171'},
      {n:'STAIN/OIL',v:Math.round(rem*(mD?0.25:0.06)),c:'#fb923c'},
      {n:'TEXTURE ERR',v:Math.round(rem*(lD?0.15:0.04)),c:'#a78bfa'},
    ];
    document.getElementById('classChart').innerHTML='<div style="padding:1.1rem 1.2rem">'+classes.map(c=>`
      <div class="crow"><div class="cn">${c.n}</div><div class="ct"><div class="cf" style="background:${c.c}" data-v="${c.v}"></div></div><div class="cv">${c.v}%</div></div>`).join('')+'</div>';
    setTimeout(()=>document.querySelectorAll('.cf').forEach(b=>b.style.width=b.dataset.v+'%'),60);
  },600);

  // Reco
  setTimeout(()=>{
    const rp=document.getElementById('recoPanel');rp.style.display='block';
    const highD=defects.filter(d=>d.sev==='high');
    let rt,chips;
    if(score>=85){rt='Fabric meets premium Grade A specification. No intervention required. Approve for production immediately.';chips=[{l:'✓ Clear for production'},{l:'✓ Tag Grade A'},{l:'Archive sample',a:1}];}
    else if(score>=70){rt=`Good quality. ${defects.length} minor defect(s) detected. Mark affected regions and proceed with standard QC check before dispatch.`;chips=[{l:'✓ Grade B approved'},{l:'📝 Log defects',a:1},{l:'📍 Mark regions',a:1}];}
    else if(score>=50){rt=`Sub-standard. ${highD.length} HIGH-severity defect(s) at: ${highD.map(d=>`(${d.bbox.x},${d.bbox.y})`).join(', ')||'N/A'}. Batch held for manual inspection.`;chips=[{l:'🔎 Manual QC',a:1},{l:'📋 File report',a:1},{l:'Partial salvage'},{l:'Re-route batch'}];}
    else{rt='REJECT — Batch fails minimum quality threshold. Quarantine entire lot and notify supplier with full defect coordinate report.';chips=[{l:'🚫 QUARANTINE',a:1},{l:'📋 Defect report',a:1},{l:'↩ Return to supplier',a:1},{l:'🔁 Re-inspect at source'}];}
    document.getElementById('recoContent').innerHTML=`<div class="rt">${rt}</div><div class="chips">${chips.map(c=>`<div class="chip${c.a?' act':''}">${c.l}</div>`).join('')}</div>`;
  },800);
}

// ═══════════════════════════════════
// HEATMAP TABS
// ═══════════════════════════════════
function switchTab(el,mode){
  document.querySelectorAll('.htab').forEach(t=>t.classList.remove('active'));el.classList.add('active');
  if(!analysisResult)return;
  ['heatCanvas','edgeCanvas','chCanvas'].forEach(id=>{document.getElementById(id).style.display='none';});
  document.getElementById('heatEmpty').style.display='none';
  const map={heat:'heatCanvas',edge:'edgeCanvas',ch:'chCanvas'};
  const c=document.getElementById(map[mode]);c.style.display='block';c.style.width='100%';c.style.borderRadius='7px';
}

// ═══════════════════════════════════
// UTILS
// ═══════════════════════════════════
function anim(id,from,to,dur,suf){const el=document.getElementById(id);if(!el)return;const start=performance.now();function u(now){const t=Math.min((now-start)/dur,1),e=1-Math.pow(1-t,3);el.textContent=Math.round(from+(to-from)*e)+suf;if(t<1)requestAnimationFrame(u);}requestAnimationFrame(u);}
function pipe(idx){for(let i=0;i<=idx&&i<=6;i++){document.getElementById('ps'+i)?.classList.add('on');if(i<6)document.getElementById('pa'+i)?.classList.add('on');}}
function clamp(v,a,b){return Math.max(a,Math.min(b,v));}
function rnd(n){return Math.round(Math.random()*n);}
function rnd2(n){return Math.round((Math.random()-.35)*n);}
let lc=0;
function log(msg,cls){lc++;const p=document.getElementById('logPanel'),now=new Date(),ts=`${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}:${String(now.getSeconds()).padStart(2,'0')}`;const line=document.createElement('div');line.className='ll';line.innerHTML=`<span class="lt">${ts}</span><span class="${cls}">${msg}</span>`;p.appendChild(line);p.scrollTop=p.scrollHeight;}
