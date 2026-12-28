const $=id=>document.getElementById(id);
let mode='signin';
const roleInfo={
 Student:{label:'Student ID',placeholder:'e.g. STU-105',sample:'STU-105',hint:'Use the student ID provided by your school.'},
 Guardian:{label:'Guardian email',placeholder:'e.g. guardian@example.com',sample:'guardian@example.com',hint:'Use the email linked to your child’s school record.'},
 Teacher:{label:'Teacher email',placeholder:'e.g. teacher@example.com',sample:'teacher@example.com',hint:'Use your school-linked teacher email.'},
 HOD:{label:'HOD email',placeholder:'e.g. hod@example.com',sample:'hod@example.com',hint:'Use your department account email.'},
 'School Admin':{label:'Admin email',placeholder:'e.g. admin@example.com',sample:'admin@example.com',hint:'School administrator requests are reviewed by the platform team.'},
 'Main Admin':{label:'Founder email',placeholder:'e.g. founder@example.com',sample:'founder@example.com',hint:'Main Admin access is managed by the founder.'}
};
function update(){
 const role=$('account').value,signup=mode==='signup',info=roleInfo[role],founderOnly=signup&&role==='Main Admin';
 for(const b of document.querySelectorAll('.role-option'))b.setAttribute('aria-pressed',String(b.dataset.role===role));
 $('signin').setAttribute('aria-pressed',String(!signup));
 $('signup').setAttribute('aria-pressed',String(signup));
 $('heading').textContent=signup?'Request an account':'Welcome back';
 $('subtitle').textContent=signup?'Explore the account request screen for your role.':'Choose your account type to explore the sign-in screen.';
 $('role-hint').textContent=founderOnly?'Main Admin accounts are founder-managed. Public requests are unavailable.':info.hint;
 $('request-name').hidden=!signup||founderOnly;
 $('full-name').required=signup&&!founderOnly;
 $('school-wrap').hidden=role==='Main Admin';
 $('school-id').required=role!=='Main Admin'&&!founderOnly;
 $('identity-label').textContent=info.label;
 $('identity').type=role==='Student'?'text':'email';
 $('identity').placeholder=info.placeholder;
 $('password-wrap').hidden=founderOnly;
 $('password').required=!founderOnly;
 $('confirm-wrap').hidden=!signup||founderOnly;
 $('confirm').required=signup&&!founderOnly;
 $('terms-wrap').hidden=!signup||founderOnly;
 $('accept').required=signup&&!founderOnly;
 $('accept').checked=false;
 $('submit').disabled=founderOnly;
 $('submit').textContent=founderOnly?'Founder-managed access':signup?'Preview account request →':'Preview sign in →';
 $('sample').disabled=founderOnly;
 $('form-error').hidden=true;$('result').hidden=true;
 $('password').type='password';$('show').textContent='Show';$('show').setAttribute('aria-pressed','false');
}
function changeMode(next){const role=$('account').value;mode=next;$('form').reset();$('account').value=role;update()}
$('signin').onclick=()=>changeMode('signin');
$('signup').onclick=()=>changeMode('signup');
$('account').addEventListener('change',()=>{
 // Keep the selected role while clearing the previous role's example fields.
 const role=$('account').value;
 for(const id of ['full-name','school-id','identity','password','confirm'])$(id).value='';
 $('account').value=role;update();
});
$('show').onclick=()=>{
 const visible=$('password').type==='password';
 $('password').type=visible?'text':'password';
 $('show').textContent=visible?'Hide':'Show';
 $('show').setAttribute('aria-pressed',String(visible));
};
$('form').addEventListener('invalid',e=>{
 const label=document.querySelector('label[for="'+e.target.id+'"]');
 $('form-error').textContent=label?'Please check the '+label.textContent+' field.':'Please complete the required fields.';
 $('form-error').hidden=false;$('result').hidden=true;
},true);
$('form').addEventListener('input',()=>{$('form-error').hidden=true;$('result').hidden=true});
$('sample').onclick=()=>{
 const role=$('account').value;
 $('identity').value=roleInfo[role].sample;
 if(role!=='Main Admin')$('school-id').value='HORIZON-001';
 if(mode==='signup')$('full-name').value='Sample User';
 $('password').value='Sample preview';
 if(mode==='signup')$('confirm').value='Sample preview';
 $('form-error').hidden=true;$('result').hidden=true;
};
$('form').onsubmit=e=>{
 e.preventDefault();
 $('form-error').hidden=true;
 $('result-title').textContent=mode==='signup'?'Request screen preview':'Sign-in screen preview';
 $('result-text').textContent=mode==='signup'?'In the planned flow, an authorized reviewer would receive the request. No account was created.':'The form preview is complete. No credentials were verified and no account was accessed.';
 $('result').hidden=false;
 $('password').value='';$('confirm').value='';$('password').type='password';
 $('show').textContent='Show';$('show').setAttribute('aria-pressed','false');
};
update();


function buildRoleOptions(){
 const paths={
  Student:'<path d="m2 8 10-5 10 5-10 5zM6 10v6q6 5 12 0v-6"/>',
  Guardian:'<path d="M12 20s-8-5-8-11a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11z"/>',
  Teacher:'<path d="M3 5h18v13H3zM7 9h10M7 13h6M8 21h8"/>',
  HOD:'<circle cx="12" cy="7" r="3"/><path d="M5 20v-2a7 7 0 0 1 14 0v2"/>',
  'School Admin':'<path d="M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6M9 10h6"/>',
  'Main Admin':'<path d="m12 3 3 5 6 1-4 5 1 6-6-3-6 3 1-6-4-5 6-1z"/>'
 };
 const group=$('role-options');
 for(const role of Object.keys(roleInfo)){
  const b=document.createElement('button');b.type='button';b.className='role-option';b.dataset.role=role;
  b.setAttribute('aria-pressed',String($('account').value===role));
  b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+paths[role]+'</svg><span></span>';
  b.querySelector('span').textContent=role;
  b.onclick=()=>{$('account').value=role;$('account').dispatchEvent(new Event('change'))};
  group.appendChild(b);
 }
}
buildRoleOptions();


