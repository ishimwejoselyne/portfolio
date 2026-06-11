/* CURSOR */
const cur=document.getElementById('cur'),curRing=document.getElementById('curRing');
let mx=0,my=0,rx=0,ry=0;
document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;cur.style.left=mx+'px';cur.style.top=my+'px';});
(function aC(){requestAnimationFrame(aC);rx+=(mx-rx)*.14;ry+=(my-ry)*.14;curRing.style.left=rx+'px';curRing.style.top=ry+'px';})();
document.querySelectorAll('a,button,.skill-card,.proj-card,.stat-box').forEach(el=>{
  el.addEventListener('mouseenter',()=>{curRing.style.transform='translate(-50%,-50%) scale(1.8)';curRing.style.opacity='.9';});
  el.addEventListener('mouseleave',()=>{curRing.style.transform='translate(-50%,-50%) scale(1)';curRing.style.opacity='.5';});
});

/* MOBILE MENU */
document.getElementById('hamburger').addEventListener('click',()=>document.getElementById('mobileMenu').classList.add('open'));
document.getElementById('mobileClose').addEventListener('click',()=>document.getElementById('mobileMenu').classList.remove('open'));
document.querySelectorAll('.mob-link').forEach(l=>l.addEventListener('click',()=>document.getElementById('mobileMenu').classList.remove('open')));

/* SCROLL REVEAL */
const obs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in');}),{threshold:.1});
document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));

/* NAV HIGHLIGHT */
window.addEventListener('scroll',()=>{
  let cur2='';
  document.querySelectorAll('[id]').forEach(s=>{if(scrollY>=s.offsetTop-120)cur2=s.id;});
  document.querySelectorAll('.nav-links a').forEach(a=>{a.style.color=a.getAttribute('href')==='#'+cur2?'var(--gold)':'';});
},{passive:true});

/* BG THREE.JS */
(function(){
  const canvas=document.getElementById('canvas3d');
  const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true});
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));
  renderer.setSize(innerWidth,innerHeight);
  const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(55,innerWidth/innerHeight,.1,500);
  camera.position.z=28;
  /* particles */
  const N=2200,geo=new THREE.BufferGeometry();
  const pos=new Float32Array(N*3),col=new Float32Array(N*3);
  for(let i=0;i<N;i++){
    pos[i*3]=(Math.random()-.5)*140;pos[i*3+1]=(Math.random()-.5)*140;pos[i*3+2]=(Math.random()-.5)*80;
    const t=Math.random();
    if(t<.5){col[i*3]=.91;col[i*3+1]=.72;col[i*3+2]=.29;}
    else if(t<.75){col[i*3]=.24;col[i*3+1]=.84;col[i*3+2]=.55;}
    else{col[i*3]=.38;col[i*3+1]=.65;col[i*3+2]=.98;}
  }
  geo.setAttribute('position',new THREE.BufferAttribute(pos,3));
  geo.setAttribute('color',new THREE.BufferAttribute(col,3));
  const pts=new THREE.Points(geo,new THREE.PointsMaterial({size:.18,vertexColors:true,transparent:true,opacity:.4,sizeAttenuation:true}));
  scene.add(pts);
  /* wireframe shapes */
  function mkW(G,args,color,x,y,z,sc){
    const g=new G(...args),e=new THREE.EdgesGeometry(g);
    const m=new THREE.LineSegments(e,new THREE.LineBasicMaterial({color,transparent:true,opacity:.13}));
    m.position.set(x,y,z);m.scale.setScalar(sc);m._rx=(Math.random()-.5)*.003;m._ry=(Math.random()-.5)*.004;m._fo=Math.random()*Math.PI*2;
    scene.add(m);return m;
  }
  const shapes=[
    mkW(THREE.IcosahedronGeometry,[1.2,0],0x3b82f6,-12,5,-8,3.5),
    mkW(THREE.OctahedronGeometry,[1,0],0x3dd68c,14,-3,-10,4),
    mkW(THREE.TetrahedronGeometry,[1,0],0x60a5fa,-6,-9,-6,2.8),
    mkW(THREE.IcosahedronGeometry,[1,0],0x3b82f6,10,10,-14,5),
    mkW(THREE.OctahedronGeometry,[1,0],0x3dd68c,-16,-1,-12,3),
  ];
  /* signature torus ring */
  const torus=new THREE.Mesh(new THREE.TorusGeometry(7,.03,2,100),new THREE.MeshBasicMaterial({color:0x3b82f6,transparent:true,opacity:.09}));
  torus.rotation.x=Math.PI/3;scene.add(torus);
  let mmx=0,mmy=0;
  document.addEventListener('mousemove',e=>{mmx=(e.clientX/innerWidth-.5)*.5;mmy=(e.clientY/innerHeight-.5)*.5;});
  let t=0;
  (function loop(){requestAnimationFrame(loop);t+=.007;
    pts.rotation.y+=.0004;pts.rotation.x+=.0002;
    shapes.forEach(s=>{s.rotation.x+=s._rx;s.rotation.y+=s._ry;s.position.y+=Math.sin(t+s._fo)*.006;});
    torus.rotation.z+=.0015;
    camera.position.x+=(mmx-camera.position.x)*.035;camera.position.y+=(-mmy-camera.position.y)*.035;
    camera.lookAt(scene.position);renderer.render(scene,camera);
  })();
  window.addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});
})();

/* HERO GLOBE */
(function(){
  const canvas=document.getElementById('hero-canvas');
  if(!canvas)return;
  const W=canvas.clientWidth||440,H=canvas.clientHeight||460;
  const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true});
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(W,H);
  const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(45,W/H,.1,100);
  camera.position.z=5;
  /* outer wireframe sphere */
  const sGeo=new THREE.SphereGeometry(1.8,28,28);
  const sMesh=new THREE.LineSegments(new THREE.EdgesGeometry(sGeo),new THREE.LineBasicMaterial({color:0x3b82f6,transparent:true,opacity:.22}));
  scene.add(sMesh);
  /* inner glow */
  scene.add(new THREE.Mesh(new THREE.SphereGeometry(1.6,16,16),new THREE.MeshBasicMaterial({color:0x3b82f6,transparent:true,opacity:.025})));
  /* surface dots */
  const dg=new THREE.Group();
  for(let i=0;i<70;i++){
    const th=Math.random()*Math.PI*2,ph=Math.acos(2*Math.random()-1),r=1.84+Math.random()*.1;
    const d=new THREE.Mesh(new THREE.SphereGeometry(.022,4,4),new THREE.MeshBasicMaterial({color:i%3===0?0x3dd68c:0x3b82f6,transparent:true,opacity:.75}));
    d.position.set(r*Math.sin(ph)*Math.cos(th),r*Math.sin(ph)*Math.sin(th),r*Math.cos(ph));
    dg.add(d);
  }
  scene.add(dg);
  /* equatorial ring */
  const ring=new THREE.Mesh(new THREE.TorusGeometry(1.84,.007,2,120),new THREE.MeshBasicMaterial({color:0x3dd68c,transparent:true,opacity:.3}));
  ring.rotation.x=Math.PI/2;scene.add(ring);
  /* second tilted ring */
  const ring2=new THREE.Mesh(new THREE.TorusGeometry(1.84,.005,2,120),new THREE.MeshBasicMaterial({color:0x3b82f6,transparent:true,opacity:.15}));
  ring2.rotation.x=Math.PI/4;ring2.rotation.z=Math.PI/6;scene.add(ring2);
  (function loop2(){requestAnimationFrame(loop2);
    sMesh.rotation.y+=.004;sMesh.rotation.x+=.001;
    dg.rotation.y+=.006;dg.rotation.x+=.002;
    ring.rotation.z+=.003;ring2.rotation.y+=.002;
    renderer.render(scene,camera);
  })();
  window.addEventListener('resize',()=>{const nw=canvas.clientWidth||440,nh=canvas.clientHeight||460;camera.aspect=nw/nh;camera.updateProjectionMatrix();renderer.setSize(nw,nh);});
})();

/* ── PHOTO UPLOAD ── */
document.getElementById('photoInput').addEventListener('change', function(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(ev) {
    const img = document.getElementById('photoImg');
    const ph  = document.getElementById('photoPlaceholder');
    const ring = document.querySelector('.photo-ring');
    img.src = ev.target.result;
    img.style.cssText = 'display:block;position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border-radius:50%;z-index:2;';
    if(ph) ph.style.display = 'none';
    if(ring) ring.style.borderColor = 'var(--green)';
  };
  reader.readAsDataURL(file);
});

/* ── THEME SWITCHER ── */
function setTheme(theme, btn) {
  document.body.classList.remove('theme-light','theme-black');
  if (theme === 'light') document.body.classList.add('theme-light');
  if (theme === 'black') document.body.classList.add('theme-black');
  document.querySelectorAll('.theme-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  // Force background repaint on body and page wrapper
  document.querySelector('.page').style.backgroundColor = 
    theme === 'light' ? '#f0f4ff' : theme === 'black' ? '#000000' : '';
  document.body.style.backgroundColor = 
    theme === 'light' ? '#f0f4ff' : theme === 'black' ? '#000000' : '';
  try { localStorage.setItem('pf-theme', theme); } catch(e){}
}
// Restore on load
try {
  const saved = localStorage.getItem('pf-theme');
  if (saved && saved !== 'dark') {
    const btn = document.getElementById('btn-' + saved);
    setTheme(saved, btn);
  }
} catch(e){}

/* ── HERO PROFILE PHOTO ── */
document.getElementById('heroProfileInput').addEventListener('change', function(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(ev) {
    const img = document.getElementById('heroProfileImg');
    const ph  = document.getElementById('heroProfilePlaceholder');
    img.src = ev.target.result;
    img.classList.add('loaded');
    ph.style.display = 'none';
    // sync to about section photo too
    const aboutImg = document.getElementById('photoImg');
    const aboutPh  = document.getElementById('photoPlaceholder');
    if(aboutImg){ aboutImg.src = ev.target.result; aboutImg.classList.add('loaded'); aboutImg.style.display='block'; }
    if(aboutPh)  aboutPh.style.display = 'none';
  };
  reader.readAsDataURL(file);
});