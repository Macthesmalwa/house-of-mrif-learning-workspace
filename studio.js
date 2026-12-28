let studioEdit=null,studioPreset=null;
let studioData={lessons:[],submissions:[]};
function loadStudio(){try{const x=JSON.parse(localStorage.getItem('marifa-studio-v1')||'{}');studioData={lessons:Array.isArray(x.lessons)?x.lessons:[],submissions:Array.isArray(x.submissions)?x.submissions:[]}}catch(e){}}
function saveStudio(){try{localStorage.setItem('marifa-studio-v1',JSON.stringify(studioData));return true}catch(e){toast('Browser storage is unavailable');return false}}
loadStudio();
function studioPage(){
 const l=studioData.lessons.find(x=>x.id===studioEdit)||studioPreset;
 const options=subjects.map((s,i)=>'<option value="'+i+'" '+(l&&l.subject===i?'selected':'')+'>'+escapeHtml(s.name)+'</option>').join('');
 const weekOpts=[1,2,3,4].map(n=>'<option '+((l?l.week:3)===n?'selected':'')+'>'+n+'</option>').join('');
 const dayOpts=days.map((d,i)=>'<option value="'+i+'" '+((l?l.day:0)===i?'selected':'')+'>'+d+'</option>').join('');
 const formats=['Text','Photo','Audio','Video','Document'].map(f=>'<option '+((l?l.format:'Text')===f?'selected':'')+'>'+f+'</option>').join('');
 return title('Lesson Studio','Create lessons and preview the student experience.')+
 '<section class="panel studio-panel"><h2>'+(studioEdit?'Edit lesson':'Create a lesson')+'</h2><form id="studio-form">'+
 '<p class="muted">'+escapeHtml(l?.className||'Class 5')+(l?.chapter?' · '+escapeHtml(l.chapter):'')+'</p><input type="hidden" name="className" value="'+escapeHtml(l?.className||'Class 5')+'"><input type="hidden" name="chapter" value="'+escapeHtml(l?.chapter||'')+'">'+
 '<div class="studio-grid"><label>Subject<select name="subject">'+options+'</select></label><label>Week<select name="week">'+weekOpts+'</select></label><label>Day<select name="day">'+dayOpts+'</select></label><label>Submission format<select name="format">'+formats+'</select></label></div>'+
 '<label>Lesson title<input name="title" maxlength="120" required placeholder="e.g. Adding fractions" value="'+escapeHtml(l?l.title:'')+'"></label>'+
 '<label>Lesson notes<textarea name="notes" rows="5" maxlength="12000" required placeholder="Write the lesson explanation here">'+escapeHtml(l?l.notes:'')+'</textarea></label>'+
 '<label>Assignment instructions<textarea name="assignment" rows="3" maxlength="4000" placeholder="Describe the homework">'+escapeHtml(l?l.assignment:'')+'</textarea></label>'+
 '<div class="action-row"><button class="secondary" type="submit" name="intent" value="draft">Save draft</button><button class="primary" type="submit" name="intent" value="publish">Publish lesson</button>'+
 (l?'<button type="button" class="secondary" data-action="studio-cancel">Cancel editing</button>':'')+'</div></form></section>'+
 '<section class="panel studio-panel"><h2>Your lessons</h2>'+(studioData.lessons.length?studioData.lessons.map(x=>row(escapeHtml(x.title),escapeHtml(x.className||'Class 5')+' · '+escapeHtml(subjects[x.subject]?.name||'Subject')+' · Week '+x.week+' · '+days[x.day]+' · '+x.status,'book',btn('Edit','studio-edit:'+x.id,'text-btn'))).join(''):'<p class="muted">No lessons yet. Create your first lesson above.</p>')+'</section>'+
 '<section class="panel studio-panel"><h2>Student submissions</h2>'+(studioData.submissions.length?studioData.submissions.map(x=>row(escapeHtml(x.lessonTitle),escapeHtml(x.filename)+' · '+(x.feedback?'Reviewed':'Pending review'),'clip',btn('Review','studio-review:'+x.id,'text-btn'))).join(''):'<p class="muted">Student submissions will appear here in this browser.</p>')+'</section>';
}
function publishedLessons(){return studioData.lessons.filter(l=>l.status==='Published')}
function studentStudioList(){const ls=publishedLessons();if(!ls.length)return '';return '<section class="panel studio-panel"><h2>Teacher-published lessons</h2>'+ls.map(l=>row(escapeHtml(l.title),escapeHtml(l.className||'Class 5')+' · '+escapeHtml(subjects[l.subject]?.name||'Subject')+' · Week '+l.week+' · '+days[l.day],'book',btn('Open','studio-open:'+l.id,'text-btn'))).join('')+'</section>'}
function studentStudioOpen(id){const l=publishedLessons().find(x=>x.id===id);if(!l)return;
 const sub=studioData.submissions.find(x=>x.lessonId===id);
 modal(escapeHtml(l.title),'<p>'+escapeHtml(l.className||'Class 5')+' · '+escapeHtml(l.className||'Class 5')+' · '+escapeHtml(subjects[l.subject]?.name||'Subject')+' · Week '+l.week+' · '+days[l.day]+'</p><div class="lesson-notes">'+escapeHtml(l.notes)+'</div>'+
 (l.assignment?'<h3>Assignment</h3><p class="lesson-notes">'+escapeHtml(l.assignment)+'</p>'+
 (sub?'<p>Submitted: '+escapeHtml(sub.filename)+'</p>'+(sub.feedback?'<p>Teacher feedback: '+escapeHtml(sub.feedback)+'</p>':'<p>Awaiting review.</p>'):
 '<form id="studio-submit-form" data-id="'+l.id+'"><label>Submit '+escapeHtml(l.format)+' work'+studioResponseField(l.format)+'</label><button type="submit" class="primary">Save demo submission</button></form>'):''));
}
document.addEventListener('submit',e=>{
 const f=e.target;
 if(f.id==='studio-form'){
  e.preventDefault();
  const data=new FormData(f), status=e.submitter?.value==='publish'?'Published':'Draft';
  const item={id:studioEdit||String(Date.now()),subject:Number(data.get('subject')),week:Number(data.get('week')),day:Number(data.get('day')),format:String(data.get('format')),className:String(data.get('className')||'Class 5'),chapter:String(data.get('chapter')||''),title:String(data.get('title')).trim(),notes:String(data.get('notes')).trim(),assignment:String(data.get('assignment')).trim(),status};
  if(!item.title||!item.notes){toast('Enter a title and lesson notes');return}
  const index=studioData.lessons.findIndex(x=>x.id===item.id);
  if(index<0)studioData.lessons.push(item);else studioData.lessons[index]=item;
  saveStudio();studioEdit=null;studioPreset=null;render();toast(status==='Published'?'Lesson published to demo students':'Draft saved');
 }else if(f.id==='studio-submit-form'){
  e.preventDefault();const l=publishedLessons().find(x=>x.id===f.dataset.id);if(!l)return;
  const file=l.format==='Text'?null:$('studio-file').files[0],response=l.format==='Text'?$('studio-text').value.trim():'';
  if(!file&&!response)return;
  studioData.submissions.push({id:String(Date.now()),lessonId:l.id,lessonTitle:l.title,filename:file?file.name:'Text response',response,feedback:''});
  saveStudio();close();render();toast('Demo submission saved');
 }else if(f.id==='studio-feedback-form'){
  e.preventDefault();const sub=studioData.submissions.find(x=>x.id===f.dataset.id);if(!sub)return;
  const feedback=$('studio-feedback').value.trim();if(!feedback)return;
  sub.feedback=feedback;saveStudio();close();render();toast('Feedback saved');
 }
});
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-action]');if(!b)return;
 const [a,id]=b.dataset.action.split(':');
 if(a==='studio-edit'){studioPreset=null;studioEdit=id;render();window.scrollTo(0,0)}
 else if(a==='studio-cancel'){studioEdit=null;studioPreset=null;render()}
 else if(a==='studio-open'){studentStudioOpen(id)}
 else if(a==='studio-review'){
  const sub=studioData.submissions.find(x=>x.id===id);if(!sub)return;
  modal('Review submission','<p>'+escapeHtml(sub.lessonTitle)+' · '+escapeHtml(sub.filename)+'</p>'+(sub.response?'<div class="lesson-notes">'+escapeHtml(sub.response)+'</div>':'')+'<p class="empty-note">Only the filename is stored in this demo.</p><form id="studio-feedback-form" data-id="'+sub.id+'"><label>Feedback<textarea id="studio-feedback" rows="3" required maxlength="2000">'+escapeHtml(sub.feedback)+'</textarea></label><button class="primary" type="submit">Save feedback</button></form>');
 }
});
window.addEventListener('storage',e=>{if(e.key==='marifa-studio-v1'){loadStudio();render()}});


function studioResponseField(format){
 if(format==='Text')return '<textarea id="studio-text" rows="4" maxlength="4000" required placeholder="Write your response"></textarea>';
 const accept={Photo:'image/*',Audio:'audio/*',Video:'video/*',Document:'.pdf,.doc,.docx,.txt'}[format]||'.txt,.pdf';
 return '<input type="file" id="studio-file" accept="'+accept+'" required>';
}













