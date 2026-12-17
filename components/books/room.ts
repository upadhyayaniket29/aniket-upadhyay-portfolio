import * as T from "three";
import {mergeGeometries} from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { MY_BOOKS, colors, ink, paper, type Note } from "./collection";

export type Drink = "Chai"|"Coffee"|"None";
const deskStart=5.65, deskEnd=deskStart+18;
const backAtShelf=deskEnd+1.8, finished=backAtShelf+1.45;
type Events = {
  hover:(id:number)=>void;
  pick:(id:number)=>void;
  phase:(name:string)=>void;
};

export function createRoom(canvas:HTMLCanvasElement, events:Events){
  const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true});
  const scene=new T.Scene();
  const camera=new T.OrthographicCamera(-6.6,6.6,3.7,-3.7,.1,90);
  camera.position.set(2.8,7.8,20);
  camera.lookAt(0,2.02,0);
  const room=new T.Group();
  scene.add(room);
  const materials=new Map<string,T.Material>();
  const cube=new T.BoxGeometry(), sphere=new T.SphereGeometry(1,20,14);
  const tube=new T.CylinderGeometry(1,1,1,20);
  function mat(color:string){
    if(!materials.has(color))materials.set(color,color.startsWith("!") ?
      new T.MeshBasicMaterial({color:color.slice(1)}) : new T.MeshLambertMaterial({color}));
    return materials.get(color)!;
  }
  function group(parent:T.Object3D,x=0,y=0,z=0){
    const g=new T.Group();g.position.set(x,y,z);parent.add(g);return g;
  }
  function shape(parent:T.Object3D,geo:T.BufferGeometry,color:string|T.Material,x:number,y:number,z:number,w:number,h:number,d:number){
    const obj=new T.Mesh(geo,typeof color==="string"?mat(color):color);
    obj.position.set(x,y,z);obj.scale.set(w,h,d);parent.add(obj);return obj;
  }
  const box=(p:T.Object3D,c:string,x:number,y:number,z:number,w:number,h:number,d:number)=>shape(p,cube,c,x,y,z,w,h,d);
  const ball=(p:T.Object3D,c:string,x:number,y:number,z:number,w:number,h=w,d=w)=>shape(p,sphere,c,x,y,z,w,h,d);
  const cyl=(p:T.Object3D,c:string,x:number,y:number,z:number,r:number,h:number)=>shape(p,tube,c,x,y,z,r,h,r);
  function artwork(w:number,h:number,draw:(ctx:CanvasRenderingContext2D)=>void){
    const a=document.createElement("canvas");a.width=w;a.height=h;draw(a.getContext("2d")!);
    const map=new T.CanvasTexture(a);map.colorSpace=T.SRGBColorSpace;
    return new T.MeshBasicMaterial({map});
  }
  function panel(parent:T.Object3D,m:T.Material,x:number,y:number,z:number,w:number,h:number){
    return shape(parent,new T.PlaneGeometry(),m,x,y,z,w,h,1);
  }
  function glow(x:number,y:number,z:number,size:number){
    const m=artwork(128,128,c=>{
      const g=c.createRadialGradient(64,64,0,64,64,64);
      g.addColorStop(0,"#ffad4a99");g.addColorStop(.4,"#ff821a32");g.addColorStop(1,"#ff731100");
      c.fillStyle=g;c.fillRect(0,0,128,128);
    });
    const sprite=new T.Sprite(new T.SpriteMaterial({map:m.map,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));
    sprite.scale.setScalar(size);sprite.position.set(x,y,z);scene.add(sprite);m.dispose();
  }
  function light(color:number,x:number,y:number,z:number,power:number,range:number){
    const l=new T.PointLight(color,power,range,1.7);l.position.set(x,y,z);scene.add(l);
  }
  scene.add(new T.HemisphereLight(0xffe1d2,0x9986bc,1.05));
  const key=new T.DirectionalLight(0xffe1bf,1.45);key.position.set(-4,8,5);scene.add(key);
  light(0xffa644,-1.6,4,-.7,11,6);
  light(0xffb762,2.9,2.04,1.85,6,4.5);
  light(0x739dff,-5,2.4,-1,8,5);
  const wood="#683721",edge="#ac6334",dark="#331e1a",brass="#d99745";
  // Plank flooring, wainscot and beamed walls.
  for(let i=0;i<22;i++){
    const z=-3+i*.4;
    for(let j=-2;j<=2;j++)box(room,["#77422e","#77452e","#653723","#885035"][(i+j+4)%4],j*4+(i%3)*1.1,-.095,z,3.985,.18,.39);
  }
  box(room,"#2c2836",0,3,-3.2,17,7,.25);
  for(let i=-21;i<=21;i++)box(room,"#472926",i*.4,.69,-3,.385,1.4,.18);
  for(const y of [.12,1.42,5.28])box(room,wood,0,y,-2.94,17,.15,.28);
  for(const x of [-6.65,-3.99,1.65,5.9])box(room,dark,x,3,-3,.2,6,.32);
  for(const x of [-7.15,8.2])box(room,"#342127",x,2.9,.5,.24,6,7.5);
  const night=artwork(400,640,c=>{
    const g=c.createLinearGradient(0,0,0,640);g.addColorStop(0,"#101533");g.addColorStop(.68,"#5863a4");g.addColorStop(1,"#f29584");
    c.fillStyle=g;c.fillRect(0,0,400,640);
    c.fillStyle="#fff3c7";for(let i=1;i<94;i++)c.fillRect(i*83%400,i*i*23%400,2,2);
    c.shadowColor="#fff";c.shadowBlur=28;c.beginPath();c.arc(284,147,46,0,7);c.fill();c.shadowBlur=0;
    for(let i=0;i<19;i++){
      const y=360+(i*113)%185;c.fillStyle="#191730";c.fillRect(i*24,y,25,300);
      for(let j=0;j<12;j++){c.fillStyle=j%3?"#ffbe71":"#686091";c.fillRect(i*24+6,y+j*20+9,5,8)}
    }
  });
  panel(room,night,-5.39,3.02,-2.97,2.29,3.49);
  for(const x of [-6.57,-5.4,-4.22])box(room,dark,x,3.03,-2.85,.09,3.6,.17);
  for(const y of [1.28,2.88,4.79])box(room,wood,-5.4,y,-2.78,2.53,.1,y===1.28?.56:.18);
  function plant(x:number,y:number,z:number,size:number){
    const p=group(room,x,y,z);p.scale.setScalar(size);
    cyl(p,"#bd572e",0,.25,0,.3,.5);cyl(p,"#de7942",0,.46,0,.34,.12);
    for(let i=0;i<12;i++){
      const a=i*2.4;
      const branch=group(p);branch.rotation.y=a;
      ball(branch,i%2?"#4d8c54":"#29614a",.23,.7+(i%4)*.12,0,.13,.39,.074).rotation.z=-.4-i%3*.34;
    }
  }
  plant(-5.6,0,-1.7,1.4);plant(5.6,0,-1,1.5);
  const shelfX=-1.18;
  box(room,"#261511",shelfX,1.76,-2.74,5.33,3.55,.13);
  for(const x of [-3.84,1.48])box(room,wood,x,1.82,-2.31,.15,3.64,.9);
  for(const y of [.12,.82,2.19,3.56]){
    box(room,wood,shelfX,y,-2.3,5.46,.15,1.02);
    box(room,edge,shelfX,y+.045,-1.784,5.48,.05,.045);
  }
  for(let i=0;i<4;i++){
    const x=-3.13+i*1.30;
    box(room,"#754225",x,.47,-1.93,1.25,.51,.13);
    box(room,brass,x,.5,-1.83,.29,.07,.08);
  }
  plant(-3.35,3.65,-2.22,.79);
  plant(1.03,3.65,-2.2,.61);
  const sign=artwork(750,130,c=>{
    c.fillStyle="#261916";c.fillRect(0,0,750,130);
    c.strokeStyle="#c98b51";c.lineWidth=4;c.strokeRect(8,8,734,114);
    c.fillStyle="#ffcc87";c.font="bold 57px Georgia";c.textAlign="center";c.fillText("✦   THE  READING  ROOM   ✦",375,85);
  });
  panel(room,sign,shelfX,4,-2.1,3.24,.57);
  const targets:T.Mesh[]=[];
  const books=MY_BOOKS.map((book,i)=>{
    const g=group(scene,-3.26+i%5*1.04,i<5?2.85:1.48,-2.14);
    box(g,colors[i],0,0,0,.83,1.15,.32);
    box(g,"#f3d69c",.025,0,0,.75,1.14,.27);
    const cover=artwork(300,420,c=>{
      c.fillStyle=colors[i];c.fillRect(0,0,300,420);
      c.fillStyle="#0003";c.fillRect(0,0,16,420);
      c.strokeStyle="#ffdfa5";c.lineWidth=3;c.strokeRect(24,15,260,390);
      c.fillStyle="#fff2cd";c.textAlign="center";
      c.font="bold 22px monospace";c.fillText(book.status==="WISHLIST"?"✧ WISH LIST ✧":"Nº "+String(i+1).padStart(2,"0"),154,55);
      c.font="bold 35px Georgia";const lines=[""];
      for(const word of book.title.split(" ")){
        if(c.measureText(lines[lines.length-1]+word).width>240)lines.push("");
        lines[lines.length-1]+=word+" ";
      }
      lines.forEach((line,k)=>c.fillText(line.trim(),154,120+40*k,235));
      c.font="54px Georgia";c.fillText("✦",154,309);
      c.font="22px Georgia";c.fillText(book.author,154,373,230);
    });
    const face=panel(g,cover,0,0,.165,.83,1.15);face.userData.id=i;targets.push(face);
    return g;
  });
  // Physical guest board and a looping strand of light bulbs.
  box(room,edge,3.72,2.96,-2.78,3.53,2.5,.22);
  const board=box(room,"#945733",3.72,2.96,-2.65,3.29,2.24,.06);
  board.userData.id=-2;targets.push(board);
  panel(room,artwork(440,82,c=>{
    c.fillStyle="#261a1b";c.fillRect(0,0,440,82);
    c.fillStyle="#fff4d4";c.textAlign="center";c.font="bold 56px Georgia";c.fillText("Guest wall",220,61);
  }),3.72,4.14,-2.57,2.35,.44);
  const pins=Array.from({length:8},(_,i)=>{
    const g=group(room,2.58+i%4*.75,i<4?3.41:2.52,-2.54);
    g.rotation.z=Math.sin(i*7)*.24;
    const sheet=box(g,paper[i%4],0,0,0,.62,.64,.025);
    ball(g,"#9c3926",0,.263,.04,.042);
    for(let k=0;k<4;k++)box(g,"#79544a",k===3?-.09:0,.13-k*.103,.02,k===3?.24:.42,.017,.01);
    const label=panel(g,mat("#fff"),0,-.016,.035,.6,.51);
    label.visible=false;
    label.userData.id=-3-i;
    targets.push(label);
    return {sheet,label};
  });
  for(let i=0;i<35;i++){
    const x=-6.75+i*.39, y=5.31-.52*Math.abs(Math.sin(i*Math.PI/17));
    box(room,"#2d201b",x,y,-2.46,.41,.025,.03).rotation.z=-.23*Math.cos((i+.5)*Math.PI/17)*(i<17?1:-1);
    if(i%2===0){ball(room,"!#ffe8a2",x,y-.09,-2.46,.055,.082,.055);glow(x,y-.1,-2.37,.55)}
  }
  const rug=artwork(840,430,c=>{
    c.fillStyle="#792e22";c.fillRect(0,0,840,430);
    for(const d of [12,23,48,54]){c.strokeStyle="#e0a363";c.lineWidth=4;c.strokeRect(d,d,840-2*d,430-2*d)}
    for(let i=0;i<9;i++)for(let j=0;j<4;j++){
      c.save();c.translate(96+i*81,94+j*81);c.rotate(Math.PI/4);c.strokeStyle="#d48650";c.strokeRect(-21,-21,42,42);c.fillStyle="#382326";c.fillRect(-12,-12,24,24);c.restore();
    }
  });
  panel(room,rug,0,.009,1.48,8.4,4.25).rotation.x=-Math.PI/2;
  function shadow(p:T.Object3D,x:number,z:number,w:number,d:number){
    const m=new T.MeshBasicMaterial({color:0x120907,transparent:true,opacity:.36,depthWrite:false});
    shape(p,sphere,m,x,.028,z,w,.008,d);
  }
  shadow(room,1.37,2.04,2.22,.88);shadow(room,-1.1,-1.96,3,.52);
  for(const x of [-.29,3.07])for(const z of [1.49,2.47])box(room,dark,x,.53,z,.17,1.04,.17);
  box(room,wood,1.4,.91,2.45,3.66,.32,.13);
  box(room,edge,1.4,1.15,2,3.96,.17,1.45);
  box(room,"#563124",1.4,1.07,2.72,3.96,.08,.04);
  for(let i=0;i<4;i++){
    const b=group(room,-.04,1.31+i*.145,2.03);b.rotation.y=i*.24;
    box(b,colors[i],0,0,0,.73,.14,.85);box(b,"#e8c488",0,0,.008,.70,.085,.86);
  }
  const mug=group(scene);
  const green="#1f9d71";
  cyl(mug,green,0,0,0,.165,.325);
  const liquid=cyl(mug,dark,0,.163,0,.149,.009);
  shape(mug,new T.TorusGeometry(.095,.031,8,22),green,.181,0,0,1,1,1);
  shape(mug,new T.TorusGeometry(.159,.013,8,32),"#99e3ac",0,.164,0,1,1,1).rotation.x=Math.PI/2;
  const mugHome=new T.Vector3(2.04,1.405,1.63);
  const grip=new T.Vector3(),down=new T.Vector3(0,-1,0);
  let drink:Drink="None", leaving=false;
  cyl(room,brass,2.94,1.28,1.7,.27,.1);cyl(room,brass,2.94,1.77,1.7,.04,1);
  shape(room,new T.CylinderGeometry(.22,.46,.48,24),"!#ffad45",2.94,2.24,1.7,1,1,1);
  ball(room,"!#fff0af",2.94,2,1.7,.15);glow(2.94,2.03,2.04,1.9);
  box(room,"#49302b",1.34,.75,.78,.92,.15,.82);
  box(room,"#80412d",1.34,1.07,.43,.91,.99,.15);
  for(const x of [.99,1.69])for(const z of [.52,1.03])box(room,dark,x,.35,z,.1,.7,.1);
  const movable = new Set(pins.flatMap(pin=>[pin.sheet,pin.label]));
  // Batch fixed scenery by material, keeping the selectable meshes separate.
  room.updateMatrixWorld(true);
  const batches=new Map<T.Material,T.BufferGeometry[]>();
  room.traverse(o=>{
    if(!(o instanceof T.Mesh)||targets.includes(o)||movable.has(o))return;
    if(!batches.has(o.material))batches.set(o.material,[]);
    batches.get(o.material)!.push(o.geometry.clone().applyMatrix4(o.matrixWorld));
  });
  for(const [material,geos] of Array.from(batches)){
    const geometry=mergeGeometries(geos);
    scene.add(new T.Mesh(geometry,material));geos.forEach(g=>g.dispose());
  }
  const fixed:T.Mesh[]=[];
  room.traverse(o=>{if(o instanceof T.Mesh&&!movable.has(o)&&o!==board)fixed.push(o)});
  fixed.forEach(o=>{o.removeFromParent();if(![cube,sphere,tube].some(g=>g===o.geometry))o.geometry.dispose()});
  const actor=group(scene),body=group(actor),head=group(body,0,1.73,0);
  const tag=artwork(384,122,c=>{
    c.fillStyle="#170f0bf5";c.strokeStyle="#ffad55";c.lineWidth=5;
    c.beginPath();c.roundRect(4,4,376,93,40);c.fill();c.stroke();
    c.fillStyle="#ffc269";c.beginPath();c.moveTo(176,97);c.lineTo(209,97);c.lineTo(192,120);c.fill();
    c.font="bold 63px monospace";c.textAlign="center";c.fillText("✦ ANIKET",192,72);
  });
  const badge=new T.Sprite(new T.SpriteMaterial({map:tag.map,transparent:true,depthTest:false,depthWrite:false}));
  badge.scale.set(1.04,.33,1);badge.position.y=2.71;badge.renderOrder=10;actor.add(badge);tag.dispose();
  const hair="#191521",coat="#282537",skin="#f1a770";
  shadow(actor,0,0,.56,.35);
  ball(body,coat,0,1,0,.39,.51,.29);
  ball(body,"#393349",0,1.25,-.12,.44,.29,.32);
  for(const side of [-1,1])box(body,"#f9ad55",side*.09,1.14,.285,.022,.28,.025);
  ball(head,skin,0,0,0,.476,.498,.43);
  ball(head,hair,0,.17,-.085,.55,.51,.49);
  const eyes:T.Mesh[]=[];
  for(const side of [-1,1]){
    ball(head,skin,side*.46,-.056,0,.087,.116,.082);
    eyes.push(ball(head,"#251822",side*.173,-.064,.405,.044,.069,.029));
    ball(head,"!#fff1db",side*.173-.01,-.041,.431,.011);
    ball(head,hair,side*.434,.104,.126,.103,.28,.21);
    ball(head,"#e78055",side*.286,-.147,.333,.065,.026,.028);
  }
  for(let i=-4;i<=4;i++){
    const tuft=ball(head,hair,i*.105,.317+Math.cos(i*2)*.05,.388-i*i*.013,.125,.221+Math.sin(i)*.053,.107);
    tuft.rotation.z=-.36+i*.11;
  }
  ball(head,hair,-.19,.586,0,.13,.262,.16).rotation.z=.89;
  ball(head,hair,.12,.56,0,.14,.258,.15).rotation.z=-.93;
  ball(head,"#8b4634",0,-.222,.383,.062,.014,.022);
  const limbs=[-1,1].map(side=>{
    const arm=group(body,side*.358,1.22,0);
    ball(arm,coat,0,-.245,0,.136,.337,.151);
    ball(arm,skin,0,-.537,0,.109,.13,.116);
    const leg=group(body,side*.176,.683,0);
    cyl(leg,"#252332",0,-.266,0,.143,.52);
    box(leg,"#e6d7c3",0,-.556,.057,.29,.186,.428);
    box(leg,"#483d48",0,-.46,.049,.29,.102,.367);
    return {arm,leg,side};
  });
  const opened=group(scene,1.33,1.32,1.63);
  const covers=[-1,1].map(side=>{
    const page=group(opened,side*.293,0,0);page.rotation.z=side*.18;
    const binding=box(page,colors[0],0,0,0,.6,.058,.746);
    box(page,"#fff1ce",0,.054,0,.574,.054,.713);
    for(let i=0;i<8;i++)box(page,"#976841",0,.083,.253-i*.069,.41,.006,.014);
    return binding;
  });
  const leaf=group(opened,0,.091,0);
  box(leaf,"#f5e4bb",.28,0,0,.56,.009,.695);
  const ray=new T.Raycaster(),pointer=new T.Vector2();
  let dirty=true,lastDraw=0;
  let pinned="";
  let origin=[-7,0], hover=-1, selected=-1, start=performance.now(),last=0,phase="",frame=0;
  const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
  function pick(event:PointerEvent|MouseEvent){
    const r=canvas.getBoundingClientRect();
    pointer.set((event.clientX-r.left)/r.width*2-1,1-(event.clientY-r.top)/r.height*2);
    ray.setFromCamera(pointer,camera);
    return ray.intersectObjects(targets,false).find(hit=>hit.object.visible&&hit.object.parent?.visible)?.object.userData.id ?? -1;
  }
  function setHover(id:number){
    if(id===hover)return;
    dirty=true;hover=id;canvas.style.cursor=id===-1?"default":"pointer";events.hover(id);
  }
  const move=(e:PointerEvent)=>{if(e.pointerType!=="touch")setHover(pick(e))};
  const leave=()=>setHover(-1);
  const click=(e:MouseEvent)=>events.pick(pick(e));
  canvas.addEventListener("pointermove",move);canvas.addEventListener("pointerleave",leave);canvas.addEventListener("click",click);
  function resize(){
    dirty=true;
    const w=canvas.clientWidth,h=canvas.clientHeight;
    renderer.setPixelRatio(Math.min(1.35,window.devicePixelRatio,1300/w));
    renderer.setSize(w,h,false);
    const half=Math.max(3.46,6.48*h/w);
    camera.top=half;camera.bottom=-half;camera.right=half*w/h;camera.left=-camera.right;camera.updateProjectionMatrix();
  }
  const observer=new ResizeObserver(resize);observer.observe(canvas);resize();
  const clamp=(v:number)=>Math.max(0,Math.min(1,v));
  const mix=T.MathUtils.lerp;
  function animate(now:number){
    frame=requestAnimationFrame(animate);
    if(document.hidden)return;
    if(now-last<1000/(reduced?12:32))return;
    last=now;
    const t=(now-start)/1000;
    const active=selected>=0&&!leaving;
    const waiting=active&&t>=finished+1.2;
    if(!dirty && ((!active&&!leaving&&t>2.2)||waiting||phase==="See you soon") && now-lastDraw<240)return;
    dirty=false;lastDraw=now;
    const bx=-3.26+selected%5*1.04,by=selected<5?2.85:1.48;
    const path=leaving?[[0,...origin],[2.8,-7.7,.35]]:active?[
      [0,...origin],[2.7,bx,-1.1],[3.85,bx,-1.1],[deskStart,1.33,.88],[deskEnd,1.33,.88],
      [backAtShelf,bx,-1.1],[finished,bx,-1.1],[finished+.85,bx,-.12]
    ]:[[0,-7,0],[2,-3.18,1.35]];
    let j=0;while(j<path.length-2&&t>path[j+1][0])j++;
    const [a,x,z]=path[j], [b,xx,zz]=path[j+1];
    const f=clamp((t-a)/(b-a)), travel=f<1&&(x!==xx||z!==zz);
    const sitting=active?Math.min(clamp((t-deskStart)*2.7),clamp((deskEnd-t)*2.7)):0;
    const reading=sitting>0;
    const reaching=active&&((t>=2.7&&t<3.85)||(t>=backAtShelf&&t<finished));
    // Two sips, with a small lift before the cup tips toward his lips.
    const beat=(t-deskStart)%8;
    const ease=(v:number)=>T.MathUtils.smoothstep(v,0,1);
    const sip=reading&&drink!=="None"?ease((beat-2.5)/1.22)*ease((6-beat)/1.22):0;
    const tilt=ease((sip-.62)/.38);
    mug.visible=drink!=="None"||(!active&&!leaving);
    mug.position.copy(mugHome);
    mug.position.x-=sip*.66;
    mug.position.z-=sip*.125;
    mug.rotation.y=(1-sip)*1.15;
    mug.position.y+=.26*Math.sin(Math.PI*sip)+.235*sip;
    mug.rotation.x=-tilt*.67;
    mug.rotation.z=.12*sip;
    grip.set(.25,0,0).applyQuaternion(mug.quaternion).add(mug.position);
    const stride=travel?Math.sin(t*12):0;
    actor.visible=!leaving||t<2.8;
    actor.position.set(mix(x,xx,f),0,mix(z,zz,f));
    const yaw=travel?Math.atan2(xx-x,zz-z):reaching?Math.PI:active?0:.51;
    actor.rotation.y+=Math.atan2(Math.sin(yaw-actor.rotation.y),Math.cos(yaw-actor.rotation.y))*.38;
    body.position.y=Math.abs(stride)*.058+sitting*.115+(reduced?0:Math.sin(now*.002)*.015);
    head.rotation.x=reading ? .33+Math.sin(now*.004)*.04-.48*sip:reaching&&by>2?-.34:.035;
    head.rotation.y=reduced?0:Math.sin(now*.0016)*.15*(1-sip);
    eyes.forEach(eye=>eye.scale.y=t%3.4<.115?.009:.069);
    const carrying=active&&t>=3.25&&t<backAtShelf+.65&&!reading;
    for(const {arm,leg,side} of limbs){
      leg.rotation.x=side*stride*.56-sitting*1.48;
      arm.scale.y=1;
      arm.rotation.set(0,0,0);
      arm.rotation.x=reaching?-(by>2?2.59:1.96):carrying?-1.42:reading?-1.74:side*stride*.54;
      if(side===1 && reading && drink!=="None"){
        const reach=ease((beat-1.84)/.66)*ease((6.66-beat)/.66);
        const target=body.worldToLocal(grip).sub(arm.position);
        arm.scale.y=mix(1,target.length()/.537,reach);
        arm.quaternion.slerp(new T.Quaternion().setFromUnitVectors(down,target.normalize()),reach);
      }
    }
    opened.visible=reading;
    leaf.rotation.z=Math.PI*clamp(((t-deskStart)%8-6.7)*1.5);
    books.forEach((g,i)=>{
      if(!active||i!==selected){
        g.visible=true;g.position.set(-3.26+i%5*1.04,i<5?2.85:1.48,-2.14+(i===hover?.19:0));
        g.scale.setScalar(1);g.rotation.set(0,0,0);return;
      }
      const u=Math.min(clamp((t-2.83)/.76),clamp((finished-.14-t)/.76));
      g.visible=!reading;
      const hand=new T.Vector3(0,1.14,.509).applyQuaternion(actor.quaternion).add(actor.position);
      g.position.set(mix(bx,hand.x,u),mix(by,hand.y,u),mix(-2.14,hand.z,u));
      g.scale.setScalar(1-u*.41);
      g.rotation.y=actor.rotation.y*u;
    });
    const next=leaving?(t<2.8?"Leaving the room":"See you soon"):
      !active?"Choose a book":t<2.7?"Walking to the shelf":t<3.85?"Taking the book":
      t<deskStart?"Heading to the desk":t<deskEnd?(sip>.25?"Sipping "+drink.toLowerCase():"Reading"):
      t<finished+.85?"Returning the book":"Read more?";
    if(next!==phase){phase=next;events.phase(phase)}
    renderer.render(scene,camera);
  }
  frame=requestAnimationFrame(animate);
  return {
    leave(){
      if(phase!=="Read more?")return;
      origin=[actor.position.x,actor.position.z];leaving=true;start=performance.now();dirty=true;
    },
    read(i:number,choice:Drink){
      if(selected!==-1&&phase!=="Read more?"&&phase!=="See you soon")return;
      drink=choice;leaving=false;
      liquid.material=mat(choice==="Chai"?"#c87a36":"#371e17");
      dirty=true;origin=[actor.position.x,actor.position.z];selected=i;start=performance.now();
      covers.forEach(o=>o.material=mat(colors[i]));
    },
    notes(notes:Note[]){
      dirty=true;
      const key=JSON.stringify(notes.slice(0,8));
      if(key===pinned)return;
      pinned=key;
      pins.forEach(({sheet,label},i)=>{
        const note=notes[i];
        const color=paper[note?.paper??i%4];
        sheet.material=mat(color);
        if(label.material instanceof T.MeshBasicMaterial && label.material.map){
          label.material.map.dispose();label.material.dispose();
        }
        label.visible=!!note;
        if(!note)return;
        label.material=artwork(230,200,c=>{
          c.fillStyle=color;c.fillRect(0,0,230,200);
          c.fillStyle=ink[note.ink];c.font="italic 28px Georgia";
          const lines=Array.from({length:4},(_,row)=>Array.from(note.text).slice(row*14,row*14+14).join(""));
          lines.slice(0,4).forEach((line,k)=>c.fillText(line,9,35+k*31,210));
          c.font="bold 20px Georgia";c.fillText("— "+note.name,12,184,204);
        });
      });
    },
    dispose(){
      cancelAnimationFrame(frame);observer.disconnect();
      canvas.removeEventListener("pointermove",move);canvas.removeEventListener("pointerleave",leave);canvas.removeEventListener("click",click);
      scene.traverse(o=>{
        if(o instanceof T.Mesh || o instanceof T.Sprite){
          o.geometry.dispose();o.material.map?.dispose();o.material.dispose();
        }
      });
      materials.forEach(m=>m.dispose());renderer.dispose();
    }
  };
}
