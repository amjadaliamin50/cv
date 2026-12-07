/* Local language switching, animation and PDF printing. No translation API. */
(() => {
  'use strict';
  const translations=window.CV_TRANSLATIONS;
  const select=document.querySelector('#language-select');
  const rtl=new Set(['ur','fa','ps','ar']);
  const supported=code=>Object.prototype.hasOwnProperty.call(translations,code);
  function chooseInitial(){
    const param=new URLSearchParams(location.search).get('lang');
    if(param&&supported(param))return param;
    try{const saved=localStorage.getItem('portfolio-language');if(saved&&supported(saved))return saved;}catch{}
    for(const locale of navigator.languages||[navigator.language||'en']){const lang=locale.toLowerCase().split('-')[0];if(supported(lang))return lang;}
    return 'en';
  }
  function resizeNav(){const nav=document.querySelector('.cv-navbar');document.documentElement.style.setProperty('--nav-h',`${nav.offsetHeight}px`);}
  function setLanguage(code,save=false){
    if(!supported(code))code='en';
    const dict=translations[code];
    document.documentElement.lang=code;document.documentElement.dir=rtl.has(code)?'rtl':'ltr';
    document.querySelectorAll('[data-i18n]').forEach(el=>{el.textContent=dict[el.dataset.i18n]??translations.en[el.dataset.i18n];});
    for(const attr of ['aria-label','alt','title'])document.querySelectorAll(`[data-i18n-${attr}]`).forEach(el=>{const key=el.getAttribute(`data-i18n-${attr}`);el.setAttribute(attr,dict[key]??translations.en[key]);});
    document.title=`Amjad Ali Amin – ${dict.title} | ${dict.pageTitle}`;
    document.querySelector('meta[name="description"]').content=dict.summary;
    select.value=code;
    if(save){try{localStorage.setItem('portfolio-language',code);}catch{};try{const url=new URL(location.href);url.searchParams.set('lang',code);history.replaceState(null,'',url);}catch{}}
    resizeNav();
  }
  select.addEventListener('change',()=>setLanguage(select.value,true));
  setLanguage(chooseInitial());
  if('ResizeObserver'in window)new ResizeObserver(resizeNav).observe(document.querySelector('.cv-navbar'));
  addEventListener('resize',resizeNav,{passive:true});
  document.querySelector('#download-pdf').addEventListener('click',()=>window.print());
  const navLinks=[...document.querySelectorAll('.nav-menu a')];
  navLinks.forEach(a=>a.addEventListener('click',()=>{navLinks.forEach(link=>{link.classList.toggle('active',link===a);if(link===a)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');});}));
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const card=document.querySelector('.cv-card');
  const desktop=matchMedia('(min-width: 992px) and (pointer: fine)');
  card.addEventListener('pointermove',e=>{if(!desktop.matches||motion.matches)return;const r=card.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5;const y=(e.clientY-r.top)/r.height-.5;card.style.setProperty('--rx',`${-y*5}deg`);card.style.setProperty('--ry',`${x*5}deg`);});
  const reset=()=>{card.style.setProperty('--rx','0deg');card.style.setProperty('--ry','0deg');};
  card.addEventListener('pointerleave',reset);desktop.addEventListener?.('change',reset);motion.addEventListener?.('change',reset);
  if(!motion.matches&&'IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.06});document.querySelectorAll('.cv-main .cv-section').forEach(el=>{if(el.getBoundingClientRect().top>innerHeight){el.classList.add('reveal');observer.observe(el);}});}
  // Three.js background from the original specification; independent of CV functions.
  function background(){
    if(motion.matches)return;
    const canvas=document.querySelector('#three-canvas');
    if(!window.THREE){fallback(canvas);return;}
    let renderer;
    try{renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true});}catch{fallback(canvas);return;}
    const scene=new THREE.Scene();const camera=new THREE.PerspectiveCamera(55,innerWidth/innerHeight,.1,200);camera.position.z=30;
    const group=new THREE.Group();scene.add(group);
    const geometry=new THREE.IcosahedronGeometry(3.4,1);const material=new THREE.MeshBasicMaterial({color:0x4a85e8,wireframe:true,transparent:true,opacity:.28});
    for(let i=0;i<14;i++){const mesh=new THREE.Mesh(geometry,material);mesh.position.set((i%4-1.5)*10, (Math.floor(i/4)-1.5)*8, -5-(i%3)*5);mesh.rotation.set(i*.4,i*.7,0);mesh.scale.setScalar(.6+(i%4)*.16);group.add(mesh);}
    const points=[];for(let i=0;i<160;i++)points.push((Math.random()-.5)*75,(Math.random()-.5)*45,(Math.random()-.5)*30);
    const dots=new THREE.BufferGeometry();dots.setAttribute('position',new THREE.Float32BufferAttribute(points,3));scene.add(new THREE.Points(dots,new THREE.PointsMaterial({color:0x8cb9ff,size:.1,transparent:true,opacity:.6})));
    function resize(){renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5));renderer.setSize(innerWidth,innerHeight,false);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();}resize();addEventListener('resize',resize,{passive:true});
    function frame(t){requestAnimationFrame(frame);if(document.hidden||motion.matches)return;group.rotation.y=t*.00004;group.rotation.x=Math.sin(t*.00013)*.1;renderer.render(scene,camera);}requestAnimationFrame(frame);
  }
  // Canvas fallback for offline use or blocked WebGL/CDN.
  function fallback(canvas){let ctx;try{ctx=canvas.getContext('2d');}catch{return;}if(!ctx)return;let w,h;const nodes=Array.from({length:42},()=>({x:Math.random(),y:Math.random(),vx:(Math.random()-.5)*.00008,vy:(Math.random()-.5)*.00008}));function size(){w=canvas.width=innerWidth;h=canvas.height=innerHeight;}size();addEventListener('resize',size,{passive:true});function draw(){requestAnimationFrame(draw);if(document.hidden||motion.matches)return;ctx.clearRect(0,0,w,h);ctx.fillStyle='#679aff';ctx.strokeStyle='#679aff25';for(let i=0;i<nodes.length;i++){const a=nodes[i];a.x=(a.x+a.vx+1)%1;a.y=(a.y+a.vy+1)%1;ctx.beginPath();ctx.arc(a.x*w,a.y*h,1.5,0,Math.PI*2);ctx.fill();for(let j=i+1;j<nodes.length;j++){const b=nodes[j];if(Math.hypot((a.x-b.x)*w,(a.y-b.y)*h)<160){ctx.beginPath();ctx.moveTo(a.x*w,a.y*h);ctx.lineTo(b.x*w,b.y*h);ctx.stroke();}}}}requestAnimationFrame(draw);}
  background();
})();
