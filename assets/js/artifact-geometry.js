(() => {
'use strict';
function decode(encoded){
 let bytes;
 if(typeof encoded==='string'){
  const raw=atob(encoded);bytes=new Uint8Array(raw.length);
  for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);
 }else bytes=new Uint8Array(encoded);
 const h=new Uint32Array(bytes.buffer,0,4),count=h[0],triangles=h[1],stride=h[2];
 if(stride!==12 && stride!==16)throw new Error('Unrecognized stage mesh layout');
 const packed=new Uint8Array(bytes.buffer,16,count*stride);
 const indices=new Uint16Array(bytes.buffer,16+packed.byteLength,triangles*3);
 const tail=bytes.subarray(indices.byteOffset+indices.byteLength);
 const atlas=stride===16 ? tail : null;
 const ambient=stride===12 && tail.length===count ? tail : null;
 const dv=new DataView(bytes.buffer,16,packed.byteLength),pos=new Float32Array(count*3),normal=new Float32Array(count*3),color=new Uint8Array(count*3);
 for(let i=0;i<count;i++)for(let k=0;k<3;k++){pos[i*3+k]=dv.getInt16(i*stride+k*2,true)/32767;normal[i*3+k]=dv.getInt8(i*stride+6+k)/127;color[i*3+k]=dv.getUint8(i*stride+9+k);}
 const r=rotation(110*Math.PI/180,15*Math.PI/180);let minX=Infinity,maxX=-Infinity,minY=Infinity,maxY=-Infinity;
 for(let i=0;i<count;i++){const x=pos[i*3],y=pos[i*3+1],z=pos[i*3+2],xx=r[0]*x+r[3]*y+r[6]*z,yy=r[1]*x+r[4]*y+r[7]*z;minX=Math.min(minX,xx);maxX=Math.max(maxX,xx);minY=Math.min(minY,yy);maxY=Math.max(maxY,yy);}
 return {bytes,packed,indices,atlas,ambient,stride,count,triangles,pos,normal,color,scale:1.58/Math.max(maxX-minX,maxY-minY)};
}
function rotation(y,p){const a=Math.cos(y),b=Math.sin(y),c=Math.cos(p),d=Math.sin(p);return new Float32Array([a,d*b,-c*b,0,c,d,b,-d*a,c*a]);}
// Stratify samples by triangle area so the wide walls and fluted rim have the
// same surface density, including where the mesh has fewer original vertices.
function makeSurfaceSamples(mesh, count) {
  const areas = new Float64Array(mesh.triangles);
  const {pos, normal, indices} = mesh;
  let area = 0;
  for (let i = 0; i < areas.length; i++) {
    const a = indices[i*3]*3, b = indices[i*3+1]*3, c = indices[i*3+2]*3;
    const ux = pos[b]-pos[a], uy = pos[b+1]-pos[a+1], uz = pos[b+2]-pos[a+2];
    const vx = pos[c]-pos[a], vy = pos[c+1]-pos[a+1], vz = pos[c+2]-pos[a+2];
    area += Math.hypot(uy*vz-uz*vy, uz*vx-ux*vz, ux*vy-uy*vx);
    areas[i] = area;
  }
  let randomState = 580;
  function random() {
    randomState = (Math.imul(randomState, 1664525) + 1013904223) >>> 0;
    return randomState / 4294967296;
  }
  const samples = new Float32Array(count*7);
  let face = 0;
  for (let i = 0; i < count; i++) {
    const target = (i+random())*area/count;
    while (face < areas.length-1 && areas[face] < target) face++;
    const a = indices[face*3]*3, b = indices[face*3+1]*3, c = indices[face*3+2]*3;
    const radius = Math.sqrt(random()), u = 1-radius, v = radius*random(), w = radius-v;
    const start = i*7;
    for (let k = 0; k < 3; k++) {
      samples[start+k] = u*pos[a+k]+v*pos[b+k]+w*pos[c+k];
      samples[start+3+k] = u*normal[a+k]+v*normal[b+k]+w*normal[c+k];
    }
    samples[start+6] = random();
  }
  return samples;
}
function pickSurfaceAnchor(mesh,targetX,targetY){
 const r=rotation(110*Math.PI/180,15*Math.PI/180);let best=Infinity,index=0;
 for(let i=0;i<mesh.count;i++){const j=i*3,x=mesh.pos[j],y=mesh.pos[j+1],z=mesh.pos[j+2],qx=r[0]*x+r[3]*y+r[6]*z,qy=r[1]*x+r[4]*y+r[7]*z,qz=r[2]*x+r[5]*y+r[8]*z;const score=(qx-targetX)**2+(qy-targetY)**2+.025*(1-qz);if(score<best){best=score;index=j;}}
 return [mesh.pos[index],mesh.pos[index+1],mesh.pos[index+2]];
}

// Coordinates on the face seen at the stage's 110° landing azimuth. The
// archived meshes are Y-up; U is horizontal, V is height and D is depth.
const faceX = Math.cos(110 * Math.PI / 180), faceZ = Math.sin(110 * Math.PI / 180);
const saturate = value => Math.max(0, Math.min(1, value));
const customMotions = new Set(['wheel', 'radial', 'figure', 'seal']);
function orderAt(motion, x, y, z) {
  const u = x * faceX + z * faceZ;
  if (motion === 'wheel') return saturate(.50 + .71 * y + .065 * Math.sin(2 * Math.atan2(z, x) - 4 * y));
  if (motion === 'radial') return saturate(Math.hypot(u, y));
  if (motion === 'figure') return saturate(.50 + .50 * y);
  // The facets close and colour one horizontal course at a time.
  return saturate((Math.min(5, Math.floor(saturate(.5 + .5 * y) * 6)) + .48 + .43 * u) / 6);
}
function writeFacePoint(out, i, u, y, depth) {
  out[i] = u * faceX - depth * faceZ;
  out[i + 1] = y;
  out[i + 2] = u * faceZ + depth * faceX;
}
// Generate curved paths once, outside the render loop. WebGL and software
// interpolate the same seven values per sample (origin, guide, surface order).
function makeMotionRoutes(positions, stride, motion) {
  const count = positions.length / stride, routes = new Float32Array(count * 7);
  const tau = 2 * Math.PI;
  for (let i = 0; i < count; i++) {
    const j = i * stride, k = i * 7;
    const x = positions[j], y = positions[j + 1], z = positions[j + 2];
    const seed = stride === 7 ? positions[j + 6] : ((Math.imul(i + 580, 2654435761) >>> 0) / 4294967296);
    const jitter = ((seed * 757.23) % 1) - .5;
    const order = orderAt(motion, x, y, z);
    routes[k + 6] = order;
    if (motion === 'wheel') {
      // Two continuous helical threads, each winding onto the measured wall.
      const lane = seed < .5 ? 0 : Math.PI;
      const angle = order * 9.0 + lane + jitter * .14;
      const distance = ((Math.atan2(z, x) - angle) % tau + tau) % tau;
      routes[k] = angle;
      routes[k + 1] = y * 1.65 + jitter * .08;
      routes[k + 2] = 1.04 + .14 * order + jitter * .09;
      routes[k + 3] = distance + tau;
      routes[k + 4] = Math.hypot(x, z);
      continue;
    }
    const u = x * faceX + z * faceZ, depth = -x * faceZ + z * faceX;
    if (motion === 'radial') {
      const polar = Math.atan2(y, u);
      const angle = Math.round(polar * 12 / tau) * tau / 12;
      const centralRing = seed > .78;
      const ray = centralRing ? polar : angle + .1 * jitter;
      const base = centralRing ? .16 + .025 * jitter : (.045 + .50 * (seed / .78) ** 1.5) * Math.sqrt(order);
      writeFacePoint(routes, k, Math.cos(ray) * base, Math.sin(ray) * base, depth + .04 * jitter);
      const reach = .82 * order;
      writeFacePoint(routes, k + 3, Math.cos(ray) * reach, Math.sin(ray) * reach, depth);
    } else if (motion === 'figure') {
      // Two banks of dust feed the foot of the bronze. Only the actual scan
      // determines the shape of each successive height band.
      const angle = seed * tau, grain = jitter + .5, radius = .30 + .46 * grain;
      const side = Math.cos(angle), baseU = side * radius;
      const baseY = -1.01 + side * side * (.23 + .33 * grain) + .055 * jitter;
      writeFacePoint(routes, k, baseU, baseY, Math.sin(angle) * radius * .50);
      writeFacePoint(routes, k + 3, u + .14 * Math.sin(angle), -.94 + .80 * order, depth + .1 * jitter);
    } else {
      const shelf = Math.min(5, Math.floor(saturate(.5 + .5 * y) * 6));
      const side = shelf % 2 ? 1 : -1;
      const bandY = (shelf - 2.5) * .42;
      writeFacePoint(routes, k, u * .96 + side * .51, bandY + .045 * jitter, depth * .6 + side * .22);
      writeFacePoint(routes, k + 3, u + side * .18, bandY, depth + side * .11);
    }
  }
  return routes;
}
function motionGeometry(mesh, particles, motion) {
  if (!customMotions.has(motion)) return null;
  const orders = new Float32Array(mesh.count);
  for (let i = 0; i < orders.length; i++) {
    orders[i] = orderAt(motion, mesh.pos[i*3], mesh.pos[i*3+1], mesh.pos[i*3+2]);
  }
  return {motion, routes: makeMotionRoutes(particles, 7, motion), orders};
}
function prepare(encoded, count, motion) {
  const mesh = decode(encoded);
  const particles = makeSurfaceSamples(mesh, count);
  return {
    mesh,
    particles,
    choreography: motionGeometry(mesh, particles, motion),
    rimAnchor: pickSurfaceAnchor(mesh, -.15, .55),
    glazeAnchor: pickSurfaceAnchor(mesh, .16, .18)
  };
}

if (typeof document === 'undefined') {
  self.onmessage = ({data}) => {
    const result = prepare(data.encoded, data.count, data.motion);
    const {mesh, particles, choreography} = result;
    // The index and packed vertex views already share the original byte buffer.
    const buffers = [mesh.bytes.buffer, mesh.pos.buffer, mesh.normal.buffer, mesh.color.buffer, particles.buffer];
    if (choreography) buffers.push(choreography.routes.buffer, choreography.orders.buffer);
    self.postMessage(result, buffers);
  };
} else {
  self.museumArtifactGeometry = {prepare, rotation, motionGeometry, makeMotionRoutes};
}
})();
