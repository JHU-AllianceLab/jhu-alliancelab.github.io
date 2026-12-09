import loadMujoco from './vendor/mujoco/mujoco.js';
import * as THREE from './vendor/three/build/three.module.js';

const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const xyz=(a,i)=>new THREE.Vector3(...a.slice(i*3,i*3+3));
const rotation=(a,i)=>new THREE.Matrix4().set(a[i*9],a[i*9+1],a[i*9+2],0,a[i*9+3],a[i*9+4],a[i*9+5],0,a[i*9+6],a[i*9+7],a[i*9+8],0,0,0,0,1);
function solve(A,b){const n=b.length,M=A.map((r,i)=>[...r,b[i]]);for(let k=0;k<n;k++){let p=k;for(let i=k+1;i<n;i++)if(Math.abs(M[i][k])>Math.abs(M[p][k]))p=i;[M[k],M[p]]=[M[p],M[k]];if(Math.abs(M[k][k])<1e-14)return Array(n).fill(0);let d=M[k][k];for(let j=k;j<=n;j++)M[k][j]/=d;for(let i=0;i<n;i++)if(i!==k){d=M[i][k];for(let j=k;j<=n;j++)M[i][j]-=d*M[k][j];}}return M.map(r=>r[n]);}

export class BrowserPhysics{
 constructor(){this.paused=false;this.robotMode='hold';this.input={arm:'left',keys:[],mode:'position',fine:false};this.steps=0;this.engine='browser';}
 async init(progress){
  progress(.02,'Starting MuJoCo WebAssembly');
  this.mj=await loadMujoco();
  const [meta,manifest]=await Promise.all([fetch('models/robots.json').then(checkJSON),fetch('models/manifest.json').then(checkJSON)]);
  this.metadata=meta;const files=Array.isArray(manifest)?manifest:(manifest.files||manifest.assets);if(!files)throw Error('Model manifest has no file list.');
  const paths=files.map(f=>typeof f==='string'?f:(f.path||f.url));let completed=0;
  let failed=false; const install=async path=>{let bytes;for(let attempt=0;attempt<3;attempt++){try{const res=await fetch(path,{cache:'no-store'});if(!res.ok)throw Error(`HTTP ${res.status}`);bytes=new Uint8Array(await res.arrayBuffer());break;}catch(error){if(attempt===2){failed=true;throw Error(`Cannot load ${path}: ${error.message}`);}await new Promise(r=>setTimeout(r,250*(attempt+1)));}}const target='/work/'+path.replace(/^\.\//,'');this.mj.FS.mkdirTree(target.slice(0,target.lastIndexOf('/')));this.mj.FS.writeFile(target,bytes);completed++;if(!failed)progress(.05+.80*completed/paths.length,`Loading robot geometry ${completed} / ${paths.length}`);};
  const queue=paths.slice();await Promise.all(Array.from({length:6},async()=>{while(queue.length)await install(queue.shift());}));
  progress(.9,'Compiling the physical workcell');
  this.model=this.mj.MjModel.mj_loadXML('/work/models/workcell.xml');this.data=new this.mj.MjData(this.model);this.scratch=new this.mj.MjData(this.model);
  this.jp=new this.mj.DoubleBuffer(3*this.model.nv);this.jr=new this.mj.DoubleBuffer(3*this.model.nv);
  const id=(kind,name)=>this.mj.mj_name2id(this.model,this.mj.mjtObj[kind].value,name);
  this.arms=(meta.robots||meta).map(m=>{const joints=m.arm_joint_names.map(n=>id('mjOBJ_JOINT',n));return{meta:m,name:m.prefix,joints,q:joints.map(j=>this.model.jnt_qposadr[j]),v:joints.map(j=>this.model.jnt_dofadr[j]),act:m.arm_actuator_names.map(n=>id('mjOBJ_ACTUATOR',n)),gripAct:m.gripper_actuator_names.map(n=>id('mjOBJ_ACTUATOR',n)),site:id('mjOBJ_SITE',m.tcp_site),base:id('mjOBJ_BODY',m.base_body)};});
  this.human=this.arms.filter(a=>a.name.startsWith('human_'));this.robot=this.arms.filter(a=>a.name.startsWith('robot_'));this.reset();progress(1,'Ready');return this;
 }
 reset(){const key=this.mj.mj_name2id(this.model,this.mj.mjtObj.mjOBJ_KEY.value,'home');if(key>=0)this.mj.mj_resetDataKeyframe(this.model,this.data,key);else{this.mj.mj_resetData(this.model,this.data);this.arms.forEach(a=>a.q.forEach((q,i)=>{this.data.qpos[q]=a.meta.home_joint_positions[i];}));}
  this.mj.mj_forward(this.model,this.data);this.arms.forEach(a=>{a.ref=a.q.map(q=>this.data.qpos[q]);a.target=xyz(this.data.site_xpos,a.site);a.orientation=new THREE.Quaternion().setFromRotationMatrix(rotation(this.data.site_xmat,a.site));a.grip=1;a.act.forEach((id,i)=>this.data.ctrl[id]=a.ref[i]);this.writeGrip(a);});this.steps=0;this.paused=false;this.robotMode='hold';this.input.keys=[];
 }
 writeGrip(a){const op=Array.isArray(a.meta.gripper_open_ctrl)?a.meta.gripper_open_ctrl:[a.meta.gripper_open_ctrl];const cl=Array.isArray(a.meta.gripper_closed_ctrl)?a.meta.gripper_closed_ctrl:[a.meta.gripper_closed_ctrl];a.gripAct.forEach((id,i)=>{this.data.ctrl[id]=cl[i]+a.grip*(op[i]-cl[i]);});}
 setInput(input){this.input={...input,keys:[...input.keys]};}
 command(command,value){if(command==='reset')this.reset();if(command==='pause'||command==='resume'){this.paused=command==='pause';this.input.keys=[];}if(command==='robot_mode'){this.robotMode=value;this.mirrors=this.human.map((h,i)=>{const r=this.robot[i];const hbase=new THREE.Quaternion().setFromRotationMatrix(rotation(this.data.xmat,h.base));const rbase=new THREE.Quaternion().setFromRotationMatrix(rotation(this.data.xmat,r.base));return{hp:h.target.clone(),rp:r.target.clone(),hq:h.orientation.clone(),rq:r.orientation.clone(),map:rbase.multiply(hbase.invert())};});}}
 updateTargets(dt){const keys=new Set(this.input.keys),on=k=>+keys.has(k),speed=.12*(this.input.fine?.25:1),delta=new THREE.Vector3(on('KeyD')-on('KeyA'),on('KeyW')-on('KeyS'),on('KeyR')-on('KeyF'));if(delta.length()>1)delta.normalize();const ang=new THREE.Vector3(on('KeyW')-on('KeyS'),on('KeyR')-on('KeyF'),on('KeyA')-on('KeyD'));
  this.human.forEach(a=>{if(this.input.arm!=='both'&&!a.name.startsWith('human_'+this.input.arm))return;if(this.input.mode==='position'){a.target.addScaledVector(delta,speed*dt);const actual=xyz(this.data.site_xpos,a.site),err=a.target.clone().sub(actual);if(err.length()>.1)a.target.copy(actual).add(err.setLength(.1));}else if(ang.length()>0){const dq=new THREE.Quaternion().setFromAxisAngle(ang.clone().normalize(),ang.length()*speed*5*dt);a.orientation.premultiply(dq).normalize();}a.grip=clamp(a.grip+(on('KeyE')-on('KeyQ'))*2*dt,0,1);});
  if(this.robotMode==='mirror')this.human.forEach((h,i)=>{const r=this.robot[i],a=this.mirrors[i];r.target.copy(h.target).sub(a.hp).applyQuaternion(a.map).add(a.rp);r.orientation.copy(a.map).multiply(h.orientation).multiply(a.hq.clone().invert()).multiply(a.map.clone().invert()).multiply(a.rq).normalize();r.grip=h.grip;});
 }
 ik(a){const m=this.model,d=this.scratch;d.qpos.set(this.data.qpos);a.q.forEach((q,i)=>d.qpos[q]=a.ref[i]);d.qvel.fill(0);for(let iter=0;iter<6;iter++){this.mj.mj_forward(m,d);const pe=a.target.clone().sub(xyz(d.site_xpos,a.site)),cq=new THREE.Quaternion().setFromRotationMatrix(rotation(d.site_xmat,a.site)),eq=a.orientation.clone().multiply(cq.invert());if(eq.w<0)eq.set(-eq.x,-eq.y,-eq.z,-eq.w);const oe=new THREE.Vector3(eq.x,eq.y,eq.z).multiplyScalar(2);if(pe.length()<.0003&&oe.length()<.003)break;this.mj.mj_jacSite(m,d,this.jp,this.jr,a.site);const jp=this.jp.GetView(),jr=this.jr.GetView(),J=Array.from({length:6},(_,i)=>a.v.map(v=>i<3?jp[i*m.nv+v]:.18*jr[(i-3)*m.nv+v])),e=[pe.x,pe.y,pe.z,.18*oe.x,.18*oe.y,.18*oe.z],A=J.map((r,i)=>J.map((s,j)=>r.reduce((t,v,k)=>t+v*s[k],0)+(i===j?.0003:0))),z=solve(A,e);a.q.forEach((q,k)=>{const change=J.reduce((sum,r,i)=>sum+r[k]*z[i],0);d.qpos[q]+=clamp(change,-.06,.06);const joint=a.joints[k];if(m.jnt_limited[joint])d.qpos[q]=clamp(d.qpos[q],m.jnt_range[joint*2]+.005,m.jnt_range[joint*2+1]-.005);});}a.ref=a.q.map(q=>d.qpos[q]);a.act.forEach((id,i)=>this.data.ctrl[id]=a.ref[i]);}
 step(dt){if(this.paused)return;const n=Math.max(1,Math.min(12,Math.round(dt/this.model.opt.timestep)));this.updateTargets(n*this.model.opt.timestep);this.arms.forEach(a=>{this.ik(a);this.writeGrip(a);});for(let i=0;i<n;i++){this.mj.mj_step(this.model,this.data);this.steps++;}this.mj.mj_forward(this.model,this.data);if(!Number.isFinite(this.data.qpos[0])){this.paused=true;throw Error('Physics became unstable. Reset the scene.');}}
 state(){return{time:this.data.time,paused:this.paused,robot_mode:this.robotMode,physics_steps:this.steps,sites:Object.fromEntries(this.arms.map(a=>[a.name,Array.from(this.data.site_xpos.slice(a.site*3,a.site*3+3))])),targets:Object.fromEntries(this.arms.map(a=>[a.name,a.target.toArray()]))};}
}
async function checkJSON(r){if(!r.ok)throw Error(`Cannot load ${r.url}: ${r.status}`);return r.json();}
