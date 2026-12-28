const icons={
home:'<path d="m3 10 9-7 9 7v10h-6v-6H9v6H3z"/>',
book:'<path d="M12 6c-3-2-6-2-9-1v13c4-1 6 0 9 2 3-2 5-3 9-2V5c-3-1-6-1-9 1zM12 6v14"/>',
calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v5m10-5v5M3 11h18"/>',
clip:'<rect x="5" y="5" width="14" height="16" rx="2"/><path d="M9 5V3h6v2M9 11h6m-6 4h6"/>',
trophy:'<path d="M8 3h8v6c0 4-2 6-4 6s-4-2-4-6zM8 5H4v3c0 3 2 4 5 4m7-7h4v3c0 3-2 4-5 4m-3 3v5m-5 1h10"/>',
chart:'<path d="M3 20h18M6 17v-5m6 5V7m6 10V3"/>',
bell:'<path d="M5 17h14l-2-3V9a5 5 0 0 0-10 0v5zM10 20h4"/>',
wallet:'<rect x="3" y="5" width="18" height="15" rx="3"/><path d="M21 10h-6a3 3 0 0 0 0 6h6m-5-3h1"/>',
people:'<circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2m1-15a3 3 0 0 1 0 6m2 3a5 5 0 0 1 3 5v1"/>',
math:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h2m-1-1v2m5-1h2m-8 5h2m4 0h2"/>',
flask:'<path d="M9 3h6m-5 0v7l-6 8c-1 2 0 3 2 3h12c2 0 3-1 2-3l-6-8V3M7 15h10"/>',
arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',
play:'<path d="m8 4 12 8-12 8z"/>',
check:'<path d="m4 12 5 5L20 6"/>',
file:'<path d="M6 3h8l5 5v13H6zM14 3v6h5M9 13h7m-7 4h5"/>',
message:'<path d="M4 4h16v12H9l-5 4z"/>',
settings:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M19 5l-2 2M7 17l-2 2"/>'
};
function icon(n){return '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">'+(icons[n]||icons.file)+'</svg>'}
const art=`<svg class="hero-art" viewBox="0 0 340 220" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
<defs><linearGradient id="paper" x2="0" y2="1"><stop stop-color="#fff5db"/><stop offset="1" stop-color="#e9c989"/></linearGradient></defs>
<circle cx="192" cy="106" r="89" fill="#ffffff0b" stroke="#8ba7ce" stroke-opacity=".35"/><circle cx="192" cy="106" r="67" fill="none" stroke="#9ab3d3" stroke-opacity=".22" stroke-dasharray="4 6"/>
<path d="m57 170 123-30 105 22-122 32z" fill="#101f3c" opacity=".35"/>
<g stroke-linejoin="round"><path d="m76 151 100-22 93 18-101 25z" fill="#f2b75e"/><path d="M76 151v12l92 21v-12z" fill="#bd7540"/><path d="m168 172 101-25v12l-101 25z" fill="url(#paper)"/>
<path d="m87 136 90-25 89 17-97 26z" fill="#66b7ac"/><path d="M87 136v11l82 20v-13z" fill="#2d827c"/><path d="m169 154 97-26v12l-97 27z" fill="url(#paper)"/>
<path d="M100 98q39-14 78 5 36-23 76-19l-2 42q-39-1-76 20-37-17-76-12z" fill="#d49d56" stroke="#aa763f" stroke-width="2"/>
<path d="M101 93q40-12 77 8 34-23 76-22l-3 41q-39 0-75 21-37-18-76-12z" fill="url(#paper)"/>
<path d="M178 101l-2 40M111 102q31-7 56 7m-56 1q30-5 55 8m23-10q25-15 52-17m-52 25q26-14 50-17" stroke="#c6a775" stroke-width="2" fill="none"/>
<g transform="rotate(26 266 78)"><path d="M260 36h10v58l-5 12-5-12z" fill="#f6bc55"/><path d="M260 36q5-6 10 0v8h-10z" fill="#e88e7f"/><path d="m260 94 5 12 5-12z" fill="#f6d8a1"/><path d="m263 102 2 4 2-4z" fill="#273b60"/></g></g>
<g fill="#f5c977"><path d="m76 64 3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/><path d="m226 31 2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/><circle cx="295" cy="112" r="3"/><circle cx="115" cy="45" r="2"/></g></svg>`;
const studentNav=[['Overview','home'],['My Courses','book'],['Assignments','clip'],['Lesson Practice','play'],['Leaderboard','trophy'],['Progress','chart'],['Notices','bell']];
const roleNav={
Teacher:[['Overview','home'],['My Classes','book'],['Submissions','clip'],['Assessments','chart'],['Notices','bell']],
Guardian:[['Overview','home'],['Academic Progress','chart'],['Assignments','clip'],['Results','file'],['Fee Payments','wallet'],['Notices','bell']],
HOD:[['Overview','home'],['Departments','book'],['Performance','chart'],['Teachers','people'],['Notices','bell']],
'School Admin':[['Overview','home'],['People','people'],['Academic Setup','book'],['Fee Payments','wallet'],['Reports','chart'],['Notices','bell']],
'Main Admin':[['Overview','home'],['Institutions','people'],['Feature Requests','clip'],['Subscriptions','wallet'],['Reports','chart']]
};
roleNav['School Admin'].splice(3,0,['Subject Catalog','book']);
roleNav.HOD.splice(2,0,['Subject Catalog','book']);
roleNav.Teacher.splice(2,0,['Subject Catalog','book'],['Lesson Studio','clip']);
const subjects=[{name:'Mathematics',icon:'math',color:'#e8edff',ink:'#3459bd',chapter:'Fractions & Decimals'},{name:'English',icon:'book',color:'#ffefd9',ink:'#a86717',chapter:'The Secret Garden'},{name:'Science',icon:'flask',color:'#def4ed',ink:'#187b63',chapter:'The Human Brain'}];
subjects[0].group='Mathematics & Science'; subjects[1].group='Languages'; subjects[2].group='Mathematics & Science';
const catalogGroups=[
 ['Languages','book','#ffefd9','#a86717',[
 ['Hindi','Reading and Poetry'],['Telugu','Stories and Poems'],['Urdu','Reading and Literature'],['Tamil','Stories and Grammar'],['Kannada','Poetry and Prose'],['Malayalam','Reading Practice'],['Marathi','Stories and Poetry'],['Bengali','Language and Literature'],['Gujarati','Reading and Writing'],['Punjabi','Stories and Grammar'],['Sanskrit','Language Basics'],['Arabic','Reading Practice'],['French','Everyday Conversations'],['German','Everyday Vocabulary'],['Spanish','Everyday Conversations']]],
 ['Mathematics & Science','flask','#def4ed','#187b63',[
 ['Environmental Studies','Our Environment'],['Physics','Motion and Forces'],['Chemistry','Matter and Its Properties'],['Biology','Living Organisms'],['Environmental Science','Ecosystems'],['General Knowledge','Our World'],['Statistics','Reading Data'],['Applied Mathematics','Patterns and Functions'],['Biotechnology','Cells and Technology'],['Astronomy','The Solar System']]],
 ['Social Studies & Humanities','book','#e9ecff','#4057a5',[
 ['Social Studies','Communities and Society'],['History','Sources of History'],['Geography','Maps and Landforms'],['Civics','Local Government'],['Political Science','Political Institutions'],['Economics','Markets and Resources'],['Sociology','Society and Culture'],['Psychology','Learning and Memory'],['Philosophy','Reasoning and Ideas'],['Legal Studies','Introduction to Law']]],
 ['Computing & Technology','math','#e4f1fb','#28608b',[
 ['Computer Science','Computational Thinking'],['Information Technology','Digital Tools'],['Coding','Programming Basics'],['Robotics','Sensors and Movement'],['Artificial Intelligence','Introduction to AI'],['Data Science','Exploring Data'],['Computer Applications','Digital Documents'],['Design & Technology','Design Process']]],
 ['Arts & Creative Studies','book','#f7e5f2','#8b4578',[
 ['Art','Colours and Shapes'],['Drawing','Lines and Forms'],['Music','Rhythm and Melody'],['Dance','Movement and Rhythm'],['Theatre','Stage Performance'],['Crafts','Materials and Making'],['Visual Arts','Composition'],['Media Studies','Visual Storytelling']]],
 ['Health & Physical Education','people','#e0f3e6','#33714d',[
 ['Physical Education','Fitness and Movement'],['Sports','Team Games'],['Yoga','Breathing and Movement'],['Health Education','Healthy Habits'],['Life Skills','Communication and Cooperation'],['Wellness','Everyday Wellbeing']]],
 ['Commerce & Vocational','math','#f9eadb','#965e28',[
 ['Accountancy','Introduction to Accounts'],['Business Studies','Business Foundations'],['Commerce','Trade and Markets'],['Entrepreneurship','Business Ideas'],['Financial Literacy','Money and Budgeting'],['Home Science','Nutrition and Daily Living'],['Agriculture','Plants and Soil'],['Retail','Customer Service'],['Hospitality','Service Basics'],['Automotive Studies','Vehicle Basics']]],
 ['Values & Enrichment','book','#eee8fa','#6746a0',[
 ['Moral Science','Respect and Responsibility'],['Value Education','Working Together'],['Environmental Club','Community Projects'],['Library Studies','Reading Skills'],['General Studies','Current Topics']]]
];
for(const [group,iconName,color,ink,entries] of catalogGroups){for(const [name,chapter] of entries){subjects.push({name,chapter,group,icon:iconName,color,ink})}}
for(const name of ['Physical Science','Biological Science','Environmental Education'])subjects.push({name,chapter:'Class 10 syllabus',group:'Mathematics & Science',icon:'flask',color:'#def4ed',ink:'#187b63'});
studentNav.splice(2,0,['TS SSC Class 10','book']);
for(const r of ['Teacher','HOD','School Admin'])roleNav[r].push(['TS SSC Class 10','book']);
const days=['Monday','Tuesday','Wednesday','Thursday','Friday'];
let role='Student',page='Overview',subject=0,week=3,day=0;
let saved={attempts:0,uploads:{},reviewed:false,notice:'',read:false};
try{Object.assign(saved,JSON.parse(localStorage.getItem('marifa-demo')||'{}'))}catch(e){}
function persist(){try{localStorage.setItem('marifa-demo',JSON.stringify(saved))}catch(e){}}
const $=id=>document.getElementById(id);
function toast(t){$('toast').textContent=t;$('toast').style.display='block';clearTimeout(window.tt);window.tt=setTimeout(()=>$('toast').style.display='none',2600)}
function modal(title,body){$('dialog-content').innerHTML='<h2>'+title+'</h2>'+body;$('modal').classList.remove('hidden')}
function close(){$('modal').classList.add('hidden')}
$('close').onclick=close;$('modal').onclick=e=>{if(e.target===$('modal'))close()};document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
function go(p){if(p==='TS SSC Class 10')sscSelection=null;page=p;close();render();window.scrollTo(0,0)}
function openLesson(s,w=3,d=0){subject=s;week=w;day=d;go('Lesson')}
function nav(){return role==='Student'?studentNav:roleNav[role]}
function row(n,sub,ic='file',action=''){return '<div class="row"><span class="row-icon">'+icon(ic)+'</span><div class="row-text"><b>'+n+'</b><small>'+sub+'</small></div>'+action+'</div>'}
function btn(t,act,cls='secondary'){return '<button class="'+cls+'" data-action="'+act+'">'+t+'</button>'}
function title(t,sub){return '<div class="page-title"><div class="eyebrow">'+role+' workspace</div><h1>'+t+'</h1><p class="muted">'+sub+'</p></div>'}
function card(s,i){return '<button class="subject-card" data-action="lesson:'+i+'"><span class="subject-icon" style="background:'+s.color+';color:'+s.ink+'">'+icon(s.icon)+'</span><h3>'+s.name+'</h3><p>'+s.chapter+'</p><div class="card-foot"><span>Week 3 · Lesson 1</span>'+icon('arrow')+'</div></button>'}
function studentHome(){return '<div class="intro"><div><div class="eyebrow">Student dashboard</div><h1>Welcome back, Aanya.</h1><p class="muted">Your learning journey at a glance.</p></div><span class="date">Monday · Week 3</span></div>'+
'<section class="hero"><div class="hero-copy"><span class="hero-tag">✦ &nbsp; CLASS 5 · WEEK 3</span><h2>Continue learning</h2><p>Mathematics · Fractions &amp; Decimals</p>'+btn('Open today’s lesson &nbsp; →','lesson:0','primary')+'</div>'+art+'</section>'+
'<div class="section-head"><h2>Today’s subjects</h2>'+btn('All courses →','page:My Courses','text-btn')+'</div><div class="cards">'+subjects.slice(0,3).map(card).join('')+'</div>'+
'<div class="lower"><section class="panel"><h2>Upcoming work</h2>'+row('Mathematics homework',saved.uploads['0']?'Submitted · Week 3':'Due Tuesday · Video explanation','clip',btn('View','lesson:0','text-btn'))+row('English reading',saved.uploads['1']?'Submitted · Week 3':'Due Wednesday · Audio recording','book',btn('View','lesson:1','text-btn'))+'</section>'+
'<section class="panel"><h2>Learning progress</h2><div class="metric"><span>Weekly lessons</span><b>6 / 9</b></div><div class="progress"><i style="width:67%"></i></div><div class="metric"><span>Practice points</span><b>'+(120+saved.attempts*10)+'</b></div><div class="metric"><span>Class rank</span><b>#4</b></div>'+btn('View leaderboard →','page:Leaderboard','text-btn')+'</section></div>'}
function lessonPage(){let s=subjects[subject];return title(s.name+' · '+s.chapter,'Class 5 / '+s.name+' / Syllabus')+
'<section class="panel"><h2>Syllabus index</h2><div class="action-row">'+[1,2,3,4].map(w=>btn('Week '+w,'week:'+w,'chip '+(w===week?'selected':''))).join('')+'</div><div class="action-row">'+days.map((d,i)=>btn(d,'day:'+i,'chip '+(i===day?'selected':''))).join('')+'</div></section>'+
'<div class="section-head" style="margin-top:23px"><h2>'+days[day]+' lesson</h2><span class="pill" style="background:#e5edff;color:#3459bd">Week '+week+'</span></div>'+
'<div class="resource-grid">'+[['Lesson resources','Textbook pages and notes','book','resource'],['Assignment',saved.uploads[subject]?'Submitted: '+escapeHtml(saved.uploads[subject]):subject===0?'Upload a video explanation':subject===1?'Upload an audio reading':'Upload your work','clip','upload'],['Class work',saved.uploads['classwork-'+subject]?'Submitted: '+escapeHtml(saved.uploads['classwork-'+subject]):'Upload a notebook photo','file','classwork'],['Lesson practice','Quiz, games and videos','play','practice']].map(([n,sub,ic,a])=>'<button class="subject-card" data-action="'+a+'"><span class="subject-icon" style="background:#e8edff;color:#3459bd">'+icon(ic)+'</span><h3>'+n+'</h3><p>'+sub+'</p><div class="card-foot">Open '+icon('arrow')+'</div></button>').join('')+'</div>'}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function upload(kind){let accept=kind==='classwork'?'image/*':subject===0?'video/*':subject===1?'audio/*':'image/*,video/*,audio/*,.pdf';
modal(kind==='classwork'?'Submit class work':'Submit assignment','<p>Choose '+(kind==='classwork'?'a notebook photo':'your completed work')+' for this demo.</p><label>Choose file<input type="file" id="file" accept="'+accept+'"></label>'+btn('Save submission','save:'+kind,'primary'));
}
function quiz(){modal('Practice quiz','<p>What is ½ + ½?</p>'+['¼','1','2'].map((v,i)=>btn(v,'answer:'+i,'option')).join(''))}
function catalogCards(query='',group=''){const q=query.trim().toLowerCase();const matches=subjects.map((s,i)=>({s,i})).filter(({s})=>(!group||s.group===group)&&(!q||(s.name+' '+s.group).toLowerCase().includes(q)));if(!matches.length)return '<p class="muted">No matching subjects.</p>';return [...new Set(matches.map(x=>x.s.group))].map(g=>'<section class="catalog-group"><div class="section-head"><h2>'+g+'</h2></div><div class="cards">'+matches.filter(x=>x.s.group===g).map(({s,i})=>card(s,i)).join('')+'</div></section>').join('')}
function catalogPage(){return title('Subject catalog','Explore the subjects available for school curriculum planning.')+'<section class="panel catalog-tools"><h2>Class 5</h2><p class="muted">Section A · Horizon Academy · Demo catalog</p><div class="catalog-filters"><label>Search subjects<input id="catalog-search" type="search" placeholder="Search by subject or category"></label><label>Category<select id="catalog-group"><option value="">All categories</option>'+[...new Set(subjects.map(s=>s.group))].map(g=>'<option>'+g+'</option>').join('')+'</select></label></div></section><div id="catalog-results">'+catalogCards()+'</div>'}
function general(){if(page==='TS SSC Class 10')return sscPage();if(page==='My Courses')return catalogPage();
if(page==='Assignments')return title('Assignments','Review your homework and submissions.')+'<section class="panel">'+subjects.slice(0,3).map((s,i)=>row(s.name+' homework',saved.uploads[i]?'Submitted':'Pending submission','clip',btn('Open','lesson:'+i,'text-btn'))).join('')+'</section>';
if(page==='Lesson Practice')return title(page,'Practice activities and learning videos.')+'<section class="panel">'+row('Fractions quiz','Mathematics · Earn 10 practice points','play',btn('Start','quiz','primary'))+row('The Human Brain','Science · Teacher resource','book',btn('View','resource','text-btn'))+'</section>';
if(page==='Leaderboard')return title(page,'Class 5 · Practice participation')+'<section class="panel"><h2>Weekly standings</h2>'+[['Meera Shah',180],['Arjun Rao',160],['Kabir Sinha',140],['Aanya Sharma',120+saved.attempts*10]].sort((a,b)=>b[1]-a[1]).map(([n,p],i)=>row((i+1)+'. '+n,p+' points','trophy')).join('')+'<p class="empty-note">Each completed practice attempt earns 10 demo points.</p></section>';
if(page==='Progress')return title(page,'Your academic progress and attendance.')+'<section class="panel"><h2>Subject progress</h2>'+subjects.slice(0,3).map((s,i)=>'<div class="metric"><b>'+s.name+'</b><span>'+[75,65,60][i]+'%</span></div><div class="progress"><i style="width:'+ [75,65,60][i] +'%"></i></div>').join('')+'</section>';
return title(page,'School updates and announcements.')+'<section class="panel"><h2>Latest notices</h2>'+row('Science exhibition','School office · Friday','bell')+row('Term fee reminder','Payment due at the end of the month','wallet')+(saved.notice?row(escapeHtml(saved.notice),'Published in demo','bell'):'')+'</section>'}
function roleHome(){let desc={Teacher:'Manage lessons, classes and student submissions.',Guardian:'Follow Aanya’s learning and school updates.',HOD:'Monitor academic activity across departments.','School Admin':'Manage your school’s academic and fee operations.','Main Admin':'Manage institutions and platform features.'};
let metrics={Teacher:[['Assigned classes','3'],['Pending reviews',saved.reviewed?'3':'4'],['Lessons this week','12']],Guardian:[['Attendance','96%'],['Latest result','84%'],['Fee due','₹4,500']],HOD:[['Teachers','18'],['Students','420'],['Syllabus completion','78%']],'School Admin':[['Students','420'],['Fees collected','₹8,40,000'],['Fees pending','₹1,20,000']],'Main Admin':[['Institutions','8'],['Active subscriptions','7'],['Feature requests','2']]};
return title(role+' dashboard',desc[role])+'<section class="hero"><div class="hero-copy"><span class="hero-tag">HORIZON ACADEMY</span><h2>'+role+' workspace</h2><p>Explore the demo school’s current activity.</p></div>'+art+'</section><div class="cards">'+metrics[role].map(([n,v])=>'<div class="panel"><div class="eyebrow">'+n+'</div><div class="big-number">'+v+'</div></div>').join('')+'</div><section class="panel"><h2>Workspace activity</h2>'+row(role==='Guardian'?'Aanya Sharma · Class 5':'Class 5 · Mathematics','Week 3 · Fractions & Decimals','book',btn('Explore','role-detail','text-btn'))+row('School notices','Latest academic announcements','bell',btn('View','page:Notices','text-btn'))+'</section>'}
function rolePage(){if(page==='TS SSC Class 10')return sscPage();if(page==='Lesson Studio')return studioPage();if(page==='Subject Catalog')return catalogPage();let content={
'M​y Classes':[]};let items={
'My Classes':['Class 5 · Mathematics','Class 6 · Mathematics'],Submissions:['Aanya Sharma · Mathematics homework','Riya Patel · Mathematics homework'],Assessments:['Weekly mathematics quiz','Monthly examination'],
'Academic Progress':['Mathematics · 75%','English · 65%','Science · 60%'],Assignments:['Mathematics homework','English reading'],Results:['Monthly exam · 84%','Weekly quiz · 90%'],'Fee Payments':['Term fee · ₹4,500 pending','Previous term · Paid'],
Departments:['Mathematics','English','Science'],Performance:['Class 5 · 78% completion','Class 6 · 82% completion'],Teachers:['Neha Sharma · Mathematics','Anita Rao · English'],People:['420 students','18 teachers','380 guardians'],'Academic Setup':['Class 5 · Section A','Class 6 · Section A'],Reports:['Academic performance','Attendance summary','Fee collection summary'],Institutions:['Horizon Academy','Greenfield School'],'Feature Requests':['Horizon Academy · Practice games','Greenfield School · Reports'],Subscriptions:['Horizon Academy · Active','Greenfield School · Active']};
if(page==='Notices')return general()+(role==='Teacher'||role==='HOD'||role==='School Admin'?btn('Publish notice','notice','primary'):'');
return title(page,'Demo records for '+role.toLowerCase()+' workspace.')+'<section class="panel"><h2>'+page+'</h2>'+(items[page]||['Class 5 · Mathematics']).map(n=>row(n,'Horizon Academy · Demo record','file',btn('View','role-detail','text-btn'))).join('')+'</section>'}
function render(){$('nav').innerHTML=nav().map(([n,i])=>'<button class="nav-item '+(page===n||page==='Lesson'&&n==='My Courses'?'active':'')+'" data-action="page:'+n+'">'+icon(i)+n+'</button>').join('');$('crumb').textContent=page;$('profile').textContent=role==='Student'?'AS':role.split(' ').map(x=>x[0]).join('').slice(0,2);
$('main').innerHTML=role==='Student'?(page==='Overview'?studentHome():page==='Lesson'?lessonPage():general()):(page==='Overview'?roleHome():rolePage());if(role==='Student'&&page==='Overview')$('main').insertAdjacentHTML('beforeend',studentStudioList())}
$('role').onchange=e=>{role=e.target.value;page='Overview';render();toast('Viewing '+role+' workspace')};
$('profile').onclick=()=>modal('Demo profile','<p>'+(role==='Student'?'Aanya Sharma · Class 5':role+' account')+'</p><p>Horizon Academy · Prototype workspace</p>');
document.addEventListener('click',e=>{let b=e.target.closest('[data-action]');if(!b)return;let [a,v]=b.dataset.action.split(':');
if(a==='page')go(v);else if(a==='lesson'){if(role==='Student')openLesson(+v);else{const s=subjects[+v];modal(s.name,'<p>Category: '+s.group+'</p><p>Sample topic: '+s.chapter+'</p>')}}else if(a==='week'){week=+v;render()}else if(a==='day'){day=+v;render()}
else if(a==='upload'||a==='classwork')upload(a);
else if(a==='save'){let f=$('file');if(!f.files.length){toast('Choose a file first');return}saved.uploads[v==='classwork'?'classwork-'+subject:String(subject)]=f.files[0].name;persist();close();render();toast('Submission saved in this browser')}
else if(a==='resource'){modal('Lesson resources','<p><b>'+subjects[subject].chapter+'</b></p><p>Sample textbook note: explore the chapter concepts, review the examples and discuss them with your teacher.</p><p class="empty-note">Textbook pages and teacher videos will appear here when provided.</p>')}
else if(a==='practice')modal('Lesson practice','<p>Choose a practice activity.</p>'+btn('Start fractions quiz','quiz','option')+btn('Video resources','resource','option')+btn('Practice game','quiz','option'));
else if(a==='quiz')quiz();
else if(a==='answer'){if(+v!==1){toast('Try again');return}saved.attempts++;persist();modal('Well done!','<p>Correct answer. You earned 10 practice points.</p>'+btn('Try again','quiz','secondary')+' '+btn('Done','done','primary'))}
else if(a==='done'){close();render()}
else if(a==='notice')modal('Publish a notice','<label>Notice title<input id="notice-title" maxlength="100"></label>'+btn('Publish','publish','primary'));
else if(a==='publish'){let t=$('notice-title').value.trim();if(!t){toast('Enter a notice title');return}saved.notice=t;persist();close();render();toast('Notice published in demo')}
else if(a==='role-detail'){modal('Academic record','<p>Class 5 · Mathematics</p><p>Chapter: Fractions &amp; Decimals</p><p>Completion: 75% · Latest score: 84%</p>'+(role==='Teacher'?btn('Mark reviewed','review','primary'):''))}
else if(a==='review'){saved.reviewed=true;persist();close();render();toast('Review recorded')}
});
function filterCatalog(){if(!$('catalog-results'))return;$('catalog-results').innerHTML=catalogCards($('catalog-search').value,$('catalog-group').value)}
document.addEventListener('input',e=>{if(e.target.id==='catalog-search')filterCatalog()});
document.addEventListener('change',e=>{if(e.target.id==='catalog-group')filterCatalog()});
render();









