const sscSubjects=[
 {id:'math',name:'Mathematics',icon:'math',source:'https://scert.telangana.gov.in/PDF/publication/ebooks/10EM_MAT.pdf',chapters:[
 'Real Numbers','Sets','Polynomials','Pair of Linear Equations in Two Variables','Quadratic Equations','Progressions','Coordinate Geometry','Similar Triangles','Tangents and Secants to a Circle','Mensuration','Trigonometry','Applications of Trigonometry','Probability','Statistics']},
 {id:'physical',name:'Physical Science',icon:'flask',source:'https://scert.telangana.gov.in/PDF/publication/syllabus/PS_EM.pdf',chapters:[
 'Reflection of Light at Curved Surfaces','Chemical Equations and Reactions','Acids, Bases and Salts','Refraction of Light at Curved Surfaces','The Human Eye and the Colourful World','Structure of Atom','Classification of Elements – The Periodic Table','Chemical Bonding','Electric Current','Electromagnetism','Principles of Metallurgy','Carbon and Its Compounds']},
 {id:'biology',name:'Biological Science',icon:'flask',source:'https://scert.telangana.gov.in/PDF/publication/ebooks/10EM_BIO.pdf',chapters:[
 'Nutrition','Respiration','Transportation','Excretion','Coordination','Reproduction','Coordination in Life Processes','Heredity and Evolution','Our Environment','Natural Resources']},
 {id:'social',name:'Social Studies',icon:'book',source:'https://scert.telangana.gov.in/pdf/publication/ebooks2019/10th%20social%20em.pdf',chapters:[
 'India: Relief Features','Ideas of Development','Production and Employment','Climate of India','Indian Rivers and Water Resources','The Population','Settlements and Migrations','Rampur: A Village Economy','Globalisation','Food Security','Sustainable Development with Equity','The World Between the World Wars','National Liberation Movements in the Colonies','National Movement in India: Partition and Independence','The Making of Independent India’s Constitution','Election Process in India','Independent India: 1947–77','Emerging Political Trends: 1977–2000','Post-war World and India','Social Movements in Our Times','The Movement for the Formation of Telangana State']},
 {id:'english',name:'English',icon:'book',source:'https://scert.telangana.gov.in/pdf/publication/ebooks/10%20english%202024-25.pdf',chapters:[
 'Personality Development','Wit and Humour','Human Relations','Films and Theatre','Social Issues','Biodiversity','Nation and Diversity','Human Rights'],
 readings:[
 ['Attitude Is Altitude','Every Success Story Is Also a Story of Great Failures','I Will Do It'],
 ['The Dear Departed, Part I','The Dear Departed, Part II','The Brave Potter'],
 ['The Journey','Another Woman','The Never-Never Nest'],
 ['Rendezvous with Ray','Maya Bazaar','A Tribute'],
 ['The Storeyed House, Part I','The Storeyed House, Part II','Abandoned'],
 ['Environment','Or Will the Dreamer Wake?','A Tale of Three Villages'],
 ['My Childhood','A Plea for India','Unity in Diversity in India'],
 ['Jamaican Fragment','Once Upon a Time','What Is My Name?']]}
];
let sscSelection=null,sscDone={};
try{sscDone=JSON.parse(localStorage.getItem('marifa-ssc-progress')||'{}')||{}}catch(e){}
const sscDirectory='https://schooledu.telangana.gov.in/SCHOOLEDUCATION/ClassBasedTextbookDownload.do';
function sscPage(){
 if(sscSelection!==null){
  const s=sscSubjects.find(x=>x.id===sscSelection);if(!s){sscSelection=null;return sscPage()}
  const completed=s.chapters.filter((_,i)=>sscDone[s.id+'-'+i]).length;
  return title(escapeHtml(s.name),'Telangana SSC · Class 10 · English medium')+
  '<div class="action-row">'+btn('← All SSC subjects','ssc-back','secondary')+'</div>'+
  '<section class="panel studio-panel"><h2>Chapter index</h2><div class="metric"><span>Personal progress</span><b>'+completed+' / '+s.chapters.length+'</b></div><div class="progress"><i style="width:'+Math.round(completed/s.chapters.length*100)+'%"></i></div>'+
  s.chapters.map((c,i)=>row((i+1)+'. '+escapeHtml(c),sscDone[s.id+'-'+i]?'Completed':'Not completed',s.icon,btn('Open','ssc-chapter:'+s.id+'-'+i,'text-btn'))).join('')+
  '<p class="empty-note"><a href="'+s.source+'" target="_blank" rel="noopener">SCERT reference ↗</a></p></section>';
 }
 return title('Telangana SSC · Class 10','English-medium curriculum browser · SCERT reference indexes')+
 '<section class="panel studio-panel"><h2>Subjects</h2><p class="muted">Choose a subject to explore its chapters and track personal progress.</p></section>'+
 '<div class="cards">'+sscSubjects.map(s=>'<button class="subject-card" data-action="ssc-subject:'+s.id+'"><span class="subject-icon" style="background:#f8f0df;color:#76551d">'+icon(s.icon)+'</span><h3>'+escapeHtml(s.name)+'</h3><p>'+s.chapters.length+' '+(s.id==='english'?'units':'chapters')+'</p><div class="card-foot">Open index '+icon('arrow')+'</div></button>').join('')+'</div>'+
 '<section class="panel"><h2>Languages and other subjects</h2><p class="muted">First, second and third language books depend on the school’s selections. Check the official textbook directory for Telugu, Hindi, Urdu and other prescribed language books.</p><p class="empty-note"><a href="'+sscDirectory+'" target="_blank" rel="noopener">Open Telangana textbook directory ↗</a></p></section>'+
 '<p class="empty-note">Reference indexes may differ by edition or school. Confirm the current prescribed portions and exam exclusions with your school.</p>';
}
function sscChapter(key){
 const split=key.lastIndexOf('-'),s=sscSubjects.find(x=>x.id===key.slice(0,split)),i=Number(key.slice(split+1));
 if(!s||!s.chapters[i])return;
 const done=!!sscDone[key],readings=s.readings?.[i];
 modal(escapeHtml(s.chapters[i]),'<p>Telangana SSC · Class 10 · '+escapeHtml(s.name)+' · '+(i+1)+'</p>'+
 (readings?'<h3>Reading texts</h3><ul>'+readings.map(r=>'<li>'+escapeHtml(r)+'</li>').join('')+'</ul>':'')+
 '<p><a href="'+s.source+'" target="_blank" rel="noopener">Open SCERT reference ↗</a></p>'+
 '<div class="action-row">'+btn(done?'Mark incomplete':'Mark completed','ssc-progress:'+key,'secondary')+
 (role==='Teacher'?btn('Create lesson','ssc-plan:'+key,'primary'):'')+'</div>');
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-action]');if(!b)return;
 const [a,key]=b.dataset.action.split(':');
 if(a==='ssc-subject'){sscSelection=key;render();window.scrollTo(0,0)}
 else if(a==='ssc-back'){sscSelection=null;render();window.scrollTo(0,0)}
 else if(a==='ssc-chapter')sscChapter(key);
 else if(a==='ssc-progress'){
  sscDone[key]=!sscDone[key];try{localStorage.setItem('marifa-ssc-progress',JSON.stringify(sscDone))}catch(err){toast('Browser storage unavailable')}
  close();render();toast(sscDone[key]?'Chapter marked completed':'Chapter marked incomplete');
 }
 else if(a==='ssc-plan'&&role==='Teacher'){
  const split=key.lastIndexOf('-'),s=sscSubjects.find(x=>x.id===key.slice(0,split)),i=Number(key.slice(split+1));
  if(!s||!s.chapters[i])return;
  studioEdit=null;studioPreset={subject:subjects.findIndex(x=>x.name===s.name),title:s.chapters[i],className:'Class 10',chapter:s.name+' · '+(i+1),week:1,day:0,format:'Text',notes:'',assignment:''};
  go('Lesson Studio');
 }
});

sscSubjects.push({
 id:'environment',name:'Environmental Education',icon:'book',
 source:'https://scert.telangana.gov.in/PDF/publication/ebooks/10EM_EE.pdf',
 chapters:[
 'Global Warming','Saviours of Our Environment','Measuring Air Particulates','Vaccination','Mosquitoes','Fossil Fuels',
 'Changes in Our Surroundings','Solar Energy and Electricity','Pollination','The Four Rs','Conserving Natural Resources',
 'Groundwater Overuse','Low-Cost Materials and the Environment','Urbanisation and Employment','Water Availability and Scarcity',
 'The Role of Zoos','Nature, Culture and People','Household Waste','The Lives of Ragpickers','Neighbourhood Water Bodies',
 'Assessing Development Projects','Awareness of Common Ailments','Disaster Management','Education for All',
 'Healthy Domestic Environments','Depletion of Natural Resources','Water Conservation','Fluorosis','Nature and Sacred Places']
});


