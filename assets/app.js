function sipCalc(){
 const p=Number(document.getElementById('sip')?.value||10000), years=Number(document.getElementById('years')?.value||15), rate=Number(document.getElementById('rate')?.value||10);
 const r=rate/1200,n=years*12, fv=r? p*((Math.pow(1+r,n)-1)/r)*(1+r):p*n;
 const out=document.getElementById('sipResult'); if(out) out.textContent='₹'+Math.round(fv).toLocaleString('en-IN');
 const invested=document.getElementById('invested'); if(invested) invested.textContent='₹'+(p*n).toLocaleString('en-IN');
}
document.addEventListener('input',e=>{if(['sip','years','rate'].includes(e.target.id))sipCalc()});
document.addEventListener('DOMContentLoaded',sipCalc);
function setGoal(name){const el=document.getElementById('goalName');if(el)el.textContent=name;document.getElementById('planner')?.scrollIntoView({behavior:'smooth'});}
const flows=[
 {bot:'Namaste! Welcome to TRUST Mutual Fund. I can help you learn, explore and access services. What would you like to do?',opts:['Explore mutual funds','Start a new investment','View my portfolio','Download account statement']},
 {bot:'Great. What would you like to understand first?',opts:['How mutual funds work','Explore fund categories','Plan a financial goal','Talk to investor support']},
 {bot:'Choose a goal to explore an illustrative plan. This is educational and not a recommendation.',opts:['Build wealth','Child education','Retirement','Buy a home']},
 {bot:'Here is a sample journey. In a live integration, authentication, folio eligibility, scheme disclosures and payment authorisation would be completed securely through approved TRUST systems.',opts:['Continue to secure investor login','Back to main menu']}
];let step=0;
function renderWA(user){const body=document.getElementById('waBody');if(!body)return;if(user){const u=document.createElement('div');u.className='bubble user';u.textContent=user;body.appendChild(u)}const b=document.createElement('div');b.className='bubble';b.textContent=flows[step].bot;body.appendChild(b);const opts=document.createElement('div');opts.className='waOptions';flows[step].opts.forEach(o=>{const btn=document.createElement('button');btn.textContent='›  '+o;btn.onclick=()=>{if(o.includes('Back')){step=0;body.innerHTML='';renderWA();return;}if(o.includes('login')){alert('Demo only: secure investor login integration is not connected.');return;}step=Math.min(step+1,flows.length-1);renderWA(o)};opts.appendChild(btn)});body.appendChild(opts);body.scrollTop=body.scrollHeight}
