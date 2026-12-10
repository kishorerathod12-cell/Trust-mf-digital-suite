(()=>{'use strict';
const $=id=>document.getElementById(id);const toast=m=>{const t=$('iToast');t.textContent=m;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2800)};
let authenticated=false,flowType='existing',transactionType='Purchase',step=0,chosenScheme='TRUSTMF Equity Opportunities Fund';
const demo={name:'Kishore Rathod',mobile:'9876543210',email:'kishore.demo@example.com',pan:'ABCDE1234F',folio:'4821',bank:'HDFC Bank · •••• 6789',ifsc:'HDFC0001234',address:'Banjara Hills, Hyderabad',nominee:'Ananya Rathod',amount:'5000',mode:'One-time',frequency:'Monthly',day:'5',sourceScheme:'TRUSTMF Equity Opportunities Fund',destinationScheme:'TRUSTMF Short Duration Fund',units:'25',disclosure:true};
const schemes=['TRUSTMF Equity Opportunities Fund','TRUSTMF Short Duration Fund','TRUSTMF Balanced Advantage Fund'];
function showView(name){if(!authenticated){toast('Please login or register to access the investor workspace.');return}const target=document.querySelector('.view[data-view="'+name+'"]');if(!target){toast('That section is not available yet.');return}document.querySelectorAll('.view').forEach(v=>v.classList.toggle('active',v===target));document.querySelectorAll('[data-view-link]').forEach(a=>a.classList.toggle('active',a.dataset.viewLink===name));window.scrollTo({top:0,behavior:'smooth'});}
document.addEventListener('click',e=>{const tab=e.target.closest('[data-auth-tab]');if(tab){e.preventDefault();authTab(tab.dataset.authTab);return}const link=e.target.closest('[data-view-link]');if(link){e.preventDefault();showView(link.dataset.viewLink);return}const v=e.target.closest('[data-view]');if(v){e.preventDefault();showView(v.dataset.view);return}const f=e.target.closest('[data-open-flow]');if(f){e.preventDefault();openFlow(f.dataset.openFlow,f.dataset.transaction||'Purchase');return}});
function authTab(tab){$('authLogin').hidden=tab!=='login';$('authRegister').hidden=tab!=='register';document.querySelectorAll('[data-auth-tab]').forEach(b=>b.classList.toggle('active',b.dataset.authTab===tab));$('authHeading').textContent=tab==='login'?'Welcome back':'Create your demo account';$('authSubheading').textContent=tab==='login'?'Use the prefilled demo details to enter the investor workspace.':'Your sample profile is prefilled so you can explore onboarding quickly.'}
function enterDashboard(message){authenticated=true;$('loginGate').hidden=true;document.querySelector('.i-header nav').hidden=false;document.querySelector('.i-header-actions').hidden=false;const isNew=demo.folio==='NEW-DEMO-1001';$('newInvestorWelcome').hidden=!isNew;$('existingInvestorDashboard').hidden=isNew;showView('overview');toast(message)}
$('demoLoginBtn').onclick=()=>{const m=$('demoLoginMobile').value.trim(),em=$('demoLoginEmail').value.trim();if(!/^\d{10}$/.test(m)||!/^\S+@\S+\.\S+$/.test(em)){toast('Use the prefilled demo mobile and email format.');return}demo.mobile=m;demo.email=em;demo.folio='4821';enterDashboard('Demo login successful. Welcome to your investor dashboard.')};
$('demoRegisterBtn').onclick=()=>{demo.name=$('regName').value.trim();demo.mobile=$('regMobile').value.trim();demo.email=$('regEmail').value.trim();demo.pan=$('regPan').value.trim().toUpperCase();if(!demo.name||!/^\d{10}$/.test(demo.mobile)||!/^\S+@\S+\.\S+$/.test(demo.email)||!/^[A-Z]{5}\d{4}[A-Z]$/.test(demo.pan)){toast('Please use the prefilled sample registration details.');return}demo.folio='NEW-DEMO-1001';enterDashboard('Demo registration complete. Start by creating your ZBF.')};
document.querySelector('.i-header nav').hidden=true;document.querySelector('.i-header-actions').hidden=true;
$('schemeMenuBtn').onclick=e=>{e.stopPropagation();$('schemeMenu').hidden=!$('schemeMenu').hidden};
document.addEventListener('click',e=>{if(!e.target.closest('.scheme-nav'))$('schemeMenu').hidden=true});document.querySelectorAll('.transaction-card').forEach((b,i)=>b.dataset.transaction=['Purchase','SIP','Switch','Redemption','Manage SIP','SWP/STP'][i]||'Purchase');
const stepSets={Choose:['Choose your path'],ZBF:['Investor details','KYC & bank','Nominee','Review & create'],Purchase:['Folio','Scheme','Amount','Bank & disclosure','Review'],SIP:['Folio','Scheme','SIP details','Bank & disclosure','Review'],Switch:['Source','Destination','Amount','Review'],Redemption:['Folio','Redemption','Bank & review','Confirmation'], 'Manage SIP':['Select SIP','Action','Review'], 'SWP/STP':['Plan','Schedule','Review']};
function openFlow(type,tx){if(!authenticated){toast('Login first to start a transaction.');return}flowType=type;transactionType=tx||'Choose';step=0;if(type==='new')transactionType='ZBF';if(transactionType==='Choose')demo.mode='Choose';else demo.mode=transactionType==='SIP'?'SIP':transactionType;if(transactionType==='Purchase')demo.mode='One-time';if(type==='new'){demo.folio='NEW-DEMO-1001'}$('flowOverlay').hidden=false;document.body.style.overflow='hidden';renderFlow()}
function closeFlow(){$('flowOverlay').hidden=true;document.body.style.overflow=''}
$('closeFlow').onclick=closeFlow;$('flowOverlay').addEventListener('click',e=>{if(e.target===$('flowOverlay'))closeFlow()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('flowOverlay').hidden)closeFlow()});
function field(label,id,value,type='text',extra=''){return '<div class="flow-field"><label for="'+id+'">'+label+'</label><input id="'+id+'" type="'+type+'" value="'+String(value).replace(/"/g,'&quot;')+'" '+extra+'></div>'}
function select(label,id,opts,value){return '<div class="flow-field"><label for="'+id+'">'+label+'</label><select id="'+id+'">'+opts.map(o=>'<option '+(o===value?'selected':'')+'>'+o+'</option>').join('')+'</select></div>'}
function schemeOptions(){return '<div class="flow-options">'+schemes.map(s=>'<button type="button" class="flow-option '+(chosenScheme===s?'selected':'')+'" data-scheme-choice="'+s+'"><b>'+s+'</b><small>Illustrative scheme · review official documents in production</small></button>').join('')+'</div>'}
function renderFlow(){const steps=stepSets[transactionType]||stepSets.Purchase;$('flowTitle').textContent=transactionType==='Purchase'?'One-time investment':transactionType;$('flowStepLabel').textContent='Step '+(step+1)+' of '+steps.length;$('flowTime').textContent='Demo journey · '+(flowType==='new'?'New investor':'Existing investor');$('flowProgressBar').style.width=((step+1)/steps.length*100)+'%';$('flowStepNames').innerHTML=steps.map((s,i)=>'<span class="'+(i===step?'current':'')+'">'+s+'</span>').join('');$('flowBack').style.visibility=step===0?'hidden':'visible';$('flowNext').textContent=step===steps.length-1?'Complete demo':'Continue →';let b='';
if(transactionType==='Choose'){
 b='<h3>How would you like to continue?</h3><p>As an existing TRUST investor, you can add to an investment or create a separate Zero Balance Folio (ZBF).</p><div class="flow-options"><button type="button" class="flow-option selected" data-action-choice="Purchase"><b>Invest in a scheme</b><small>Make a one-time investment or start a SIP using your existing folio.</small></button><button type="button" class="flow-option" data-action-choice="ZBF"><b>Create a ZBF</b><small>Start a fresh Zero Balance Folio journey with your investor details.</small></button></div>';
}else if(transactionType==='ZBF'){
 if(step===0)b='<h3>Let’s create your Zero Balance Folio</h3><p>Enter your basic details to begin. Prefilled values are fictional demo data.</p>'+field('Full name','txNewName',demo.name)+field('Date of birth','txDob','15/08/1995')+field('Mobile number','txMobile',demo.mobile,'tel')+field('Email address','txNewEmail',demo.email,'email')+field('PAN','txPan',demo.pan);
 if(step===1)b='<h3>KYC & bank details</h3><p>For a real ZBF, PAN/KYC status and bank ownership must be validated with authorised services.</p>'+select('KYC status','txKyc',['KYC verified (demo)','KYC pending (demo)'],'KYC verified (demo)')+select('Bank account','txBank',['HDFC Bank · •••• 6789','ICICI Bank · •••• 4321'],demo.bank)+field('IFSC','txIfsc',demo.ifsc)+field('Address','txAddress',demo.address);
 if(step===2)b='<h3>Nominee details</h3><p>Add a nominee or choose the applicable nomination declaration in the live journey.</p>'+field('Nominee name','txNominee',demo.nominee)+select('Relationship','txRelation',['Spouse','Parent','Child','Other'],'Spouse')+field('Nominee share (%)','txShare','100','number');
 if(step===3)b='<h3>Review your ZBF application</h3><p>Review the sample details before creating the demo folio.</p><div class="flow-summary"><div><span>Investor</span><b>'+demo.name+'</b></div><div><span>PAN</span><b>'+demo.pan+'</b></div><div><span>Mobile / email</span><b>'+demo.mobile+' · '+demo.email+'</b></div><div><span>Bank</span><b>'+demo.bank+'</b></div><div><span>Nominee</span><b>'+demo.nominee+'</b></div><div><span>Folio type</span><b>Zero Balance Folio (ZBF)</b></div></div><p>This is a prototype only. No KYC, bank verification, folio creation or order is submitted.</p>';
}else if(transactionType==='Purchase'||transactionType==='SIP'){
if(step===0)b=demo.folio==='NEW-DEMO-1001'?'<h3>Your new investor profile</h3><p>Your demo registration is complete. Review the sample details and continue to your first investment.</p>'+field('Investor name','txNewName',demo.name)+field('Mobile number','txMobile',demo.mobile,'tel')+field('Email address','txNewEmail',demo.email,'email')+select('Bank account','txBank',['HDFC Bank · •••• 6789','ICICI Bank · •••• 4321'],demo.bank):'<h3>Select your folio</h3><p>Prefilled sample investor profile. Choose the folio to use for this transaction.</p>'+select('Investor folio','txFolio',['Folio 4821 · Kishore Rathod','Folio 7390 · Kishore Rathod'],demo.folio==='7390'?'Folio 7390 · Kishore Rathod':'Folio 4821 · Kishore Rathod')+field('Registered mobile','txMobile',demo.mobile,'tel');
if(step===1)b='<h3>Choose a scheme</h3><p>Sample scheme catalogue for navigation testing.</p>'+schemeOptions();
if(step===2)b=transactionType==='SIP'?'<h3>Set up your SIP</h3><p>Choose the amount and schedule for your recurring investment.</p>'+field('Monthly SIP amount (₹)','txAmount',demo.amount,'number','min="500"')+select('Frequency','txFrequency',['Monthly','Quarterly'],demo.frequency)+select('SIP date','txDay',['1','5','10','15','20','25'],demo.day):'<h3>Investment amount</h3><p>Enter a sample lumpsum purchase amount.</p>'+field('Investment amount (₹)','txAmount',demo.amount,'number','min="500"')+select('Plan','txPlan',['Direct · Growth','Regular · Growth'],'Direct · Growth');
if(step===3)b='<h3>Bank & scheme disclosures</h3><p>Review the prefilled payment bank and acknowledge the illustrative disclosure.</p>'+select('Payment bank','txBank',['HDFC Bank · •••• 6789','ICICI Bank · •••• 4321'],demo.bank)+'<div class="flow-field"><label><input id="txDisclosure" type="checkbox" '+(demo.disclosure?'checked':'')+' style="width:auto"> I have reviewed the scheme information and applicable risk disclosures (demo acknowledgement).</label></div><p>Live integration must validate bank mandate, payment mode, scheme minimums and applicable disclosures.</p>';
if(step===4)b=review();
}else if(transactionType==='Switch'){
if(step===0)b='<h3>Choose source holding</h3>'+select('From scheme','txSource',schemes,demo.sourceScheme)+select('Folio','txFolio',['Folio 4821 · Kishore Rathod','Folio 7390 · Kishore Rathod'],'Folio 4821 · Kishore Rathod');
if(step===1)b='<h3>Choose destination scheme</h3>'+schemeOptions();
if(step===2)b='<h3>Switch amount</h3>'+field('Amount to switch (₹)','txAmount','10000','number','min="1"')+select('Switch instruction','txSwitchType',['Full units','Amount'],'Amount');
if(step===3)b=review();
}else if(transactionType==='Redemption'){
if(step===0)b='<h3>Select holding to redeem</h3>'+select('Folio / scheme','txSource',['Folio 4821 · Equity Opportunities','Folio 4821 · Short Duration','Folio 7390 · Balanced Advantage'],'Folio 4821 · Equity Opportunities');
if(step===1)b='<h3>Redemption instruction</h3>'+select('Redeem by','txRedeemBy',['Amount (₹)','Units','All units'],'Amount (₹)')+field('Amount (₹)','txAmount','10000','number','min="1"');
if(step===2)b='<h3>Bank & review</h3>'+select('Registered payout bank','txBank',['HDFC Bank · •••• 6789','ICICI Bank · •••• 4321'],demo.bank)+field('Expected payout account IFSC','txIfsc',demo.ifsc);
if(step===3)b=review();
}else if(transactionType==='Manage SIP'){
if(step===0)b='<h3>Select an active SIP</h3>'+select('SIP instruction','txSipSelect',['Equity Opportunities · ₹5,000 / month','Short Duration · ₹5,000 / month','Balanced Advantage · ₹5,000 / month'],'Equity Opportunities · ₹5,000 / month');
if(step===1)b='<h3>Choose an action</h3>'+select('SIP action','txSipAction',['Modify amount','Change SIP date','Pause SIP','Resume SIP','Cancel SIP'],'Modify amount')+field('Revised amount / date','txAmount','7500','number');
if(step===2)b=review();
}else{
if(step===0)b='<h3>Choose a plan</h3>'+select('Plan type','txPlanType',['Systematic Withdrawal Plan (SWP)','Systematic Transfer Plan (STP)'],'Systematic Withdrawal Plan (SWP)')+select('Source folio','txSourceFolio',['Folio 4821','Folio 7390'],'Folio 4821');
if(step===1)b='<h3>Set your schedule</h3>'+field('Amount per instalment (₹)','txAmount','5000','number','min="500"')+select('Frequency','txPlanFrequency',['Monthly','Quarterly'],'Monthly')+select('Start date','txStartDate',['5th of month','10th of month','15th of month'],'5th of month');
if(step===2)b=review();
}
$('flowBody').innerHTML=b;
$('flowBody').querySelectorAll('[data-action-choice]').forEach(btn=>btn.onclick=()=>{transactionType=btn.dataset.actionChoice;step=0;renderFlow()});
$('flowBody').querySelectorAll('[data-scheme-choice]').forEach(btn=>btn.onclick=()=>{chosenScheme=btn.dataset.schemeChoice;demo.scheme=chosenScheme;renderFlow()});}
function review(){return '<h3>Review your instruction</h3><p>Check your sample details before completing the demo.</p><div class="flow-summary"><div><span>Investor</span><b>'+demo.name+'</b></div><div><span>Transaction</span><b>'+transactionType+'</b></div><div><span>Scheme</span><b>'+chosenScheme+'</b></div><div><span>Folio</span><b>'+demo.folio+'</b></div><div><span>Amount</span><b>₹'+Number(demo.amount||10000).toLocaleString('en-IN')+'</b></div><div><span>Bank</span><b>'+demo.bank+'</b></div></div><p style="margin-top:12px">Demo only: no order, switch, redemption, mandate, or payment is submitted.</p>'}
function saveStep(){const val=id=>$(id)?.value;
if(transactionType==='Choose'){return true}
if(transactionType==='ZBF'){
 if(step===0){demo.name=val('txNewName');demo.mobile=val('txMobile');demo.email=val('txNewEmail');demo.pan=val('txPan');if(!demo.name||!/^[0-9]{10}$/.test(demo.mobile)||!/^[^@]+@[^@]+\\.[^@]+$/.test(demo.email)||!/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(demo.pan)){toast('Please complete the sample investor details correctly.');return false}}
 if(step===1){demo.bank=val('txBank');demo.ifsc=val('txIfsc');demo.address=val('txAddress')}
 if(step===2){demo.nominee=val('txNominee');if(!demo.nominee){toast('Enter a nominee name or choose the applicable declaration.');return false}}
 return true;
}
if(transactionType==='Purchase'||transactionType==='SIP'){
if(step===0){if(demo.folio!=='NEW-DEMO-1001'){demo.folio=val('txFolio')?.includes('7390')?'7390':'4821'}demo.mobile=val('txMobile')||demo.mobile;if(val('txBank'))demo.bank=val('txBank')}
if(step===2){demo.amount=val('txAmount');if(!Number(demo.amount)||Number(demo.amount)<500){toast('Enter a valid demo amount (minimum ₹500).');return false}if(transactionType==='SIP'){demo.frequency=val('txFrequency');demo.day=val('txDay')}}
if(step===3){demo.bank=val('txBank');demo.disclosure=$('txDisclosure').checked;if(!demo.disclosure){toast('Please acknowledge the demo disclosure to continue.');return false}}
}else if(transactionType==='Switch'&&step===2){demo.amount=val('txAmount');if(!Number(demo.amount)){toast('Enter a valid switch amount.');return false}}
else if(transactionType==='Redemption'&&step===1){demo.amount=val('txAmount');if(!Number(demo.amount)){toast('Enter a valid redemption amount.');return false}}
else if((transactionType==='Manage SIP'&&step===1)||(transactionType==='SWP/STP'&&step===1)){demo.amount=val('txAmount')}
return true}
$('flowNext').onclick=()=>{if(!saveStep())return;
 if(transactionType==='Choose'){transactionType='Purchase';step=0;renderFlow();return}
 const total=(stepSets[transactionType]||stepSets.Purchase).length;
 if(step<total-1){step++;renderFlow()}else{
  const completed=transactionType;closeFlow();
  if(completed==='ZBF'){demo.folio='NEW-DEMO-1001';demo.isNew=false;const w=$('newInvestorWelcome'),d=$('existingInvestorDashboard');if(w)w.hidden=true;if(d)d.hidden=false;toast('Demo ZBF journey completed. Sample folio created locally: NEW-DEMO-1001');}
  else toast(completed+' demo completed. No instruction was submitted.');
  showView(completed==='ZBF'?'overview':'transactions');
 }};
// scheme choice links in header can preselect a scheme.
document.addEventListener('click',e=>{const s=e.target.closest('[data-scheme]');if(s&&s.tagName==='BUTTON'&&s.dataset.openFlow){chosenScheme=s.dataset.scheme;demo.scheme=chosenScheme}});

$('flowBack').onclick=()=>{if(step>0){step--;renderFlow()}};
document.querySelectorAll('[data-scheme]').forEach(btn=>btn.addEventListener('click',()=>{const id=btn.dataset.scheme;document.querySelectorAll('.holding-detail').forEach(x=>x.hidden=true);$('detail-'+id).hidden=false}));
$('folioFilter')?.addEventListener('change',e=>{document.querySelectorAll('.detail-holding').forEach((b,i)=>{const folio=i===2?'7390':'4821';b.hidden=e.target.value!=='all'&&e.target.value!==folio;const d=$('detail-'+b.dataset.scheme);if(d)d.hidden=true})});
$('profileBtn').onclick=()=>toast(demo.name+' · '+demo.email+' · Folio '+demo.folio);
$('signOutBtn').onclick=()=>{authenticated=false;document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));$('loginGate').hidden=false;document.querySelector('.i-header nav').hidden=true;document.querySelector('.i-header-actions').hidden=true;authTab('login');window.scrollTo({top:0,behavior:'smooth'});toast('You have returned to the demo login page.')};
$('resetDemo').onclick=()=>{closeFlow();toast('Sample data is illustrative. Sign out to restart the demo.')};
function money(n){return '₹'+Math.round(n).toLocaleString('en-IN')}
$('calculateSip').onclick=()=>{const p=Number($('sipCalcAmount').value),r=Number($('sipCalcRate').value)/1200,n=Number($('sipCalcYears').value)*12;if(p<=0||r<0||n<=0){toast('Enter valid calculator values.');return}const fv=r===0?p*n:p*((Math.pow(1+r,n)-1)/r)*(1+r);$('sipCalcResult').innerHTML='<small>Estimated future value</small><b>'+money(fv)+'</b><span>Invested: '+money(p*n)+' · Estimated gain: '+money(fv-p*n)+'</span>'};
$('calculateLump').onclick=()=>{const p=Number($('lumpCalcAmount').value),r=Number($('lumpCalcRate').value)/100,n=Number($('lumpCalcYears').value);if(p<=0||r<0||n<=0){toast('Enter valid calculator values.');return}const fv=p*Math.pow(1+r,n);$('lumpCalcResult').innerHTML='<small>Estimated future value</small><b>'+money(fv)+'</b><span>Invested: '+money(p)+' · Estimated gain: '+money(fv-p)+'</span>'};
})();
