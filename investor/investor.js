(()=>{'use strict';
const $=id=>document.getElementById(id);
const toast=m=>{const t=$('iToast');if(!t)return;t.textContent=m;t.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>t.classList.remove('show'),2800)};
let authenticated=false,step=0,flowType='existing',transactionType='Purchase',chosenScheme='TRUSTMF Equity Opportunities Fund',completedType='';
let portfolioState={value:842650,invested:710000,folioCount:2,hasFolio:true};
function refreshPortfolioState(){const empty=Number(portfolioState.value)<=0;$('portfolioEmptyState').hidden=!empty;$('portfolioData').hidden=empty;}
const schemes=['TRUSTMF Equity Opportunities Fund','TRUSTMF Short Duration Fund','TRUSTMF Balanced Advantage Fund'];
const demo={name:'Kishore Rathod',mobile:'9876543210',email:'kishore.demo@example.com',pan:'ABCDE1234F',folio:'4821',bank:'HDFC Bank · •••• 6789',ifsc:'HDFC0001234',address:'Banjara Hills, Hyderabad',nominee:'Ananya Rathod',amount:'5000',frequency:'Monthly',day:'5',sourceScheme:schemes[0],destinationScheme:schemes[1],disclosure:true};
const stepSets={Choose:['Choose your path'],ZBF:['Investor details','KYC & bank','Nominee','Review'],Purchase:['Folio','Scheme','Amount','Payment details','Review'],SIP:['Folio','Scheme','SIP setup','Mandate & disclosure','Review'],Switch:['Source holding','Destination','Amount','Review'],Redemption:['Holding','Redemption details','Payout bank','Review'], 'Manage SIP':['Select SIP','Choose action','Review'], 'SWP/STP':['Plan details','Schedule','Review']};
function showView(name){if(name==='portfolio'&&authenticated)refreshPortfolioState();if(!authenticated){toast('Please login or register first.');return}const target=document.getElementById('view-'+name);if(!target){toast('This section is not available: '+name);return}document.querySelectorAll('main .view').forEach(v=>{const active=v===target;v.classList.toggle('active',active);v.style.display=active?'block':'none';v.setAttribute('aria-hidden',active?'false':'true')});document.querySelectorAll('[data-view-link]').forEach(a=>{const active=a.dataset.viewLink===name;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});try{history.replaceState(null,'','#'+name)}catch(e){}window.scrollTo({top:0,behavior:'auto'});}
function authTab(tab){$('authLogin').hidden=tab!=='login';$('authRegister').hidden=tab!=='register';document.querySelectorAll('[data-auth-tab]').forEach(b=>b.classList.toggle('active',b.dataset.authTab===tab));$('authHeading').textContent=tab==='login'?'Welcome back':'Create your demo account';$('authSubheading').textContent=tab==='login'?'Use the prefilled demo details to enter the investor workspace.':'Your sample profile is prefilled so you can explore onboarding quickly.'}
function enterDashboard(isNew,msg){authenticated=true;$('loginGate').hidden=true;document.querySelector('.i-header nav').hidden=false;document.querySelector('.i-header-actions').hidden=false;$('newInvestorWelcome').hidden=!isNew;$('existingInvestorDashboard').hidden=isNew;$('existingInvestCta').hidden=isNew;showView('overview');toast(msg)}
$('demoLoginBtn').onclick=()=>{const m=$('demoLoginMobile').value.trim(),em=$('demoLoginEmail').value.trim();if(!/^\d{10}$/.test(m)||!/^\S+@\S+\.\S+$/.test(em)){toast('Enter a valid demo mobile number and email.');return}demo.mobile=m;demo.email=em;demo.folio='4821';portfolioState={value:842650,invested:710000,folioCount:2,hasFolio:true};enterDashboard(false,'Demo login successful. Welcome back.');};
$('demoRegisterBtn').onclick=()=>{demo.name=$('regName').value.trim();demo.mobile=$('regMobile').value.trim();demo.email=$('regEmail').value.trim();demo.pan=$('regPan').value.trim().toUpperCase();if(!demo.name||!/^\d{10}$/.test(demo.mobile)||!/^\S+@\S+\.\S+$/.test(demo.email)||!/^[A-Z]{5}\d{4}[A-Z]$/.test(demo.pan)){toast('Please complete the sample registration details correctly.');return}demo.folio='';portfolioState={value:0,invested:0,folioCount:0,hasFolio:false};enterDashboard(true,'Demo registration complete. Start by creating your ZBF.');};
document.querySelector('.i-header nav').hidden=true;document.querySelector('.i-header-actions').hidden=true;document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));
$('schemeMenuBtn').onclick=e=>{e.stopPropagation();$('schemeMenu').hidden=!$('schemeMenu').hidden};
document.addEventListener('click',e=>{if(!e.target.closest('.scheme-nav'))$('schemeMenu').hidden=true;});
function field(label,id,value,type='text',extra=''){return '<div class="flow-field"><label for="'+id+'">'+label+'</label><input id="'+id+'" type="'+type+'" value="'+String(value??'').replace(/&/g,'&amp;').replace(/"/g,'&quot;')+'" '+extra+'></div>'}
function select(label,id,opts,value){return '<div class="flow-field"><label for="'+id+'">'+label+'</label><select id="'+id+'">'+opts.map(o=>'<option value="'+o.replace(/"/g,'&quot;')+'" '+(o===value?'selected':'')+'>'+o+'</option>').join('')+'</select></div>'}
function options(){return '<div class="flow-options">'+schemes.map(s=>'<button type="button" class="flow-option '+(chosenScheme===s?'selected':'')+'" data-scheme-choice="'+s+'"><b>'+s+'</b><small>Illustrative demo scheme · no live NAV or order integration</small></button>').join('')+'</div>'}
function folioDetails(){const folio=demo.folio||'Not selected';const isNew=String(folio).startsWith('NEW-');return '<section class="folio-details-panel"><div class="folio-details-head"><b>Folio details</b><span>'+(isNew?'New folio · demo':'Investor folio · demo')+'</span></div><div class="folio-details-grid"><div><span>Folio number</span><b>'+folio+'</b></div><div><span>Investor name</span><b>'+demo.name+'</b></div><div><span>PAN</span><b>'+demo.pan+'</b></div><div><span>Registered mobile</span><b>'+demo.mobile+'</b></div><div><span>Email</span><b>'+demo.email+'</b></div><div><span>Registered bank</span><b>'+demo.bank+'</b></div></div></section>'}
function review(){return '<h3>Review your '+transactionType+' instruction</h3><p>Confirm the sample details below. This demo will show a success receipt but will not submit an order or payment.</p>'+folioDetails()+'<div class="flow-summary"><div><span>Investor</span><b>'+demo.name+'</b></div><div><span>Transaction</span><b>'+transactionType+'</b></div><div><span>Scheme</span><b>'+chosenScheme+'</b></div><div><span>Folio</span><b>'+demo.folio+'</b></div><div><span>Amount / instruction</span><b>₹'+Number(demo.amount||5000).toLocaleString('en-IN')+'</b></div><div><span>Bank</span><b>'+demo.bank+'</b></div></div><p style="margin-top:12px">All values are fictional. Live KYC, mandate, eligibility, payment and registrar validation are not connected.</p>'}
function openFlow(type,tx){if(!authenticated){toast('Login first to start a journey.');return}flowType=type||'existing';transactionType=tx||'Choose';if(type==='new')transactionType='ZBF';step=0;completedType='';if(transactionType==='Choose'){}else if(transactionType==='Purchase')demo.amount='25000';else if(transactionType==='SIP')demo.amount='5000';if(type==='new'&&demo.folio!=='NEW-DEMO-1001')demo.folio='NEW-DEMO-1001';$('flowFooter').classList.remove('zbf-success-footer');$('flowOverlay').hidden=false;document.body.style.overflow='hidden';renderFlow();}
function closeFlow(){$('flowOverlay').hidden=true;document.body.style.overflow='';}
$('closeFlow').onclick=closeFlow;$('flowOverlay').addEventListener('click',e=>{if(e.target===$('flowOverlay'))closeFlow()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('flowOverlay').hidden)closeFlow()});
function renderFlow(){
 const steps=stepSets[transactionType]||stepSets.Purchase;
 $('flowTitle').textContent=transactionType==='Choose'?'Choose your next step':transactionType==='ZBF'?'Create your Zero Balance Folio':transactionType==='Purchase'?'One-time investment':transactionType;
 $('flowStepLabel').textContent='Step '+(step+1)+' of '+steps.length;$('flowTime').textContent='Guided demo · '+(flowType==='new'?'New investor':'Existing investor');
 $('flowProgressBar').style.width=((step+1)/steps.length*100)+'%';$('flowStepNames').innerHTML=steps.map((s,i)=>'<span class="'+(i===step?'current':'')+'">'+s+'</span>').join('');
 $('flowBack').style.visibility=step===0?'hidden':'visible';$('flowNext').textContent=step===steps.length-1?'Review & complete':'Continue →';
 let b='';
 if(transactionType==='Choose'){
 b='<h3>How would you like to continue?</h3><p>Choose an investment using your existing folio, or create a separate Zero Balance Folio (ZBF).</p><div class="flow-options"><button type="button" class="flow-option selected" data-action-choice="Purchase"><b>Invest in a scheme</b><small>Continue with a one-time investment or SIP.</small></button><button type="button" class="flow-option" data-action-choice="ZBF"><b>Create a ZBF</b><small>Open a new folio before making your first investment.</small></button></div>';
 } else if(transactionType==='ZBF'){
 if(step===0)b='<h3>Investor details</h3><p>Confirm the investor profile and the folio associated with this Zero Balance Folio journey.</p>'+field('Folio number','txZbfFolio',demo.folio,'text','readonly')+field('Full name','txNewName',demo.name)+field('Date of birth','txDob','15/08/1995','text')+field('Mobile number','txMobile',demo.mobile,'tel')+field('Email address','txNewEmail',demo.email,'email')+field('PAN','txPan',demo.pan);
 if(step===1)b='<h3>KYC & bank details</h3><p>In production, KYC status and bank ownership must be validated with authorised services.</p>'+select('KYC status','txKyc',['KYC verified (demo)','KYC pending (demo)'],'KYC verified (demo)')+select('Bank account','txBank',['HDFC Bank · •••• 6789','ICICI Bank · •••• 4321'],demo.bank)+field('IFSC','txIfsc',demo.ifsc)+field('Address','txAddress',demo.address);
 if(step===2)b='<h3>Nominee details</h3><p>Enter nominee information for this sample folio.</p>'+field('Nominee name','txNominee',demo.nominee)+select('Relationship','txRelation',['Spouse','Parent','Child','Other'],'Spouse')+field('Nominee share (%)','txShare','100','number','min="1" max="100"');
 if(step===3)b='<h3>Review ZBF application</h3><p>Review all details before completing the demo folio creation.</p>'+folioDetails()+'<div class="flow-summary"><div><span>Investor</span><b>'+demo.name+'</b></div><div><span>PAN</span><b>'+demo.pan+'</b></div><div><span>Mobile / email</span><b>'+demo.mobile+' · '+demo.email+'</b></div><div><span>Bank</span><b>'+demo.bank+'</b></div><div><span>Nominee</span><b>'+demo.nominee+'</b></div><div><span>Folio type</span><b>Zero Balance Folio (ZBF)</b></div></div>';
 } else if(transactionType==='Purchase'||transactionType==='SIP'){
 if(step===0)b=demo.folio==='NEW-DEMO-1001'?'<h3>Your investor profile</h3><p>Your sample ZBF profile is ready. Confirm the details for your first investment.</p>'+field('Investor name','txNewName',demo.name)+field('Mobile number','txMobile',demo.mobile,'tel')+field('Email address','txNewEmail',demo.email,'email')+select('Bank account','txBank',['HDFC Bank · •••• 6789','ICICI Bank · •••• 4321'],demo.bank):'<h3>Select your folio</h3><p>Choose the sample folio to use for this investment.</p>'+select('Investor folio','txFolio',['Folio 4821 · Kishore Rathod','Folio 7390 · Kishore Rathod'],demo.folio==='7390'?'Folio 7390 · Kishore Rathod':'Folio 4821 · Kishore Rathod')+field('Registered mobile','txMobile',demo.mobile,'tel');
 if(step===1)b='<h3>Choose a scheme</h3><p>Select the scheme for your '+(transactionType==='SIP'?'monthly SIP':'one-time investment')+'.</p>'+options();
 if(step===2)b=transactionType==='SIP'?'<h3>Set up your SIP</h3>'+field('Monthly SIP amount (₹)','txAmount',demo.amount,'number','min="500"')+select('Frequency','txFrequency',['Monthly','Quarterly'],demo.frequency)+select('SIP date','txDay',['1','5','10','15','20','25'],demo.day):'<h3>Investment amount</h3>'+field('Investment amount (₹)','txAmount',demo.amount,'number','min="500"')+select('Plan','txPlan',['Direct · Growth','Regular · Growth'],'Direct · Growth');
 if(step===3)b='<h3>Bank, payment & disclosures</h3><p>Review the sample payment bank and acknowledge the scheme risk disclosure.</p>'+select('Payment bank','txBank',['HDFC Bank · •••• 6789','ICICI Bank · •••• 4321'],demo.bank)+select('Payment method','txPayment',['UPI (demo)','Net banking (demo)'],'UPI (demo)')+'<div class="flow-field"><label><input id="txDisclosure" type="checkbox" '+(demo.disclosure?'checked':'')+' style="width:auto"> I have read the scheme information and applicable risk disclosures (demo acknowledgement).</label></div>';
 if(step===4)b=review();
 } else if(transactionType==='Switch'){
 if(step===0)b='<h3>Choose source holding</h3>'+select('From scheme','txSource',schemes,demo.sourceScheme)+select('Folio','txFolio',['Folio 4821 · Kishore Rathod','Folio 7390 · Kishore Rathod'],'Folio 4821 · Kishore Rathod');
 if(step===1)b='<h3>Choose destination scheme</h3>'+options();
 if(step===2)b='<h3>Switch amount</h3>'+field('Amount to switch (₹)','txAmount','10000','number','min="1"')+select('Instruction','txSwitchType',['Amount','Full units'],'Amount');
 if(step===3)b=review();
 } else if(transactionType==='Redemption'){
 if(step===0)b='<h3>Select holding to redeem</h3>'+select('Folio / scheme','txSource',['Folio 4821 · Equity Opportunities','Folio 4821 · Short Duration','Folio 7390 · Balanced Advantage'],'Folio 4821 · Equity Opportunities');
 if(step===1)b='<h3>Redemption instruction</h3>'+select('Redeem by','txRedeemBy',['Amount (₹)','Units','All units'],'Amount (₹)')+field('Amount / units','txAmount','10000','number','min="1"');
 if(step===2)b='<h3>Payout bank details</h3>'+select('Registered payout bank','txBank',['HDFC Bank · •••• 6789','ICICI Bank · •••• 4321'],demo.bank)+field('IFSC','txIfsc',demo.ifsc);
 if(step===3)b=review();
 } else if(transactionType==='Manage SIP'){
 if(step===0)b='<h3>Select an active SIP</h3>'+select('SIP instruction','txSipSelect',['Equity Opportunities · ₹5,000 / month','Short Duration · ₹5,000 / month','Balanced Advantage · ₹5,000 / month'],'Equity Opportunities · ₹5,000 / month');
 if(step===1)b='<h3>Choose an action</h3>'+select('SIP action','txSipAction',['Modify amount','Change SIP date','Pause SIP','Resume SIP','Cancel SIP'],'Modify amount')+field('Revised amount / date','txAmount','7500','number','min="1"');
 if(step===2)b=review();
 } else {
 if(step===0)b='<h3>Choose a plan</h3>'+select('Plan type','txPlanType',['Systematic Withdrawal Plan (SWP)','Systematic Transfer Plan (STP)'],'Systematic Withdrawal Plan (SWP)')+select('Source folio','txSourceFolio',['Folio 4821','Folio 7390'],'Folio 4821');
 if(step===1)b='<h3>Set your schedule</h3>'+field('Amount per instalment (₹)','txAmount','5000','number','min="500"')+select('Frequency','txPlanFrequency',['Monthly','Quarterly'],'Monthly')+select('Start date','txStartDate',['5th of month','10th of month','15th of month'],'5th of month');
 if(step===2)b=review();
 }
 if(step===0)b=folioDetails()+b;
 $('flowBody').innerHTML=b;
 $('flowBody').querySelectorAll('[data-action-choice]').forEach(btn=>btn.onclick=()=>{transactionType=btn.dataset.actionChoice;step=0;renderFlow()});
 $('flowBody').querySelectorAll('[data-scheme-choice]').forEach(btn=>btn.onclick=()=>{chosenScheme=btn.dataset.schemeChoice;demo.destinationScheme=chosenScheme;renderFlow()});
}
function saveStep(){
 const val=id=>$(id)?.value;
 if(transactionType==='Choose')return true;
 if(transactionType==='ZBF'){
 if(step===0){demo.name=val('txNewName');demo.mobile=val('txMobile');demo.email=val('txNewEmail');demo.pan=val('txPan')?.toUpperCase();if(!demo.name||!/^\d{10}$/.test(demo.mobile)||!/^\S+@\S+\.\S+$/.test(demo.email)||!/^[A-Z]{5}\d{4}[A-Z]$/.test(demo.pan)){toast('Check name, 10-digit mobile, email and PAN format.');return false}}
 if(step===1){demo.bank=val('txBank');demo.ifsc=val('txIfsc');demo.address=val('txAddress');}
 if(step===2){demo.nominee=val('txNominee');const share=Number(val('txShare'));if(!demo.nominee||share<1||share>100){toast('Enter nominee details and a valid share from 1–100%.');return false}}
 return true;
 }
 if(transactionType==='Purchase'||transactionType==='SIP'){
 if(step===0){if(val('txFolio'))demo.folio=val('txFolio').includes('7390')?'7390':'4821';if(val('txMobile'))demo.mobile=val('txMobile');if(val('txBank'))demo.bank=val('txBank');}
 if(step===2){demo.amount=val('txAmount');if(!Number(demo.amount)||Number(demo.amount)<500){toast('Enter an amount of at least ₹500 for this demo.');return false}if(transactionType==='SIP'){demo.frequency=val('txFrequency');demo.day=val('txDay')}}
 if(step===3){demo.bank=val('txBank');demo.disclosure=$('txDisclosure')?.checked;if(!demo.disclosure){toast('Please acknowledge the scheme risk disclosure to continue.');return false}}
 } else if(transactionType==='Switch'&&step===2||transactionType==='Redemption'&&step===1||transactionType==='Manage SIP'&&step===1||transactionType==='SWP/STP'&&step===1){demo.amount=val('txAmount');if(!Number(demo.amount)||Number(demo.amount)<=0){toast('Enter a valid amount or instruction.');return false}}
 if(transactionType==='Switch'&&step===0){demo.sourceScheme=val('txSource');if(val('txFolio'))demo.folio=val('txFolio').includes('7390')?'7390':'4821';}
 if(transactionType==='Redemption'&&step===0&&val('txSource'))demo.folio=val('txSource').includes('7390')?'7390':'4821';
 if(transactionType==='SWP/STP'&&step===0&&val('txSourceFolio'))demo.folio=val('txSourceFolio').replace('Folio ','');
 if(transactionType==='Switch'&&step===1)demo.destinationScheme=chosenScheme;
 if(transactionType==='Redemption'&&step===2)demo.bank=val('txBank');
 return true;
}
function showSuccess(type){
 const ref='TRUST-DEMO-'+Date.now().toString().slice(-8);
 const zbf=type==='ZBF';
 if(zbf){demo.folio='NEW-DEMO-1001';portfolioState={value:0,invested:0,folioCount:1,hasFolio:true};refreshPortfolioState();$('newInvestorWelcome').hidden=true;$('existingInvestorDashboard').hidden=false;$('existingInvestCta').hidden=false;}
 $('flowTitle').textContent=zbf?'Your Zero Balance Folio is ready':'Transaction completed successfully';
 $('flowStepLabel').textContent='Completed';$('flowTime').textContent='Demo confirmation';$('flowProgressBar').style.width='100%';$('flowStepNames').innerHTML='<span class="current">Success</span>';
 $('flowBack').style.display='none';$('flowNext').textContent=zbf?'Yes, let’s invest in this folio →':'Back to transactions';$('flowFooter').classList.toggle('zbf-success-footer',zbf);
 $('flowBody').innerHTML='<div class="'+(zbf?'zbf-success':'')+'" style="text-align:center;padding:20px 8px"><div class="zbf-success-mark" style="width:62px;height:62px;border-radius:50%;background:#edf5ef;color:#39724f;display:grid;place-items:center;font-size:34px;margin:0 auto 16px">✓</div><h3>'+(zbf?'Your Zero Balance Folio is ready!':'Your demo '+type+' journey is complete')+'</h3><p>'+(zbf?'You’ve opened the door to your next financial goal. Would you like to make your first investment in your new folio today?':'Your sample instruction has reached the confirmation stage.')+'</p><div class="flow-summary"><div><span>Reference number</span><b>'+ref+'</b></div><div><span>Investor</span><b>'+demo.name+'</b></div><div><span>Folio</span><b>'+demo.folio+'</b></div><div><span>Transaction</span><b>'+type+'</b></div><div><span>Scheme</span><b>'+chosenScheme+'</b></div><div><span>Amount</span><b>₹'+Number(demo.amount||0).toLocaleString('en-IN')+'</b></div><div><span>Status</span><b style="color:#39724f">Demo successful</b></div></div>'+(zbf?'<div class="zbf-success-actions"><button type="button" class="invest-primary" id="zbfInvestNow">Yes, let’s invest in this folio →</button><button type="button" class="i-secondary" id="zbfLater">I’ll do this later</button></div>':'')+'<p style="font-size:9px;margin-top:14px">Prototype confirmation only. No real folio, order, mandate, redemption, switch or payment has been created or submitted.</p></div>';
}
$('flowBody').addEventListener('click',e=>{if(e.target.closest('#zbfLater')){closeFlow();completedType='';$('flowFooter').classList.remove('zbf-success-footer');showView('overview');toast('Your new folio is ready whenever you want to invest.');}if(e.target.closest('#zbfInvestNow'))$('flowNext').click();});
function finishFlow(){completedType=transactionType;showSuccess(completedType);}
$('flowNext').onclick=()=>{
 if(completedType){const wasZbf=completedType==='ZBF';$('flowBack').style.display='';closeFlow();completedType='';if(wasZbf){showView('overview');openFlow('existing','Purchase')}else showView('transactions');return}
 if(!saveStep())return;
 if(transactionType==='Choose'){transactionType='Purchase';step=0;renderFlow();return}
 const total=(stepSets[transactionType]||stepSets.Purchase).length;
 if(step<total-1){step++;renderFlow()}else finishFlow();
};
$('flowBack').onclick=()=>{if(completedType){completedType='';step=0;renderFlow();return}if(step>0){step--;renderFlow()}};
document.addEventListener('click',e=>{
 const tab=e.target.closest('[data-auth-tab]');if(tab){e.preventDefault();authTab(tab.dataset.authTab);return}
 const link=e.target.closest('[data-view-link]');if(link){e.preventDefault();showView(link.dataset.viewLink);return}
 const view=e.target.closest('[data-view]');if(view&&view.matches('[data-view]')&&e.target===view){showView(view.dataset.view);return}
 const flow=e.target.closest('[data-open-flow]');if(flow){e.preventDefault();if(flow.dataset.scheme)chosenScheme=flow.dataset.scheme;openFlow(flow.dataset.openFlow,flow.dataset.transaction||'Purchase');return}
 const nav=e.target.closest('[data-view]');if(nav&&nav.tagName==='BUTTON'){e.preventDefault();showView(nav.dataset.view);return}
});
// Bind each navigation control directly; keep delegation as a fallback for dynamically rendered controls.
document.querySelectorAll('a[data-view-link]').forEach(link=>{
 link.onclick=e=>{e.preventDefault();e.stopPropagation();showView(link.dataset.viewLink);};
});
document.querySelectorAll('button[data-view]').forEach(button=>{
 button.onclick=e=>{e.preventDefault();e.stopPropagation();showView(button.dataset.view);};
});
// Bind every transaction launcher directly so Invest / Start investment always opens the guided journey.
document.querySelectorAll('[data-open-flow]').forEach(button=>{button.setAttribute('type','button');button.onclick=e=>{e.preventDefault();e.stopPropagation();if(button.dataset.scheme)chosenScheme=button.dataset.scheme;openFlow(button.dataset.openFlow||'existing',button.dataset.transaction||'Choose');};});
document.querySelectorAll('.transaction-card').forEach((b,i)=>{b.dataset.openFlow='existing';b.dataset.transaction=['Purchase','SIP','Switch','Redemption','Manage SIP','SWP/STP'][i]||'Purchase'});
document.querySelectorAll('[data-scheme]').forEach(btn=>{if(btn.dataset.openFlow)return;btn.addEventListener('click',()=>{const d=$('detail-'+btn.dataset.scheme);if(d)d.hidden=!d.hidden})});
$('folioFilter')?.addEventListener('change',e=>{document.querySelectorAll('.detail-holding').forEach((b,i)=>{const f=i===2?'7390':'4821';b.hidden=e.target.value!=='all'&&e.target.value!==f;const d=$('detail-'+b.dataset.scheme);if(d)d.hidden=true})});
$('portfolioStartJourney').onclick=()=>{if(portfolioState.hasFolio){openFlow('existing','Purchase')}else{openFlow('new','ZBF')}};
$('profileBtn').onclick=()=>toast(demo.name+' · '+demo.email+' · Folio '+demo.folio);
$('signOutBtn').onclick=()=>{authenticated=false;closeFlow();document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));$('loginGate').hidden=false;document.querySelector('.i-header nav').hidden=true;document.querySelector('.i-header-actions').hidden=true;authTab('login');window.scrollTo({top:0,behavior:'smooth'});};
$('resetDemo').onclick=()=>{closeFlow();authenticated=false;demo.folio='4821';demo.name='Kishore Rathod';demo.amount='5000';portfolioState={value:842650,invested:710000,folioCount:2,hasFolio:true};$('loginGate').hidden=false;document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));document.querySelector('.i-header nav').hidden=true;document.querySelector('.i-header-actions').hidden=true;authTab('login');toast('Demo reset. Sign in or register to start again.');};
function money(n){return '₹'+Math.round(n).toLocaleString('en-IN')}
$('calculateSip').onclick=()=>{const p=Number($('sipCalcAmount').value),r=Number($('sipCalcRate').value)/1200,n=Number($('sipCalcYears').value)*12;if(p<=0||r<0||n<=0){toast('Enter valid calculator values.');return}const fv=r===0?p*n:p*((Math.pow(1+r,n)-1)/r)*(1+r);$('sipCalcResult').innerHTML='<small>Estimated future value</small><b>'+money(fv)+'</b><span>Invested: '+money(p*n)+' · Estimated gain: '+money(fv-p*n)+'</span>'};
$('calculateLump').onclick=()=>{const p=Number($('lumpCalcAmount').value),r=Number($('lumpCalcRate').value)/100,n=Number($('lumpCalcYears').value);if(p<=0||r<0||n<=0){toast('Enter valid calculator values.');return}const fv=p*Math.pow(1+r,n);$('lumpCalcResult').innerHTML='<small>Estimated future value</small><b>'+money(fv)+'</b><span>Invested: '+money(p)+' · Estimated gain: '+money(fv-p)+'</span>'};
})();