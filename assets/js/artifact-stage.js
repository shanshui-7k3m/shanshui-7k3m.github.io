;(function(global){
'use strict';
// rev7 artifact renderer — prompt response, real surface targets, shared phase anchors.

const geometryURL = new URL('artifact-geometry.js', document.currentScript.src);

const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t);};
const response=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*(2-t);};
const motionViews={
 wheel:{yaw:64,pitch:24,delay:.47},radial:{yaw:108,pitch:4,delay:.29},
 figure:{yaw:93,pitch:6,delay:.34},seal:{yaw:89,pitch:11,delay:.47},
};
const vertexMesh=(custom,textured,ambient)=>`
precision highp float;
attribute vec3 aPosition;attribute vec3 aNormal;attribute vec3 aColor;
${textured?'attribute vec2 aUV; varying vec2 vUV;':''}
${ambient?'attribute float aAmbient; varying float vAmbient;':''}
${custom?'attribute float aOrder;':''}
uniform mat3 uRotation;uniform vec2 uAspect,uShift;uniform float uScale;
varying vec3 vNormal;varying vec3 vPosition;varying vec3 vColor;varying float vFlow;
void main(){vec3 p=uRotation*aPosition;gl_Position=vec4(p.xy*uScale*uAspect+uShift,-p.z*.18,1.0);vNormal=uRotation*aNormal;vPosition=aPosition;vColor=aColor;${textured?'vUV=aUV;':''}${ambient?'vAmbient=aAmbient;':''}${custom?'vFlow=aOrder;':'float y=clamp((aPosition.y+.82)/1.64,0.,1.);float around=.5+.5*sin(atan(aPosition.z,aPosition.x)+.4);vFlow=clamp(.84*(1.-y)+.16*(around-.5),0.,1.);'}}`;
const fragmentMesh=(custom,textured,ambient)=>`
precision highp float;
uniform float uProgress;
${textured?'uniform sampler2D uScan; varying vec2 vUV;':''}
${ambient?'varying float vAmbient;':''}
varying vec3 vNormal;varying vec3 vPosition;varying vec3 vColor;varying float vFlow;
void main(){
 vec3 n=normalize(vNormal);if(!gl_FrontFacing)n=-n;
 vec3 light=normalize(vec3(-.45,.65,.62));
 float key=max(dot(n,light),0.0);
 float fill=max(dot(n,normalize(vec3(.55,.15,.82))),0.0);
 float indirect=${ambient?'mix(.72,1.,vAmbient)':'1.'};
 vec3 clay=vec3(.93,.914,.875)*(.54*indirect+.36*key+.08*fill);
 float softGloss=pow(max(dot(n,normalize(light+vec3(0.,0.,1.))),0.),24.)*.012;
 vec3 scan=${textured?'texture2D(uScan,vUV).rgb':'vColor'};
 vec3 pigment=scan*(.84*indirect+.13*key+.03*fill)+vec3(.96,.98,1.)*softGloss;
 float y=clamp((vPosition.y+.82)/1.64,0.,1.);
 // A wide, diagonal sweep follows the curved vessel surface. Its front has
 // neither an additive highlight nor an emissive rim, so luminance stays soft.
 float travel=clamp((uProgress-.72)/.28,0.,1.);travel=travel*(2.-travel);
 float undercoat=.08*travel;
 float coat=undercoat+(1.-undercoat)*smoothstep(vFlow*.42,vFlow*.42+.58,travel);
 vec3 color=mix(clay,pigment,coat);
 float white=clamp((uProgress-.33)/.39,0.,1.);
 float local=clamp((white-.06*(1.-y))/(1.-.06*(1.-y)),0.,1.);
 float coverage=${custom?'smoothstep(.52*vFlow,.52*vFlow+.48,white)':'.32*white+.68*local*local*(3.-2.*local)'};
 ${custom?'if(uProgress>=1.){coverage=1.;color=pigment;}':''}
 gl_FragColor=vec4(color*coverage,coverage);
}`;
const originalPointPath=`
 float raw=clamp(uProgress/.33,0.,1.);
 float g=raw*(1.+(.35+.2*radial)*(1.-raw));
 float pull=mix(g,1.,uReduce);
 // Nearby points on the vessel travel along neighbouring paths. The four
 // streams keep the lip and foot legible as the cloud gathers.
 float angle=atan(aPosition.z,aPosition.x);
 float arm=floor((angle+3.141593)*.6366197);
 float lane=.77*clamp(aPosition.y*.5+.5,0.,1.)+.23*seed;
 float turn=(lane-.5)*5.4+arm*1.5708+2.8*g+.18*sin(angle*2.);
 float radius=1.34+.72*(1.-lane)+.3*radial;
 vec3 swirl=vec3(cos(turn)*radius,(lane-.5)*3.25+.13*sin(turn),sin(turn)*radius*.75);
 swirl+=vec3(sin(radial*67.),cos(scatter*53.),sin(scatter*97.))*.20;
 vec3 pos=mix(swirl,aPosition,pull);
 pos+=vec3(sin(turn)*.13,cos(turn*1.2)*.09,0.)*sin(pull*3.14159);`;
const wheelPath=`
 float turn=aOrigin.x+aGuide.x*pull;
 float radius=mix(aOrigin.z,aGuide.y,pull);
 vec3 pos=vec3(cos(turn)*radius,mix(aOrigin.y,aPosition.y,pull),sin(turn)*radius);
 if(pull>=1.)pos=aPosition;`;
const curvedPath=`
 vec3 pos=mix(mix(aOrigin,aGuide,pull),mix(aGuide,aPosition,pull),pull);`;
const vertexPoints=motion=>`
precision highp float;
attribute vec3 aPosition;attribute vec3 aNormal;attribute float aSeed;
${motion?'attribute vec3 aOrigin;attribute vec3 aGuide;attribute float aOrder;':''}
uniform mat3 uRotation;uniform vec2 uAspect,uShift;
uniform float uScale,uProgress,uDotSize,uReduce;
varying float vAlpha;varying vec3 vColor;
float hash(float n){return fract(sin(n*127.1+311.7)*43758.5453);}
void main(){
 float seed=aSeed,radial=hash(seed*13.7+1.),scatter=hash(seed*41.3+2.);
 ${motion?`float start=${motionViews[motion].delay}*aOrder;float pull=mix(smoothstep(start,start+${1-motionViews[motion].delay},uProgress/.42),1.,uReduce);
 ${motion==='wheel'?wheelPath:curvedPath}`:originalPointPath}
 vec3 q=uRotation*pos;
 gl_Position=vec4(q.xy*uScale*uAspect+uShift,-q.z*.18,1.);
 vec3 n=normalize(uRotation*aNormal);
 float key=max(dot(n,normalize(vec3(-.45,.65,.62))),0.);
 float front=smoothstep(-.23,.56,n.z);
 vec3 loose=mix(vec3(.34,.27,.20),vec3(.53,.44,.32),scatter);
 vec3 ink=mix(vec3(.24,.24,.205),vec3(.48,.47,.40),key);
 float fill=max(dot(n,normalize(vec3(.55,.15,.82))),0.);
 vec3 clay=vec3(.93,.914,.875)*(.54+.36*key+.08*fill);
 float white=clamp((uProgress-.33)/.39,0.,1.);white=white*(2.-white);
 vColor=mix(loose,mix(ink,clay,.64*white),pull);
 float vignette=1.-smoothstep(.69,1.09,length(gl_Position.xy));
 vec2 gap=uShift.x>.14?(gl_Position.xy-vec2(-.66,-.12))*vec2(1.,.77):(gl_Position.xy-vec2(-.38,.72))*vec2(.44,1.);
 float clearType=smoothstep(.26,.64,length(gap));
 vignette*=mix(clearType,1.,smoothstep(.12,.27,uProgress));
 vAlpha=mix(.48+.25*radial,.29+.61*front,pull)*mix(vignette,1.,smoothstep(.82,1.,pull));
 vAlpha*=1.-smoothstep(.68,.72,uProgress);
 gl_PointSize=uDotSize*mix(.76,1.17,scatter)*mix(.86,1.,pull);
}`;
const fragmentPoints=`
precision mediump float;varying float vAlpha;varying vec3 vColor;
void main(){
 vec2 d=gl_PointCoord*2.-1.;float r2=dot(d,d);
 if(r2>=1.)discard;
 float alpha=(1.-smoothstep(.09,1.,r2))*vAlpha;
 gl_FragColor=vec4(vColor*alpha,alpha);
}`;
function shader(gl,type,src){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));return s;}
function program(gl,vs,fs){const p=gl.createProgram(),a=shader(gl,gl.VERTEX_SHADER,vs),b=shader(gl,gl.FRAGMENT_SHADER,fs);gl.attachShader(p,a);gl.attachShader(p,b);gl.linkProgram(p);gl.deleteShader(a);gl.deleteShader(b);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));return p;}
function locations(gl,p,names){const result={};for(const n of names)result[n]=gl.getUniformLocation(p,n);return result;}
async function readScanImage(source){
 const image=new Image();
 const blobURL=typeof source==='string'?null:URL.createObjectURL(new Blob([source],{type:'image/jpeg'}));
 try{
  image.src=blobURL||source;
  await image.decode();
  return image;
 }finally{if(blobURL)URL.revokeObjectURL(blobURL);}
}
const detailScripts=new Map();
function readDetailAtlas(id){
 if(!detailScripts.has(id)){
  const loaded=new Promise((resolve,reject)=>{
   const script=document.createElement('script');
   script.src=new URL('../collections/stage-meshes/'+id+'-detail.js',geometryURL);
   script.onload=()=>{script.remove();resolve(global.museumStageDetail[id]);};
   script.onerror=()=>{script.remove();reject(new Error('Detail atlas unavailable'));};
   document.head.append(script);
  });
  detailScripts.set(id,loaded.catch(error=>{detailScripts.delete(id);throw error;}));
 }
 return detailScripts.get(id);
}
function getQuality(canvas,options){
 const mobile=(canvas.getBoundingClientRect().width||global.innerWidth)<700;
 const low=options.quality==='low'||(options.quality!=='high'&&(mobile||(global.navigator?.hardwareConcurrency||8)<=4));
 const count=Math.max(1,Math.min(180000,Math.floor(options.maxParticles||(low?38000:86000))));
 return {low,count};
}

async function prepareArtifactMount(canvas, options) {
  const quality = getQuality(canvas, options);
  let worker;
  if (global.Worker && /^https?:$/.test(geometryURL.protocol)) {
    try {
      worker = new Worker(geometryURL);
      const geometry = await new Promise((resolve, reject) => {
        worker.onmessage = event => resolve(event.data);
        worker.onerror = worker.onmessageerror = reject;
        worker.postMessage({encoded: options.encodedMesh, count: quality.count, motion: options.motion});
      });
      return {...quality, geometry};
    } catch {
      // A browser that blocks workers can still draw the original model.
    } finally {
      worker?.terminate();
    }
  }
  return {...quality, geometry: global.museumArtifactGeometry.prepare(options.encodedMesh, quality.count, options.motion)};
}

function mountArtifactStage(canvas,options={}){
 if(!canvas||typeof canvas.getContext!=='function')throw new TypeError('Expected a canvas');
 const media=global.matchMedia?global.matchMedia('(prefers-reduced-motion: reduce)'):null;
 let reduced=options.reducedMotion===undefined?!!media?.matches:!!options.reducedMotion;
 const {rotation}=global.museumArtifactGeometry;
 const prepared=options.prepared || getQuality(canvas,options);
 let low=prepared.low;
 const {count}=prepared;
 const geometry=prepared.geometry || global.museumArtifactGeometry.prepare(options.encodedMesh,count,options.motion);
 const {mesh,particles,rimAnchor,glazeAnchor}=geometry;
 const choreography=geometry.choreography?.motion===options.motion
   ? geometry.choreography : global.museumArtifactGeometry.motionGeometry(mesh,particles,options.motion);
 const motion=choreography?.motion;
 const motionView=motionViews[motion];
 let progress=0,disposed=false,raf=0,lost=false,visible=true,mode='initializing',lastMs=0,slowFrames=0,error=null;
 let gl=null,ctx=null,pm=null,pp=null,vm=null,im=null,vp=null,vr=null,vo=null,um,up;
 let scanImage=null,scanTexture=null,ambientBuffer=null,scanSize=0,detailLoading=false;
 const detailAtlasId=motion==='radial'?'2198':motion==='figure'?'0196':null;
 let fallbackRoutes=null;
 let width=1,height=1,dpr=1,rectW=1,rectH=1;
 let fallbackRaster=null,surfaceBudgetLimited=false;
 let softwareMaterial=null,softwareVertices=null;
 // rev9 shared two-axis artifact motion
 let presentationActive=false,travelFraction=0,viewerAngle=0,transferAngle=0;
 let viewerPitch=0,transferPitch=0,autoOrbitPhase=0,lastOrientation={yaw:110*Math.PI/180,pitch:15*Math.PI/180};
 let renderDirty=true,lastRotationTick=0,lastDrawTick=0;
 let detailRequested=false,detailWeight=0,detailFrom=0,detailTo=0,detailElapsed=0,detailAnimating=false,lastDetailTick=0;
 let orbitPauseUntil=0,orbitTimer=0,frameCount=0,lastDrawAt=0,fallbackTier=0;
 let meshAttributes=null,pointAttributes=null,lastCamera={zoom:1,shiftX:0,shiftY:0,focus:0};
 function mayPresent(){return presentationActive&&visible&&!lost&&!disposed&&!document.hidden;}
 function isRotating(){return mayPresent()&&!reduced&&performance.now()>=orbitPauseUntil&&progress>=1-1e-7&&travelFraction<=1e-7&&(mode==='webgl'||mode==='canvas2d');}
 function extraRotation(){return (travelFraction>0?transferAngle:viewerAngle)*smooth(.72,1,progress);}
 function currentPitch(){return viewerPitch+(reduced?0:Math.sin(autoOrbitPhase*.75)*Math.PI/30);}
 function extraPitch(){return (travelFraction>0?transferPitch:currentPitch())*smooth(.72,1,progress);}
 function haltPresentation(){if(raf){cancelAnimationFrame(raf);raf=0;}if(orbitTimer){clearTimeout(orbitTimer);orbitTimer=0;}lastRotationTick=0;lastDetailTick=0;}
 function advancePresentation(now){
  const rotating=isRotating();
  if(rotating){
   if(lastRotationTick){const step=Math.min(.1,(now-lastRotationTick)/1000)*Math.PI/30;viewerAngle+=step;viewerAngle=Math.atan2(Math.sin(viewerAngle),Math.cos(viewerAngle));autoOrbitPhase=(autoOrbitPhase+step)%(Math.PI*8);}
   lastRotationTick=now;
  }else lastRotationTick=0;
  if(detailAnimating){
   if(lastDetailTick)detailElapsed+=now-lastDetailTick;
   lastDetailTick=now;const t=clamp(detailElapsed/350);
   detailWeight=detailFrom+(detailTo-detailFrom)*response(0,1,t);
   if(t>=1){detailWeight=detailTo;detailAnimating=false;lastDetailTick=0;}
   renderDirty=true;
  }
  return rotating;
 }
 function tick(now){
  raf=0;if(!mayPresent()){lastRotationTick=0;lastDetailTick=0;return;}
  const rotating=advancePresentation(now);
  const interval=1000/(mode==='canvas2d'?(low?16:20):(low?24:30));
  if(renderDirty||(rotating&&now-lastDrawTick>=interval)){renderDirty=false;draw();lastDrawTick=now;}
  if((rotating||detailAnimating)&&mayPresent())raf=requestAnimationFrame(tick);
 }
 function schedule(){renderDirty=true;if(mayPresent()&&!raf)raf=requestAnimationFrame(tick);if(mayPresent()&&orbitPauseUntil>performance.now()&&!orbitTimer)orbitTimer=setTimeout(()=>{orbitTimer=0;schedule();},Math.max(0,orbitPauseUntil-performance.now()));}
 function beginDetail(value){
  detailRequested=!!value;detailFrom=detailWeight;detailTo=value?1:0;detailElapsed=0;lastDetailTick=performance.now();detailAnimating=Math.abs(detailFrom-detailTo)>1e-6;
  if(reduced){detailWeight=detailTo;detailAnimating=false;}
 }
 function setDetailView(value){beginDetail(value);if(value)requestDetailTexture();schedule();return api;}
 function orbitBy(deltaYaw,deltaPitch=0){
  if(!Number.isFinite(deltaYaw)||!Number.isFinite(deltaPitch)||progress<1-1e-7||travelFraction>0)return api;
  viewerAngle=Math.atan2(Math.sin(viewerAngle+deltaYaw),Math.cos(viewerAngle+deltaYaw));
  // Keep the eye above the base and comfortably below an upside-down view.
  viewerPitch=clamp(viewerPitch+deltaPitch,-.20,.52);
  orbitPauseUntil=performance.now()+1200;lastRotationTick=0;
  if(orbitTimer){clearTimeout(orbitTimer);orbitTimer=0;}schedule();return api;
 }
 function setPresentation(active,travel=0){
  const next=clamp(Number.isFinite(+travel)?+travel:0),before=extraRotation(),beforePitch=extraPitch(),wasActive=presentationActive;
  if(travelFraction<=1e-7&&next>1e-7){transferAngle=viewerAngle;transferPitch=currentPitch();beginDetail(false);}
  if(travelFraction>1e-7&&next<=1e-7){viewerAngle=transferAngle;viewerPitch=transferPitch-(reduced?0:Math.sin(autoOrbitPhase*.75)*Math.PI/30);}
  travelFraction=next;presentationActive=!!active;
  if(next>=1-1e-7){detailWeight=0;detailTo=0;detailRequested=false;detailAnimating=false;}
  if(!presentationActive){haltPresentation();return api;}
  if(!wasActive||Math.abs(extraRotation()-before)>1e-8||Math.abs(extraPitch()-beforePitch)>1e-8)schedule();
  else if(isRotating()&&!raf)schedule();
  return api;
 }
 function updateProgress(p){
  const next=clamp(Number.isFinite(+p)?+p:0);if(next===progress)return false;
  const surface=progress>=.72;progress=next;
  if(surface!==(next>=.72)&&mode==='webgl')resize();
  if(next<=.33){viewerAngle=0;transferAngle=0;viewerPitch=0;transferPitch=0;autoOrbitPhase=0;detailWeight=0;detailTo=0;detailRequested=false;detailAnimating=false;}
  if(next<1-1e-7)lastRotationTick=0;renderDirty=true;return true;
 }
 function setFrame(p,active,travel=0,captureFrame=false){
  const changed=updateProgress(p),previousActive=presentationActive,previousTravel=travelFraction;
  setPresentation(active,travel);
  if(!mayPresent()){if(captureFrame)draw(true);return api;}
  if(captureFrame||changed||previousActive!==presentationActive||Math.abs(previousTravel-travelFraction)>1e-8){
   if(raf){cancelAnimationFrame(raf);raf=0;}
   const now=performance.now(),rotating=advancePresentation(now);renderDirty=false;draw();lastDrawTick=now;
   if(rotating||detailAnimating)raf=requestAnimationFrame(tick);
  }
  return api;
 }
 function camera(p,r){
  const material=clamp((p-.72)/.28),manual=detailWeight*(1-smooth(0,1,travelFraction));
  let automatic=p<=.72?.20*response(.33,.72,p):.20*(1-material)+.80*Math.sin(Math.PI*clamp(material/.82));
  if(reduced)automatic=0;
  automatic*=1-smooth(0,1,travelFraction);
  const zoom=1+automatic*(low?.34:.65)*(1-manual)+manual*(low?.82:1.15);
  const focus=automatic*.64*(1-manual)+manual*.93,blend=clamp(material*.8+manual*.2);
  const x=rimAnchor[0]*(1-blend)+glazeAnchor[0]*blend,y=rimAnchor[1]*(1-blend)+glazeAnchor[1]*blend,z=rimAnchor[2]*(1-blend)+glazeAnchor[2]*blend;
  const qx=r[0]*x+r[3]*y+r[6]*z,qy=r[1]*x+r[4]*y+r[7]*z,scale=mesh.scale*(options.scale||1)*zoom;
  const shiftX=(-qx*scale+(low?0:.12))*focus*Math.min(width,height)/width;
  const shiftY=(-qy*scale+.08)*focus*Math.min(width,height)/height;
  const frame=inscriptionFraming(p,rectW,rectH,motion);
  lastCamera={zoom:zoom*frame.scale,shiftX:shiftX*frame.scale+frame.x,shiftY:shiftY*frame.scale+frame.y,focus};
  return lastCamera;
 }
 function staticBuffer(target,data){
  const buffer=gl.createBuffer();gl.bindBuffer(target,buffer);gl.bufferData(target,data,gl.STATIC_DRAW);return buffer;
 }
 function attributeLayout(program,descriptions){
  const entries=descriptions.map(([name,...rest])=>[gl.getAttribLocation(program,name),...rest]);
  const unused=[],limit=gl.getParameter(gl.MAX_VERTEX_ATTRIBS);
  for(let at=0;at<limit;at++){
   if(!entries.some(entry=>entry[0]===at))unused.push(at);
  }
  return {entries,unused};
 }
 function bindAttributes(layout){
  for(const at of layout.unused)gl.disableVertexAttribArray(at);
  let bound=null;
  for(const [at,buffer,size,type,normalized,stride,offset] of layout.entries){
   if(bound!==buffer){gl.bindBuffer(gl.ARRAY_BUFFER,buffer);bound=buffer;}
   gl.enableVertexAttribArray(at);gl.vertexAttribPointer(at,size,type,normalized,stride,offset);
  }
 }
 function uploadScan(){
  let source=scanImage;
  const tiny=(navigator.deviceMemory||8)<=2;
  const limit=Math.min(gl.getParameter(gl.MAX_TEXTURE_SIZE),tiny?1024:low?2048:4096);
  if(source.width>limit){
   const scaled=document.createElement('canvas');scaled.width=limit;scaled.height=limit;
   const painter=scaled.getContext('2d');painter.imageSmoothingQuality='high';painter.drawImage(source,0,0,limit,limit);source=scaled;
  }
  if(!scanTexture)scanTexture=gl.createTexture();
  gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,scanTexture);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,source);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  gl.generateMipmap(gl.TEXTURE_2D);
  const aniso=gl.getExtension('EXT_texture_filter_anisotropic');
  if(aniso)gl.texParameterf(gl.TEXTURE_2D,aniso.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(4,gl.getParameter(aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
  scanSize=source.width;
 }
 async function requestDetailTexture(){
  if(!detailAtlasId||mode!=='webgl'||low||!scanImage||scanSize>=4096||detailLoading||
     gl.getParameter(gl.MAX_TEXTURE_SIZE)<4096||(navigator.deviceMemory||8)<=2||navigator.connection?.saveData)return;
  detailLoading=true;
  try{
   const image=await readScanImage(await readDetailAtlas(detailAtlasId));
   if(disposed)return;
   scanImage=image;
   if(!lost){uploadScan();schedule();}
  }catch{/* The complete scan remains available at 2048 px. */}
  finally{detailLoading=false;}
 }
 function initializeGL(){
  pm=program(gl,vertexMesh(motion,!!scanImage,!!mesh.ambient),fragmentMesh(motion,!!scanImage,!!mesh.ambient));pp=program(gl,vertexPoints(motion),fragmentPoints);
  um=locations(gl,pm,['uRotation','uAspect','uShift','uScale','uProgress']);up=locations(gl,pp,['uRotation','uAspect','uShift','uScale','uProgress','uDotSize','uReduce']);
  vm=staticBuffer(gl.ARRAY_BUFFER,mesh.packed);im=staticBuffer(gl.ELEMENT_ARRAY_BUFFER,mesh.indices);
  vp=staticBuffer(gl.ARRAY_BUFFER,particles);
  const faces=[['aPosition',vm,3,gl.SHORT,true,mesh.stride,0],['aNormal',vm,3,gl.BYTE,true,mesh.stride,6]];
  if(scanImage){
   faces.push(['aUV',vm,2,gl.UNSIGNED_SHORT,true,mesh.stride,12]);
   scanTexture=null;uploadScan();gl.useProgram(pm);gl.uniform1i(gl.getUniformLocation(pm,'uScan'),0);
  }else faces.push(['aColor',vm,3,gl.UNSIGNED_BYTE,true,mesh.stride,9]);
  if(mesh.ambient){
   ambientBuffer=staticBuffer(gl.ARRAY_BUFFER,mesh.ambient);
   faces.push(['aAmbient',ambientBuffer,1,gl.UNSIGNED_BYTE,true,1,0]);
  }
  const points=[['aPosition',vp,3,gl.FLOAT,false,28,0],['aNormal',vp,3,gl.FLOAT,false,28,12],['aSeed',vp,1,gl.FLOAT,false,28,24]];
  if(choreography){
   vo=staticBuffer(gl.ARRAY_BUFFER,choreography.orders);vr=staticBuffer(gl.ARRAY_BUFFER,choreography.routes);
   faces.push(['aOrder',vo,1,gl.FLOAT,false,4,0]);
   points.push(['aOrigin',vr,3,gl.FLOAT,false,28,0],['aGuide',vr,3,gl.FLOAT,false,28,12],['aOrder',vr,1,gl.FLOAT,false,28,24]);
  }
  meshAttributes=attributeLayout(pm,faces);pointAttributes=attributeLayout(pp,points);
  gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.disable(gl.CULL_FACE);gl.clearColor(0,0,0,0);mode='webgl';
 }
 function pose(p){
  const gather=response(0,.33,p),white=response(.33,.72,p),coat=response(.72,1,p);
  // The same camera-oriented matrix transforms sampled points, white triangles,
  // textured triangles and the software raster: no layer can drift off the mesh.
  let yaw=28+42*gather+75*white-35*coat, pitch=20+14*gather-11*white-8*coat;
  if(motion){
   // Keep the medal face, upright figure and engraved seal readable while
   // their particles travel. At landing all return to the scan portrait.
   const reveal=smooth(0,.78,p);
   yaw=motionView.yaw+(110-motionView.yaw)*reveal;pitch=motionView.pitch+(15-motionView.pitch)*reveal;
  }
  if(reduced){yaw=110;pitch=15;}
  lastOrientation={yaw:yaw*Math.PI/180+extraRotation(),pitch:pitch*Math.PI/180+extraPitch()};
  return rotation(lastOrientation.yaw,lastOrientation.pitch);
 }
 function sharedUniforms(program,uniforms,r,p,view){
  gl.useProgram(program);gl.uniformMatrix3fv(uniforms.uRotation,false,r);
  gl.uniform2f(uniforms.uAspect,Math.min(width,height)/width,Math.min(width,height)/height);
  gl.uniform2f(uniforms.uShift,view.shiftX,view.shiftY);
  gl.uniform1f(uniforms.uScale,mesh.scale*(options.scale||1)*view.zoom);gl.uniform1f(uniforms.uProgress,p);
 }
 function drawGL(p){
  gl.viewport(0,0,width,height);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  const r=pose(p),view=camera(p,r);
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  if(p<.72){
   sharedUniforms(pp,up,r,p,view);bindAttributes(pointAttributes);
   const spacing=Math.min(rectW,rectH)/Math.sqrt(count);
   gl.uniform1f(up.uDotSize,clamp(spacing*1.04,1.65,4.1)*dpr);
   gl.uniform1f(up.uReduce,reduced?1:0);
   gl.disable(gl.DEPTH_TEST);gl.depthMask(false);
   gl.drawArrays(gl.POINTS,0,count);
   gl.depthMask(true);gl.enable(gl.DEPTH_TEST);
  }
  if(p>.33){
   sharedUniforms(pm,um,r,p,view);bindAttributes(meshAttributes);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,im);
   // Shade the nearest surface once. Overlapping front and back triangles must
   // not accumulate brightness while the clay is still translucent.
   if(p<.72){
    gl.colorMask(false,false,false,false);gl.drawElements(gl.TRIANGLES,mesh.indices.length,gl.UNSIGNED_SHORT,0);
    gl.colorMask(true,true,true,true);gl.depthFunc(gl.EQUAL);
   }
   gl.drawElements(gl.TRIANGLES,mesh.indices.length,gl.UNSIGNED_SHORT,0);
   gl.depthFunc(gl.LEQUAL);
  }
 }
 function setupSoftwareMaterial(){
  if(!scanImage)return;
  // The CPU raster has at most 480 samples across its shorter side. A bounded
  // atlas retains the photographed relief without keeping a desktop GPU texture.
  const side=1024,layer=document.createElement('canvas');layer.width=side;layer.height=side;
  const painter=layer.getContext('2d',{willReadFrequently:true});painter.imageSmoothingQuality='high';
  painter.drawImage(scanImage,0,0,side,side);
  const uv=new Uint16Array(mesh.count*2),source=new DataView(mesh.packed.buffer,mesh.packed.byteOffset);
  for(let i=0;i<mesh.count;i++){
   uv[2*i]=source.getUint16(i*mesh.stride+12,true);
   uv[2*i+1]=source.getUint16(i*mesh.stride+14,true);
  }
  softwareMaterial={pixels:painter.getImageData(0,0,side,side).data,uv,side};
  scanSize=side;scanImage=null;
 }
 function drawSoftwareSurface(r,view,f,cache,p){
  const {width:sw,height:sh,depth}=cache,pixels=cache.pixels.data;
  const {pos,normal,indices,color}=mesh,material=softwareMaterial;
  const projected=softwareVertices ||= new Float32Array(mesh.count*5);
  const coat=response(.72,1,p),cx=sw*(1+view.shiftX)/2,cy=sh*(1-view.shiftY)/2;
  for(let i=0;i<mesh.count;i++){
   const a=3*i,b=5*i,x=pos[a],y=pos[a+1],z=pos[a+2];
   projected[b]=cx+f*(r[0]*x+r[3]*y+r[6]*z);
   projected[b+1]=cy-f*(r[1]*x+r[4]*y+r[7]*z);
   projected[b+2]=r[2]*x+r[5]*y+r[8]*z;
   const nx=r[0]*normal[a]+r[3]*normal[a+1]+r[6]*normal[a+2];
   const ny=r[1]*normal[a]+r[4]*normal[a+1]+r[7]*normal[a+2];
   const nz=r[2]*normal[a]+r[5]*normal[a+1]+r[8]*normal[a+2],sign=nz<0?-1:1;
   const key=Math.max(0,(-.45*nx+.65*ny+.62*nz)*sign),fill=Math.max(0,(.55*nx+.15*ny+.82*nz)*sign);
   const ambient=mesh.ambient?.[i]??255,indirect=.72+.28*ambient/255;
   projected[b+3]=.84*indirect+.13*key+.03*fill;
   projected[b+4]=.54*indirect+.36*key+.08*fill;
  }
  const uv=material?.uv,texels=material?.pixels,side=material?.side;
  for(let face=0;face<indices.length;face+=3){
   const ia=indices[face],ib=indices[face+1],ic=indices[face+2],a=ia*5,b=ib*5,c=ic*5;
   const x=projected[a],y=projected[a+1],bx=projected[b]-x,by=projected[b+1]-y,cx1=projected[c]-x,cy1=projected[c+1]-y;
   const area=bx*cy1-by*cx1;if(Math.abs(area)<.015)continue;
   const left=Math.max(0,Math.ceil(x+Math.min(0,bx,cx1)-.5)),right=Math.min(sw-1,Math.floor(x+Math.max(0,bx,cx1)-.5));
   const top=Math.max(0,Math.ceil(y+Math.min(0,by,cy1)-.5)),bottom=Math.min(sh-1,Math.floor(y+Math.max(0,by,cy1)-.5));
   if(left>right||top>bottom)continue;
   const inv=1/area,du=cy1*inv,dv=-by*inv;
   const flow=motion?choreography.orders[ia]:clamp(.84*(1-clamp((pos[3*ia+1]+.82)/1.64))+.08*Math.sin(Math.atan2(pos[3*ia+2],pos[3*ia])+.4));
   const glaze=coat===1?1:.08*coat+(1-.08*coat)*smooth(flow*.42,flow*.42+.58,coat);
   for(let row=top;row<=bottom;row++){
    let u=((left+.5-x)*cy1-(row+.5-y)*cx1)*inv,v=(bx*(row+.5-y)-by*(left+.5-x))*inv;
    for(let col=left;col<=right;col++,u+=du,v+=dv){
     const w=1-u-v;if(u<0||v<0||w<0)continue;
     const pixel=row*sw+col,z=w*projected[a+2]+u*projected[b+2]+v*projected[c+2];
     if(z<depth[pixel])continue;depth[pixel]=z;
     let red,green,blue;
     if(material){
      const tx=Math.min(side-1,Math.floor((w*uv[ia*2]+u*uv[ib*2]+v*uv[ic*2])*side/65535));
      const ty=Math.min(side-1,Math.floor((w*uv[ia*2+1]+u*uv[ib*2+1]+v*uv[ic*2+1])*side/65535)),offset=(ty*side+tx)*4;
      red=texels[offset];green=texels[offset+1];blue=texels[offset+2];
     }else{
      red=w*color[ia*3]+u*color[ib*3]+v*color[ic*3];
      green=w*color[ia*3+1]+u*color[ib*3+1]+v*color[ic*3+1];
      blue=w*color[ia*3+2]+u*color[ib*3+2]+v*color[ic*3+2];
     }
     const tint=glaze*(w*projected[a+3]+u*projected[b+3]+v*projected[c+3]);
     const clay=(1-glaze)*(w*projected[a+4]+u*projected[b+4]+v*projected[c+4]),out=pixel*4;
     pixels[out]=red*tint+237*clay;pixels[out+1]=green*tint+233*clay;pixels[out+2]=blue*tint+223*clay;pixels[out+3]=255;
    }
   }
  }
 }
 function drawFallback(p){
  // A bounded software splat buffer keeps the real geometry, occlusion and
  // camera pose available without WebGL. No depth sorting or per-frame arrays.
  const resolution=low?[340,300,264][fallbackTier]:480,ratio=Math.min(1,resolution/Math.min(width,height));
  const sw=Math.max(1,Math.round(width*ratio)),sh=Math.max(1,Math.round(height*ratio));
  if(!fallbackRaster||fallbackRaster.width!==sw||fallbackRaster.height!==sh){
   const layer=document.createElement('canvas');layer.width=sw;layer.height=sh;
   const context=layer.getContext('2d',{alpha:true}),pixels=context.createImageData(sw,sh);
   fallbackRaster={width:sw,height:sh,layer,context,pixels,depth:new Float32Array(sw*sh)};
  }
  const cache=fallbackRaster,data=cache.pixels.data,depth=cache.depth;
  data.fill(0);depth.fill(-Infinity);
  const r=pose(p),view=camera(p,r),f=mesh.scale*Math.min(sw,sh)*.5*(options.scale||1)*view.zoom;
  if(p>=.72){
   drawSoftwareSurface(r,view,f,cache,p);cache.context.putImageData(cache.pixels,0,0);
   ctx.clearRect(0,0,width,height);ctx.drawImage(cache.layer,0,0,width,height);return;
  }
  const gather=reduced?1:response(0,.33,p),solid=response(.33,.72,p),material=response(.72,1,p);
  const n=Math.min(mesh.count,low?[28000,20000,15000][fallbackTier]:46000),density=Math.sqrt((low?28000:46000)/n);
  const radius=(.62+solid*2.35)*density*view.zoom,extent=Math.ceil(radius);
  const positions=mesh.pos,normals=mesh.normal,colors=mesh.color;
  if(motion&&!fallbackRoutes)fallbackRoutes=global.museumArtifactGeometry.makeMotionRoutes(positions,3,motion);
  for(let i=0;i<n;i++){
   const k=(i*127+580)%mesh.count,j=k*3,seed=(i+.5)/n;
   let x=positions[j],y=positions[j+1],z=positions[j+2];
   let landed=gather;
   if(motion){
    const at=k*7,start=motionView.delay*fallbackRoutes[at+6];
    landed=reduced?1:smooth(start,start+1-motionView.delay,p/.42);
    if(landed<1){
     const from=1-landed;
     if(motion==='wheel'){
      const turn=fallbackRoutes[at]+fallbackRoutes[at+3]*landed;
      const distance=fallbackRoutes[at+2]*from+fallbackRoutes[at+4]*landed;
      x=Math.cos(turn)*distance;y=fallbackRoutes[at+1]*from+y*landed;z=Math.sin(turn)*distance;
     }else{
      const a=from*from,b=2*from*landed,c=landed*landed;
      x=a*fallbackRoutes[at]+b*fallbackRoutes[at+3]+c*x;
      y=a*fallbackRoutes[at+1]+b*fallbackRoutes[at+4]+c*y;
      z=a*fallbackRoutes[at+2]+b*fallbackRoutes[at+5]+c*z;
     }
    }
   }else if(gather<1){
    const hash=Math.sin(seed*1271.7+41.3)*43758.5453,seed2=hash-Math.floor(hash);
    const angle=seed*10.8+Math.floor(seed2*4)*1.5708+p*21,radius=1.1+seed2*1.65,drift=1-gather;
    x=x*gather+Math.cos(angle)*radius*drift;
    y=y*gather+((seed-.5)*3.4+Math.sin(angle)*.16)*drift;
    z=z*gather+Math.sin(angle)*radius*.64*drift;
   }
   const qx=r[0]*x+r[3]*y+r[6]*z,qy=r[1]*x+r[4]*y+r[7]*z,qz=r[2]*x+r[5]*y+r[8]*z;
   const sx=sw*.5+qx*f+view.shiftX*sw*.5,sy=sh*.5-qy*f-view.shiftY*sh*.5,ix=Math.round(sx),iy=Math.round(sy);
   if(ix<-extent||iy<-extent||ix>=sw+extent||iy>=sh+extent)continue;
   const radial=Math.hypot(sx/sw*2-1,sy/sh*2-1);
   let edge=landed<1?1-smooth(.66,1.04,radial):1;
   if(p<.27){
    const nx=sx/sw*2-1,ny=1-sy/sh*2,wide=view.shiftX>.14;
    const distance=wide?Math.hypot(nx+.66,(ny+.12)*.77):Math.hypot((nx+.38)*.44,ny-.72);
    const room=smooth(.26,.64,distance);
    edge*=room+(1-room)*smooth(.12,.27,p);
   }
   if(edge<.005)continue;
   let nx=r[0]*normals[j]+r[3]*normals[j+1]+r[6]*normals[j+2];
   let ny=r[1]*normals[j]+r[4]*normals[j+1]+r[7]*normals[j+2];
   let nz=r[2]*normals[j]+r[5]*normals[j+1]+r[8]*normals[j+2];
   if(nz<0){nx=-nx;ny=-ny;nz=-nz;}
   const key=Math.max(0,(-.45*nx+.65*ny+.62*nz)/1.005),fill=Math.max(0,(.55*nx+.15*ny+.82*nz)/.9987),shade=.54+.36*key+.08*fill;
   const surfaceY=clamp((positions[j+1]+.82)/1.64),around=.5+.5*Math.sin(Math.atan2(positions[j+2],positions[j])+.4);
   const flow=motion?choreography.orders[k]:clamp(.84*(1-surfaceY)+.16*(around-.5));
   const localSolid=motion?smooth(.52*flow,.52*flow+.48,clamp((p-.33)/.39)):solid;
   const undercoat=.08*material,texture=undercoat+(1-undercoat)*smooth(flow*.42,flow*.42+.58,material),pigmentLight=.84+.13*key+.03*fill;
   const clayR=237.15*shade,clayG=233.07*shade,clayB=223.125*shade;
   const litR=clayR+(colors[j]*pigmentLight-clayR)*texture;
   const litG=clayG+(colors[j+1]*pigmentLight-clayG)*texture;
   const litB=clayB+(colors[j+2]*pigmentLight-clayB)*texture;
   const cloudShade=.62+.25*key;
   const red=(motion?98:colors[j]*cloudShade)*(1-localSolid)+litR*localSolid;
   const green=(motion?86:colors[j+1]*cloudShade)*(1-localSolid)+litG*localSolid;
   const blue=(motion?67:colors[j+2]*cloudShade)*(1-localSolid)+litB*localSolid;
   const dotRadius=motion?(.62+localSolid*2.35)*density*view.zoom:radius;
   const dotExtent=motion?Math.ceil(dotRadius):extent;
   for(let dy=-dotExtent;dy<=dotExtent;dy++){
    const py=iy+dy;if(py<0||py>=sh)continue;
    for(let dx=-dotExtent;dx<=dotExtent;dx++){
     const px=ix+dx;if(px<0||px>=sw)continue;
     const ox=px-sx,oy=py-sy,coverage=clamp((dotRadius+.5)*(dotRadius+.5)-ox*ox-oy*oy)*edge;
     if(coverage<.05)continue;
     const at=py*sw+px;if(qz<depth[at])continue;
     // Composite a nearer splat over the previous surface instead of punching
     // transparent pinholes through it at each antialiased particle edge.
     const alpha=coverage*(.84+.16*solid),offset=at*4,behind=data[offset+3]/255*(1-alpha),combined=alpha+behind;
     depth[at]=qz;data[offset]=(red*alpha+data[offset]*behind)/combined;
     data[offset+1]=(green*alpha+data[offset+1]*behind)/combined;
     data[offset+2]=(blue*alpha+data[offset+2]*behind)/combined;data[offset+3]=combined*255;
    }
   }
  }
  cache.context.putImageData(cache.pixels,0,0);
  ctx.clearRect(0,0,width,height);ctx.imageSmoothingEnabled=true;
  ctx.drawImage(cache.layer,0,0,width,height);
 }
 function draw(force=false){if(disposed||lost||(!visible&&!force&&!options.renderWhenHidden))return;const start=performance.now();try{if(mode==='webgl')drawGL(progress);else if(mode==='canvas2d')drawFallback(progress);}catch(e){error=String(e);mode='failed';}lastMs=performance.now()-start;lastDrawAt=start;frameCount++;if(lastMs>22)slowFrames++;else slowFrames=Math.max(0,slowFrames-1);if(slowFrames>10){if(mode==='webgl'&&!surfaceBudgetLimited){surfaceBudgetLimited=true;resize();}else if(!low){low=true;resize();}else if(mode==='canvas2d'&&fallbackTier<2){fallbackTier++;fallbackRaster=null;}slowFrames=0;}}
 function resize(){if(disposed)return;const r=canvas.getBoundingClientRect();rectW=Math.max(1,canvas.clientWidth||r.width||canvas.width||300);rectH=Math.max(1,canvas.clientHeight||r.height||canvas.height||300);// Keep the dense mobile particle pass light. Once formed, trade the points
  // for a crisper surface, under a fixed pixel budget even on high-DPI phones.
  const base=low?1.25:1.75;
  const surface=mode==='webgl'&&progress>=.72&&!surfaceBudgetLimited;
  const cap=surface?Math.max(base,Math.min(2,Math.sqrt((low?1300000:3400000)/(rectW*rectH)))):base;
  dpr=Math.min(options.dpr||global.devicePixelRatio||1,cap);width=Math.max(1,Math.round(rectW*dpr));height=Math.max(1,Math.round(rectH*dpr));if(canvas.width!==width)canvas.width=width;if(canvas.height!==height)canvas.height=height;schedule();}
 function onLost(e){e.preventDefault();lost=true;mode='context-lost';haltPresentation();}
 function onRestore(){lost=false;try{initializeGL();resize();draw();}catch(e){error=String(e);mode='failed';}}
 function onMotion(e){if(options.reducedMotion===undefined){reduced=e.matches;if(reduced){viewerAngle=0;transferAngle=0;viewerPitch=0;transferPitch=0;autoOrbitPhase=0;lastRotationTick=0;}schedule();}}
 function onVisibility(){if(document.hidden)haltPresentation();else schedule();}
 const ready=Promise.resolve().then(async()=>{
  if(disposed)return api;
  try{gl=canvas.getContext('webgl',{alpha:true,antialias:!low,depth:true,premultipliedAlpha:true,preserveDrawingBuffer:false,powerPreference:low?'low-power':'high-performance'});}catch(e){error=String(e);}
  if(mesh.atlas?.length){try{scanImage=await readScanImage(mesh.atlas);}catch{/* Keep the sampled vertex colors if image decode is unavailable. */}}
  if(disposed)return api;
  if(gl){
   try{initializeGL();}catch(e){error=String(e);mode='failed';}
  }else{ctx=canvas.getContext('2d',{alpha:true});mode=ctx?'canvas2d':'failed';if(ctx)setupSoftwareMaterial();}
  resize();draw();return api;
 });
 canvas.addEventListener('webglcontextlost',onLost,false);canvas.addEventListener('webglcontextrestored',onRestore,false);
 const ro=global.ResizeObserver?new ResizeObserver(resize):null;if(ro)ro.observe(canvas);else global.addEventListener('resize',resize);
 const io=global.IntersectionObserver?new IntersectionObserver(es=>{visible=es[0]?.isIntersecting!==false;if(visible)schedule();else haltPresentation();},{rootMargin:'160px'}):null;if(io)io.observe(canvas);
 if(media?.addEventListener)media.addEventListener('change',onMotion);document.addEventListener('visibilitychange',onVisibility);
 const api={ready,setProgress(p){if(updateProgress(p))schedule();return api;},setFrame,setPresentation,setDetailView,orbitBy,resize,renderNow(){draw(true);return api;},capture(type='image/png',quality=.94){draw(true);return canvas.toDataURL(type,quality);},getStatus(){return {mode,motion:motion||'original',progress,rotation:extraRotation(),rotationPitch:extraPitch(),orientation:{...lastOrientation},rotating:isRotating(),presentationActive,travelFraction,detailView:detailRequested,detailWeight,cameraZoom:lastCamera.zoom,cameraShift:[lastCamera.shiftX,lastCamera.shiftY],cameraFocus:lastCamera.focus,frameCount,lastDrawAt,fallbackTier,width,height,dpr,low,reducedMotion:reduced,particles:count,triangles:mesh.triangles,scanTextureSize:scanSize,lastFrameMs:lastMs,error};},dispose(){disposed=true;haltPresentation();ro?.disconnect();io?.disconnect();global.removeEventListener('resize',resize);document.removeEventListener('visibilitychange',onVisibility);media?.removeEventListener?.('change',onMotion);canvas.removeEventListener('webglcontextlost',onLost);canvas.removeEventListener('webglcontextrestored',onRestore);scanImage=null;if(gl&&!lost){if(scanTexture)gl.deleteTexture(scanTexture);[vm,im,vp,vr,vo,ambientBuffer].forEach(b=>b&&gl.deleteBuffer(b));[pm,pp].forEach(p=>p&&gl.deleteProgram(p));}mode='disposed';}};
 return api;
}
global.prepareArtifactMount=prepareArtifactMount;
global.mountArtifactStage=mountArtifactStage;
})(window);
