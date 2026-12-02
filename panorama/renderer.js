'use strict';
// Map the six source faces to a viewing ray. The Canvas renderer also works from
// file URLs, where browsers restrict uploading local photographs as GL textures.
function createTourRenderer(stage) {
  const surface=document.createElement('canvas');
  surface.className='panorama-surface';surface.setAttribute('aria-hidden','true');stage.prepend(surface);
  const getGL = () => {try{return surface.getContext('webgl',{alpha:false,depth:false,antialias:false,powerPreference:'low-power'});}catch{return null;}};
  let gl=location.protocol==='file:'?null:getGL(), context=null, images=[], textures=[], uniforms={}, program, canvas=surface;
  const vertices='attribute vec2 a;varying vec2 v;void main(){v=a;gl_Position=vec4(a,0.,1.);}';
  const fragment=`precision highp float;
varying vec2 v;uniform vec4 rot;uniform vec2 lens;
uniform sampler2D frontTex,rightTex,backTex,leftTex,upTex,downTex;
void main(){
  float x=v.x*lens.x, y=-v.y*lens.y;
  float z=-y*rot.z-rot.w;
  vec3 d=vec3(x*rot.y-z*rot.x,y*rot.w-rot.z,x*rot.x+z*rot.y);
  vec3 a=abs(d);
  if(a.z>=a.x&&a.z>=a.y){
    gl_FragColor=d.z<0.?texture2D(frontTex,.5+.5*vec2(d.x,d.y)/a.z):texture2D(backTex,.5+.5*vec2(-d.x,d.y)/a.z);
  }else if(a.x>=a.y){
    gl_FragColor=d.x>0.?texture2D(rightTex,.5+.5*vec2(d.z,d.y)/a.x):texture2D(leftTex,.5+.5*vec2(-d.z,d.y)/a.x);
  }else{
    gl_FragColor=d.y<0.?texture2D(upTex,.5+.5*vec2(d.x,-d.z)/a.y):texture2D(downTex,.5+.5*vec2(d.x,d.z)/a.y);
  }
}`;
  function initGL(){
    const shader=(type,code)=>{
      const s=gl.createShader(type);gl.shaderSource(s,code);gl.compileShader(s);
      if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error('全景着色器初始化失败');
      return s;
    };
    program=gl.createProgram();gl.attachShader(program,shader(gl.VERTEX_SHADER,vertices));gl.attachShader(program,shader(gl.FRAGMENT_SHADER,fragment));gl.linkProgram(program);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw new Error('全景渲染器初始化失败');
    gl.useProgram(program);const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
    const a=gl.getAttribLocation(program,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
    for(const name of ['rot','lens'])uniforms[name]=gl.getUniformLocation(program,name);
    for(const [i,name] of ['frontTex','rightTex','backTex','leftTex','upTex','downTex'].entries()){
      textures[i]=gl.createTexture();gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,textures[i]);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
      gl.uniform1i(gl.getUniformLocation(program,name),i);
    }
  }
  function software(){
    if(context)return;
    if(gl){const spare=document.createElement('canvas');spare.className=surface.className;spare.setAttribute('aria-hidden','true');surface.replaceWith(spare);canvas=spare;}
    gl=null;context=canvas.getContext('2d',{alpha:false});
  }
  if(gl){try{initGL();}catch{software();}}else software();
  let lastView=null;
  surface.addEventListener('webglcontextlost',e=>{e.preventDefault();software();if(lastView)draw(...lastView);});
  function setImages(next){
    images=next;
    if(gl){try{
      for(const [i,img] of images.entries()){gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,textures[i]);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,img);}
    }catch{software();}}
  }
  // Cube faces are tessellated into small triangles for browsers without WebGL.
  // Clip against the camera near plane before perspective division.
  const grid=10,meshes=[];
  const orient=[(u,v)=>[u,v,-1],(u,v)=>[1,v,u],(u,v)=>[-u,v,1],(u,v)=>[-1,v,-u],(u,v)=>[u,-1,-v],(u,v)=>[u,1,v]];
  for(const face of orient){
    const points=[];for(let y=0;y<=grid;y++)for(let x=0;x<=grid;x++){
      points.push([...face(x/grid*2-1,y/grid*2-1),x/grid,y/grid]);
    }meshes.push(points);
  }
  function softwareDraw(w,h,f,sy,cy,sp,cp){
    const ctx=context;ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#26322c';ctx.fillRect(0,0,w,h);
    for(let face=0;face<6;face++){
      const image=images[face], side=image.naturalWidth;
      const verts=meshes[face].map(([x,y,z,u,v])=>{const xr=x*cy+z*sy,zr=-x*sy+z*cy;return [xr,y*cp-zr*sp,-(y*sp+zr*cp),u*side,v*side];});
      const triangle=(a,b,c)=>{
        const proj=q=>[w/2+f*q[0]/q[2],h/2+f*q[1]/q[2]];
        const [A,B,C]=[a,b,c].map(proj);
        if(Math.max(A[0],B[0],C[0])<0||Math.min(A[0],B[0],C[0])>w||Math.max(A[1],B[1],C[1])<0||Math.min(A[1],B[1],C[1])>h)return;
        const ux=b[3]-a[3],uy=b[4]-a[4],vx=c[3]-a[3],vy=c[4]-a[4],d=ux*vy-uy*vx;
        if(Math.abs(d)<.0001)return;
        const dx=B[0]-A[0],dy=B[1]-A[1],ex=C[0]-A[0],ey=C[1]-A[1];
        const m11=(dx*vy-ex*uy)/d,m12=(ex*ux-dx*vx)/d,m21=(dy*vy-ey*uy)/d,m22=(ey*ux-dy*vx)/d;
        const mx=(A[0]+B[0]+C[0])/3,my=(A[1]+B[1]+C[1])/3;
        ctx.save();ctx.beginPath();
        for(const [i,q] of [A,B,C].entries()){const x=q[0]-mx,y=q[1]-my,n=Math.hypot(x,y)||1;ctx[i?'lineTo':'moveTo'](q[0]+x*.64/n,q[1]+y*.64/n);}
        ctx.closePath();ctx.clip();ctx.setTransform(m11,m21,m12,m22,A[0]-m11*a[3]-m12*a[4],A[1]-m21*a[3]-m22*a[4]);ctx.drawImage(image,0,0);ctx.restore();
      };
      for(let y=0;y<grid;y++)for(let x=0;x<grid;x++){
        const a=y*(grid+1)+x;
        const poly=[verts[a],verts[a+1],verts[a+grid+2],verts[a+grid+1]];
        if(poly.every(q=>q[2]<=.04))continue;
        const clipped=[];
        for(let i=0;i<4;i++){
          const u=poly[(i+3)%4],v=poly[i],vi=v[2]>.04,ui=u[2]>.04;
          if(vi!==ui){const k=(.04-u[2])/(v[2]-u[2]);clipped.push(u.map((n,j)=>n+(v[j]-n)*k));}
          if(vi)clipped.push(v);
        }
        for(let j=1;j<clipped.length-1;j++)triangle(clipped[0],clipped[j],clipped[j+1]);
      }
    }
  }
  function draw(yaw,pitch,fov){
    lastView=[yaw,pitch,fov];if(images.length!==6)return;
    const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;
    const ratio=Math.min(devicePixelRatio||1,gl?2:1,Math.sqrt((gl?2200000:950000)/(w*h)));
    const W=Math.max(1,Math.round(w*ratio)),H=Math.max(1,Math.round(h*ratio));
    if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H;}
    const rad=Math.PI/180,sx=Math.sin(yaw*rad),cx=Math.cos(yaw*rad),sp=Math.sin(pitch*rad),cp=Math.cos(pitch*rad),yf=Math.tan(fov*rad/2);
    if(gl){gl.viewport(0,0,W,H);gl.uniform4f(uniforms.rot,sx,cx,sp,cp);gl.uniform2f(uniforms.lens,yf*W/H,yf);gl.drawArrays(gl.TRIANGLES,0,3);}
    else softwareDraw(W,H,(H/2)/yf,sx,cx,sp,cp);
  }
  return {draw,setImages};
}
