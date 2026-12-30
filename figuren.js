/* 3D-Studio. Lokale Geometrie, ein Puffer pro Figur, ein Zeichenaufruf pro Gelenk. */
const Studio3D=(()=>{
 const vertex=`
  attribute vec3 pos, normal, tint;
  attribute vec2 finish;
  uniform vec3 head, shift, pivot, stretch;
  uniform vec2 look;
  varying vec3 n,col;
  varying vec2 mat;
  mat2 rot(float a){float c=cos(a), s=sin(a);return mat2(c,s,-s,c);}
  void main(){
   vec3 p=(pos-pivot)*stretch+pivot, nn=normalize(normal/stretch);
   p.xy+=look;
   p.yz=rot(head.x)*p.yz;
   p.xz=rot(head.y)*p.xz;
   p.xy=rot(head.z)*p.xy;
   nn.yz=rot(head.x)*nn.yz;
   nn.xz=rot(head.y)*nn.xz;
   nn.xy=rot(head.z)*nn.xy;
   p+=shift;
   gl_Position=vec4(p.xy/1.72,-p.z*.27,1.);
   n=nn;col=tint;mat=finish;
  }`;
 const fragment=`
  precision mediump float;
  varying vec3 n,col;
  varying vec2 mat;
  void main(){
   vec3 N=normalize(n);
   float key=max(0.,dot(N,normalize(vec3(-.50,.72,.74)))*.72+.28);
   float rim=pow(1.-clamp(N.z,0.,1.),2.);
   float gloss=mat.x;
   float hot=max(0.,dot(N,normalize(vec3(-.38,.54,1.))));
   float bounce=max(0.,dot(N,normalize(vec3(.29,-.73,.46))));
   vec3 lit=col*(vec3(.48,.43,.54)+vec3(.59,.59,.53)*key);
   lit+=col*vec3(.15,.16,.34)*bounce;
   lit+=vec3(.85,.89,1.)*(.06*pow(hot,9.)+gloss*.76*pow(hot,55.));
   lit+=vec3(.14,.55,.95)*gloss*.53*pow(max(0.,dot(N,normalize(vec3(.74,.37,.45)))),23.);
   lit+=mix(vec3(.40,.27,.87),vec3(.28,.80,1.),N.x*.5+.5)*rim*(.13+gloss*.42+.27*max(0.,N.y));
   gl_FragColor=vec4(mix(lit,col,mat.y),1.);
  }`;
 const pi=Math.PI,sin=Math.sin,cos=Math.cos,spow=(x,p)=>Math.sign(x)*Math.pow(Math.abs(x),p);
 const steel=0xd4e1f7,gold=0xffba39,night=0x17142c,white=0xfffaff,cyan=0x57f8ff;
 function sculpt(id){
  const vertices=[],parts=new Map();
  let tris;
  function joint(name='head',x=0,y=0,z=0){
   if(!parts.has(name))parts.set(name,{name,pivot:[x,y,z],faces:[]});
   tris=parts.get(name).faces;
  }
  function surface(w,h,paint,gloss,fn){
   const start=vertices.length/11;
   const r=(paint>>16&255)/255,g=(paint>>8&255)/255,b=(paint&255)/255;
   for(let j=0;j<=h;j++)for(let i=0;i<=w;i++){
    const [x,y,z,nx,ny,nz]=fn(i/w,j/h);
    vertices.push(x,y,z,nx,ny,nz,r,g,b,Math.max(0,gloss),gloss<0?1:0);
    if(i&&j){const k=start+j*(w+1)+i;tris.push(k-w-2,k-w-1,k,k-w-2,k,k-1)}
   }
  }
  // Superellipsoide erlauben runde Wangen und weich gefräste Gehäusekanten.
  function oval(c,x,y,z,rx,ry=rx,rz=rx,a=0,gl=.14,p=1){
   const ca=cos(a),sa=sin(a),sz=Math.max(rx,ry,rz);
   const count=sz>.72?36:sz>.26?20:sz>.11?14:10;
   surface(count,count/2,c,gl,(u,v)=>{
    const A=u*2*pi,B=(v-.5)*pi,cb=cos(B);
    const X=sin(A)*cb,Y=sin(B),Z=cos(A)*cb;
    const dx=rx*spow(X,p),dy=ry*spow(Y,p),dz=rz*spow(Z,p);
    const nx=spow(X,2-p)/rx,ny=spow(Y,2-p)/ry,nz=spow(Z,2-p)/rz;
    return [x+ca*dx-sa*dy,y+ca*dy+sa*dx,z+dz,ca*nx-sa*ny,ca*ny+sa*nx,nz];
   });
  }
  function pipe(c,z,r,path,gl=.18,steps=22,caps=true){
   surface(steps,10,c,gl,(u,v)=>{
    const [x,y]=path(u),[a,b]=path(u-.001),[d,e]=path(u+.001);
    const l=Math.hypot(d-a,e-b)||1,co=cos(v*2*pi);
    const X=co*(e-b)/l,Y=co*(a-d)/l,Z=sin(v*2*pi);
    return [x+r*X,y+r*Y,z+r*Z,X,Y,Z];
   });
   if(caps)for(const t of [0,1]){const [x,y]=path(t);oval(c,x,y,z,r,r,r,0,gl)}
  }
  const ring=(c,x,y,z,w,h,r,gl=.55)=>pipe(c,z,r,u=>[x+w*cos(2*pi*u),y+h*sin(2*pi*u)],gl,36,false);
  const both=fn=>{fn(-1);fn(1)};
  const robot=id===0,prof=id===1,dj=id===2,capt=id===3,alien=id===4;
  const skin=[steel,0xffbb8b,0xb8653a,0xf6a270,0xabee45][id];
  const hair=[night,0xf5ebff,0x32182a,0xb44b22,0x62992a][id];
  const jacket=[0x5169fe,0xd7e9ff,0x742992,0x283b7a,0x7451d9][id];
  joint('body');
  oval(jacket,0,-1.62,-.09,1.21,.77,.74,0,.36);
  oval(skin,0,-.96,0,.39,.39,.4);
  both(s=>{
   oval(robot?steel:alien?0x78edc6:dj?gold:white,.36*s,-1.28,.6,.23,.5,.136,-s*.55,.36,.63);
   oval(jacket,s*.98,-1.57,-.19,.43,.48,.57,s*.32,.42);
  });
  if(robot||alien){
   oval(0x28275d,0,-1.3,.67,.39,.28,.1,0,.18,.55);
   oval(cyan,0,-1.31,.78,.22,.053,.04,0,-1,.54);
  }else if(dj){
   oval(skin,0,-1.22,.64,.27,.35,.08);
   ring(gold,0,-1.43,.78,.144,.144,.043);
  }else{
   both(s=>oval(capt?0xb92f37:0xf54165,s*.195,-1.31,.79,.217,.14,.12,s*.22,.25,.68));
   oval(capt?gold:0x9b1448,0,-1.31,.89,.113);
  }
  joint();
  function eye(x,y,z,r,iris,k){
   joint('lid'+k,x,y,z);
   oval(0x49243e,x,y+.019,z-.024,r*1.07,r*1.19,r*.55);
   oval(white,x,y,z,r,r*1.14,r*.59,0,.25);
   joint('pupil'+k,x,y,z);
   oval(iris,x,y,z+r*.53,r*.72,r*.84,r*.24,0,.35);
   oval(0x161330,x,y+.012,z+r*.71,r*.505,r*.62,r*.13,0,.25);
   oval(white,x-r*.21,y+r*.37,z+r*.836,r*.19,r*.22,r*.07,0,-1);
   oval(0xafe9ff,x+r*.23,y-r*.23,z+r*.85,r*.088,r*.08,r*.05,0,-1);
   joint();
  }
  function smile(y,z,w){
   joint('mouth',0,y+.024,z);
   oval(0x511334,0,y,z,w,.16,.072,0,.04);
   oval(0xfe6174,0,y-.078,z+.054,w*.62,.062,.025,0,.1);
   oval(0xfffcfa,0,y+.078,z+.054,w*.78,.046,.026,0,.08);
   joint();
   both(s=>oval(0x752633,w*s*.92,y+.055,z-.017,.067,.039,.037,.58*s,.05));
  }
  if(robot){
   oval(0x5e6592,0,1.02,-.13,.052,.37,.052,-.08,.75);
   joint('lamp',.027,1.344,-.13);
   oval(0xfe1b47,.027,1.344,-.13,.153,.153,.153,0,1);
   oval(white,-.016,1.405,.005,.043,.032,.019,0,-1);
   joint();
   both(s=>{
    oval(0x273c83,1.13*s,-.01,-.05,.271,.492,.53,0,.74,.62);
    oval(0x4c79e9,1.266*s,-.01,.028,.181,.414,.48,0,.8,.68);
    oval(cyan,1.35*s,-.01,.12,.064,.272,.415,0,.55,.69);
   });
   oval(steel,0,-.028,0,1.18,.978,.765,0,.74,.56);
   oval(0x647194,0,-.061,.511,1.055,.827,.29,0,.65,.56);
   oval(0x0b1632,0,-.053,.582,.997,.762,.312,0,.29,.57);
   both(s=>{
    joint('lid'+s,s*.431,.041,.88);
    oval(0x094370,s*.431,.041,.865,.162,.277,.046,0,.03,.69);
    oval(0x12dffa,s*.431,.04,.902,.135,.247,.037,0,-1,.7);
    oval(0x80ffff,s*.431,.04,.93,.1,.211,.028,0,-1,.7);
    joint();
    for(let i=0;i<3;i++)oval(0x4092cc,s*(.528+i*.069),-.282,.864,.022,.05,.014,-.33,0);
   });
   joint('mouth',0,-.268,.92);
   pipe(0x25fcff,.92,.039,t=>[.44*t-.22,-.264-.11*sin(t*pi)],-1);
  }else if(alien){
   both(s=>{
    oval(0x7ec638,.49*s,.962,-.18,.05,.39,.05,-s*.44);
    oval(0xff5797,.651*s,1.266,-.18,.12,.125,.12,0,.69);
    oval(skin,s*1.035,-.086,0,.381,.21,.138,.62*s);
    oval(0x6ab63d,s*1.105,-.061,.115,.211,.088,.07,s*.62);
   });
   oval(skin,0,.053,0,1.063,1.08,.848,0,.25);
   oval(skin,0,-.42,.25,.791,.62,.619);
   both(s=>{
    eye(s*.464,.028,.734,.334,0x8c4ed1,s);
    oval(0x72be38,s*.759,-.329,.601,.123,.064,.05,s*.2);
    for(let i=0;i<3;i++)oval(0x69af3d,s*(.48+i*.091),.62-i*.061,.57,.047-i*.006);
   });
   eye(0,.614,.744,.246,0x8155de,0);
   both(s=>oval(0x4d9627,s*.063,-.298,.876,.026,.043,.023,s*.4));
   smile(-.56,.853,.309);
  }else{
   // Grundform, Ohren, Wangen und Nasenrücken der menschlichen Figuren
   oval(skin,0,-.044,0,1,1.075,.835,0,.1,.94);
   both(s=>{
    oval(skin,s*.97,-.188,0,.222,.3,.173,s*-.17);
    oval(dj?0x823634:0xe37c66,s*1.024,-.181,.119,.11,.17,.047);
    oval(skin,.496*s,-.336,.398,.359,.289,.265);
    oval(dj?0xb65737:0xff9a78,.564*s,-.337,.646,.152,.069,.023,s*.07,.04);
    if(!dj&&(!capt||s<0))eye(.387*s,.039,.791,.19,prof?0x25a3c4:0x418ee1,s);
   });
   if(prof){
    oval(hair,0,.462,-.339,1.207,.89,.682);
    both(s=>{
     for(let i=0;i<5;i++){
      const a=i*.285;
      oval(i%2?0xd4d8f6:hair,s*(1.036*cos(a)+.045),.30+.77*sin(a),.02,.265,.469+.055*sin(i*3),.41,-s*(.74-.42*a));
     }
     oval(hair,s*.925,.16,.304,.137,.326,.195,s*.03);
     oval(hair,s*.35,.526,.758,.325,.094,.1,s*-.11);
     ring(0x2a2142,s*.406,.027,.985,.338,.351,.044,.66);
     ring(0xbaa1db,s*.406,.034,1.027,.34,.351,.012);
     oval(white,s*.406-.21,.24,1.042,.059,.015,.016,.68,-1);
     oval(0x272043,s*.866,.025,.541,.145,.041,.452);
    });
    pipe(night,.988,.029,t=>[t*.19-.095,.062+.037*sin(t*pi)]);
    oval(hair,-.072,1.14,.387,.255,.489,.257,-.68);
    oval(hair,.24,1.092,.339,.183,.40,.25,-.97);
   }else if(dj){
    oval(hair,0,.551,-.459,1.34,.973,.815);
    // Gestaffelte Locken bilden die Silhouette.
    for(let i=0;i<29;i++){
     const a=-.475+i*.146,r=.184+.048*sin(i*8);
     oval(i%3?hair:0x432236,1.155*cos(a),.53+.827*sin(a),.049+.096*sin(3*i),r,r*1.1,r*1.41,0,.07);
    }
    for(let i=-6;i<=6;i++)oval(i%2?hair:0x432236,i*.157,.895-i*i*.012+.022*cos(5*i),.415+.019*sin(i),.227,.222,.218,0,.07);
    both(s=>{
     ring(gold,s*1.029,-.409,.119,.082,.14,.026);
     oval(gold,s*.425,.055,.864,.402,.311,.108,s*.036,.79,.69);
     oval(0x281735,s*.425,.058,.903,.365,.276,.119,s*.036,.84,.69);
     oval(0xc891ba,s*.425-.119,.164,1.021,.106,.017,.011,.64,.32);
     oval(0xffd5ec,s*.425-.058,.151,1.021,.061,.012,.009,.64,.25);
     oval(gold,s*.89,.066,.542,.173,.045,.36);
    });
    pipe(gold,.971,.032,t=>[t*.155-.077,.137+.02*sin(t*pi)],.72);
    // Bühnenmikrofon
    joint('body');
    oval(night,-.897,-1.396,.986,.092,.35,.093,.233,.68);
    oval(steel,-.783,-.992,1.01,.226,.28,.218,.2,.77,.71);
    for(let i=-2;i<=2;i++)oval(0x312843,-.783-i*.016,-.992+i*.071,1.226,.17-Math.abs(i)*.02,.019,.016,.21);
    joint();
   }else{
    oval(0x7a271a,0,-.572,.043,1.053,.674,.773);
    for(let i=-5;i<=5;i++){
     const a=i*.253;
     oval(i%2?0xbd4e1b:0xaf3918,.829*sin(a),-.319-.636*cos(a),.571-.263*Math.abs(sin(a)),.221,.282,.243,a*.43);
    }
    ring(gold,1.04,-.476,.171,.12,.171,.035);
    oval(0xd02443,0,.609,.043,1.08,.231,.88,-.057,.16,.6);
    oval(night,0,.937,-.04,1.124,.551,.813,.07,.17,.74);
    both(s=>oval(night,.742*s,.897,.449,.583,.306,.263,.421*s,.17,.71));
    pipe(gold,.892,.038,u=>[2.48*u-1.24,.674+.448*Math.pow(Math.abs(2*u-1),2.6)],.75);
    // Kleines Emblem auf dem Dreispitz
    oval(white,0,1.039,.89,.186,.166,.061);
    oval(white,0,.912,.91,.122,.088,.058,0,.2,.54);
    both(s=>oval(night,.078*s,1.04,.954,.046,.054,.017));
    pipe(night,.974,.044,t=>[-.41+t*1.416,.517-.792*t],.12);
    oval(night,.398,.036,.948,.289,.263,.117,-.24,.2,.79);
    oval(0xe27135,-.428,.348,.816,.256,.068,.072,.15);
   }
   smile(-.574,.831,dj?.388:.303);
   both(s=>{
    oval(hair,.261*s,-.323,.905,dj?.272:.329,dj?.071:.123,.083,-s*.184,.082);
    if(!dj)oval(hair,.536*s,-.341,.843,.167,.08,.066,s*.42,.071);
   });
   oval(dj?0xc57949:0xff9a70,0,-.164,.962,prof?.193:.154,prof?.171:.129,.153,0,.18);
  }
  // Die winkende Hand ist am Handgelenk gelagert. Der Unterarm läuft
  // hinter den unteren Rand des runden Bildausschnitts.
  joint('wave');
  oval(jacket,0,-.43,1.08,.175,.53,.17,0,.24,.68);
  oval(robot?0x4384e8:gold,0,-.026,1.085,.196,.09,.19,0,.45,.6);
  oval(skin,0,.206,1.105,.223,.222,.111,0,.22,.76);
  for(let i=0;i<4;i++){
   const x=(i-1.5)*.117;
   oval(skin,x,.44+(i===1?.04:i===3?-.054:0),1.105,.052,.164,.061,-x*.78,.24,.77);
  }
  oval(skin,-.21,.231,1.126,.077,.156,.071,.68,.22,.8);
  if(robot)oval(cyan,0,.19,1.226,.078,.079,.026,0,-1);
  const faces=[];
  for(const p of parts.values()){
   p.offset=faces.length*2;p.count=p.faces.length;
   for(const i of p.faces)faces.push(i);
   delete p.faces;
  }
  if(vertices.length/11>65535)throw Error('Zu viele Eckpunkte');
  return {vertices:new Float32Array(vertices),indices:new Uint16Array(faces),parts:[...parts.values()]};
 }
 function mouthPose(actor,now){
  const track=actor.lips;
  if(!track?.frames.length)return {open:.38,round:0};
  const frames=track.frames,t=Math.max(0,now-track.base);
  while(track.cursor+1<frames.length&&frames[track.cursor+1].offset<=t)track.cursor++;
  const a=frames[track.cursor],b=frames[track.cursor+1]||{open:0,round:0,offset:a.offset+130};
  const f=Math.min(1,Math.max(0,(t-a.offset)/(b.offset-a.offset)));
  const ease=f*f*(3-2*f);
  return {open:a.open+(b.open-a.open)*ease,round:a.round+(b.round-a.round)*ease};
 }
 function create(canvas,onFailure){
  const gl=canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true});
  if(!gl)throw Error('Kein WebGL');
  const program=gl.createProgram();
  function compile(kind,source){
   const shader=gl.createShader(kind);
   gl.shaderSource(shader,source);gl.compileShader(shader);
   if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader));
   gl.attachShader(program,shader);gl.deleteShader(shader);
  }
  compile(gl.VERTEX_SHADER,vertex);compile(gl.FRAGMENT_SHADER,fragment);
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);gl.enable(gl.DEPTH_TEST);
  const buffer=gl.createBuffer(),index=gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,index);
  for(const [name,size,offset] of [['pos',3,0],['normal',3,3],['tint',3,6],['finish',2,9]]){
   const attr=gl.getAttribLocation(program,name);
   gl.enableVertexAttribArray(attr);gl.vertexAttribPointer(attr,size,gl.FLOAT,false,44,offset*4);
  }
  const u={};
  for(const name of ['pivot','head','shift','look','stretch'])u[name]=gl.getUniformLocation(program,name);
  let parts=[],model=-1,anim=0,last=-100,box,actor;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  function draw(now){
   const still=reduced.matches;
   const t=still?0:now/1000+model*1.7;
   const mood=!still&&actor.until>now?actor.mood:'idle';
   const age=still?0:Math.max(0,(now-actor.since)/1000);
   const accent=Math.min(1,age*6,Math.max(0,(actor.until-now)/280));
   const yes=['good','champion','lead'].includes(mood)?accent:0,no=mood==='bad'?accent:0;
   const hi=mood==='hi'||mood==='welcome'?accent:0,ask=mood==='ask'?accent:0;
   const wave=mood==='welcome'||mood==='champion';
   const speech=actor.talking&&!still;
   const {open:beat,round}=speech?mouthPose(actor,now):{open:0,round:0};
   const tilt=.06*sin(t*1.15)+hi*.115*sin(age*6)+ask*.084-no*.13;
   const turn=.083*sin(t*.71)+no*.224*sin(age*10)-ask*.07;
   const pitch=.032*sin(t*1.7)+yes*.137*sin(age*9)+no*.091+beat*.036;
   const bounce=.024*sin(t*2.7)+yes*.081*Math.abs(sin(age*6))+.032*hi;
   const blink=still?1:1-.972*Math.pow(Math.max(0,cos(t*1.78)),210);
   gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
   for(const p of parts){
    const body=p.name==='body',mouth=p.name==='mouth',pupil=p.name.startsWith('pupil'),hand=p.name==='wave';
    if(hand&&!wave)continue;
    let sx=1,sy=1;
    if(mouth){
     sx=1+.082*yes-.10*beat-.34*round;
     sy=speech?(model===0?.34+beat*1.68:.16+beat*1.26):model===0?1-.63*no:.72+.22*yes-.42*no;
    }else if(pupil||p.name.startsWith('lid'))sy=blink;
    else if(p.name==='lamp')sx=sy=1+.13*beat;
    gl.uniform3fv(u.pivot,p.pivot);
    gl.uniform3f(u.stretch,sx,sy,1);
    if(hand){
     gl.uniform3f(u.head,0,0,.12+.38*sin(age*10.4));
     gl.uniform3f(u.shift,1.088,-2.16+1.47*accent+.037*sin(age*4),.15);
    }else{
     gl.uniform3f(u.head,body?0:pitch,body?turn*.35:turn,body?tilt*.3:tilt);
     gl.uniform3f(u.shift,0,body?bounce*.5:bounce,0);
    }
    gl.uniform2f(u.look,pupil?.023*sin(t*1.11):0,pupil?.013*blink*sin(t*1.54):0);
    gl.drawElements(gl.TRIANGLES,p.count,gl.UNSIGNED_SHORT,p.offset);
   }
  }
  function frame(now){
   anim=0;
   if(document.hidden||!box?.isConnected||!box.classList.contains('use3d')||box.classList.contains('hasPicture'))return;
   if(now-last>=32||reduced.matches){draw(now);last=now}
   if(!reduced.matches)anim=requestAnimationFrame(frame);
  }
  function refresh(){if(!anim){last=-100;anim=requestAnimationFrame(frame)}}
  function show(id,el,state){
   box=el;actor=state;
   if(id!==model){
    const m=sculpt(id);
    gl.bufferData(gl.ARRAY_BUFFER,m.vertices,gl.STATIC_DRAW);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,m.indices,gl.STATIC_DRAW);
    model=id;parts=m.parts;
   }
   refresh();
  }
  function dispose(){
   cancelAnimationFrame(anim);
   canvas.removeEventListener('webglcontextlost',onFailure);
   document.removeEventListener('visibilitychange',refresh);
   reduced.removeEventListener?.('change',refresh);
   gl.deleteBuffer(buffer);gl.deleteBuffer(index);gl.deleteProgram(program);
  }
  canvas.addEventListener('webglcontextlost',onFailure);
  document.addEventListener('visibilitychange',refresh);
  reduced.addEventListener?.('change',refresh);
  return {show,refresh,dispose};
 }
 return {create};
})();

