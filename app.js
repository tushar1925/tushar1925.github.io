const projects={
 api:{kind:'Independent project · AI-assisted · 2026',title:'Hospital Records API',desc:'An original educational FastAPI implementation prepared for Tushar Majhi’s portfolio. It uses a synthetic hospital dataset to demonstrate REST API design, JWT login and SQLite appointment workflows.',features:['Token-based login with password hashing and protected endpoints.','Typed request validation and parameterized SQLite queries.','List sample patients and clinicians, book appointments, update visit status and retrieve patient history.','End-to-end automated tests cover authentication, booking, conflicting appointments, updates and history.'],tags:['Python','FastAPI','SQLite','PyJWT','Pydantic'],short:'FastAPI / Python / SQLite'},
 game:{kind:'Academic project · 2023',title:'3D Game / Environment',desc:'An interactive 3D environment created during an undergraduate team project using Unreal Engine 5 and Blueprints.',features:['Implemented basic gameplay logic and object interactions with Blueprints.','Designed the level layout, lighting, textures and materials.','Integrated scene assets for an immersive environment.','Tested and debugged gameplay elements and delivered a functional interaction prototype.'],tags:['Unreal Engine 5','Blueprints','3D environment','Lighting'],short:'Unreal Engine 5 / Blueprints'}
};
const apiVisual=document.getElementById('project-preview').innerHTML;
const gameVisual='<div class="scene" aria-hidden="true"><span class="scene-top">ENVIRONMENT / PROTOTYPE</span><div class="scene-block a"></div><div class="scene-block b"></div><div class="scene-block c"></div><span class="scene-bottom">UNREAL ENGINE 5 · 3D STUDY</span></div><span class="preview-label">Illustrative project visual</span>';
let current='api';
const preview=document.getElementById('project-preview');
function selectProject(key){if(!projects[key])return;current=key;document.querySelectorAll('.project-row').forEach(row=>{const active=row.dataset.project===key;row.classList.toggle('active',active);row.setAttribute('aria-pressed',String(active))});preview.classList.toggle('game-preview',key==='game');preview.classList.toggle('api-preview',key==='api');preview.innerHTML=key==='api'?apiVisual:gameVisual;document.getElementById('preview-tags').textContent=projects[key].short;}
document.querySelectorAll('.project-row').forEach(row=>{row.addEventListener('click',()=>selectProject(row.dataset.project));row.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')selectProject(row.dataset.project)})});
const dialog=document.getElementById('project-dialog');
document.getElementById('view-project').addEventListener('click',()=>{const p=projects[current];document.getElementById('dialog-kind').textContent=p.kind;document.getElementById('dialog-feature-heading').textContent=current==='api'?'Project features':'What I built';document.getElementById('api-demo-link').hidden=current!=='api';document.getElementById('api-source-link').hidden=current!=='api';document.getElementById('git-project-link').hidden=current==='api';document.getElementById('dialog-title').textContent=p.title;document.getElementById('dialog-desc').textContent=p.desc;document.getElementById('dialog-features').replaceChildren(...p.features.map(t=>Object.assign(document.createElement('li'),{textContent:t})));document.getElementById('dialog-tech').replaceChildren(...p.tags.map(t=>Object.assign(document.createElement('span'),{textContent:t})));dialog.showModal();});
document.getElementById('close-dialog').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
const skillsGrid=document.getElementById('skills-list');
const skillCards=[...skillsGrid.querySelectorAll('article')];
document.querySelectorAll('.skill-filters button').forEach(btn=>btn.addEventListener('click',()=>{
  document.querySelectorAll('.skill-filters button').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
  skillCards.forEach(card=>card.hidden=btn.dataset.filter!=='all'&&card.dataset.type!==btn.dataset.filter);
  skillsGrid.classList.toggle('single-card',skillCards.filter(card=>!card.hidden).length===1);
}));
const menu=document.getElementById('menu'),mobileNav=document.getElementById('mobile-nav');
menu.addEventListener('click',()=>{let open=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!open));mobileNav.hidden=open;menu.textContent=open?'Menu':'Close'});
mobileNav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{mobileNav.hidden=true;menu.setAttribute('aria-expanded','false');menu.textContent='Menu'}));
document.getElementById('copy-email').addEventListener('click',async()=>{const status=document.getElementById('copy-status');try{await navigator.clipboard.writeText('tusharmajhi12@gmail.com');status.textContent='Email copied!'}catch{status.textContent='Select the email to copy it manually.'}setTimeout(()=>status.textContent='',3000)});

// Theme is local to this browser. Dark is the original design and default.
const themeToggle=document.getElementById('theme-toggle');
const themeMeta=document.querySelector('meta[name="theme-color"]');
function applyTheme(theme){
  const light=theme==='light';
  document.documentElement.dataset.theme=light?'light':'dark';
  themeToggle.setAttribute('aria-pressed',String(light));
  themeToggle.setAttribute('aria-label',light?'Switch to dark mode':'Switch to light mode');
  themeToggle.title=themeToggle.getAttribute('aria-label');
  themeToggle.querySelector('.theme-symbol').textContent=light?'☾':'☀';
  themeToggle.querySelector('.theme-label').textContent=light?'Dark':'Light';
  themeMeta.content=light?'#f3f1ed':'#151515';
}
applyTheme(document.documentElement.dataset.theme==='light'?'light':'dark');
themeToggle.addEventListener('click',()=>{
  const next=document.documentElement.dataset.theme==='light'?'dark':'light';
  applyTheme(next);
  try{localStorage.setItem('tushar-theme',next)}catch(e){}
});
