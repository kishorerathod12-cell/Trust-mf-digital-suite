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


/* TRUST 360 corporate interactions and privacy-conscious prototype telemetry */
(function(){
  const $ = (id)=>document.getElementById(id);
  const money = (n)=>"₹"+Math.round(Number(n)||0).toLocaleString("en-IN");
  const compactMoney = (n)=>{
    n=Number(n)||0;
    if(n>=10000000)return "₹"+(n/10000000).toFixed(2).replace(/\.00$/,"")+" crore";
    if(n>=100000)return "₹"+(n/100000).toFixed(1).replace(/\.0$/,"")+" lakh";
    return money(n);
  };
  const logs=[];
  function trustLog(feature,action,details={}){
    const event={time:new Date().toLocaleTimeString("en-IN",{hour:"2-digit",minute:"2-digit",second:"2-digit"}),feature,action,details};
    logs.unshift(event); if(logs.length>60)logs.pop();
    console.groupCollapsed("%cTRUST 360  %c"+feature+" / "+action,"color:#c4a66b;font-weight:bold","color:#536b80");
    console.info("timestamp:",event.time); console.info("feature:",feature); console.info("action:",action); console.info("details:",details); console.groupEnd();
    renderLogs();
  }
  window.TRUSTExperienceLog={track:trustLog,getEvents:()=>logs.slice()};
  function renderLogs(){
    const count=$("logCount"),list=$("diagnosticsEvents"); if(count)count.textContent=String(logs.length);
    if(!list)return;
    if(!logs.length){list.innerHTML="<p>No interactions captured yet.</p>";return;}
    list.innerHTML=logs.slice(0,18).map(e=>'<div class="diagnostic-event"><b>'+escapeHTML(e.feature)+' / '+escapeHTML(e.action)+'</b><span>'+escapeHTML(e.time)+'</span><code>'+escapeHTML(JSON.stringify(e.details))+'</code></div>').join("");
  }
  function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
  let toastTimer;
  function toast(message){const t=$("toast");if(!t)return;t.textContent=message;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove("show"),3600);}
  function formatLarge(n){return money(n);}
  function updateGoal(){
    const amount=+$("goalAmount").value,years=+$("goalYears").value,inflation=+$("goalInflation").value;
    const monthlyRate=Math.pow(1+inflation/100,1/12)-1;
    const future=amount*Math.pow(1+inflation/100,years);
    const r=Math.pow(1+.10,1/12)-1,n=years*12;
    const sip=r?future*r/(Math.pow(1+r,n)-1)/(1+r):future/n;
    $("todayAmountLabel").textContent=compactMoney(amount);$("goalYearsLabel").textContent=years+" years";$("inflationLabel").textContent=inflation+"%";
    $("futureGoal").textContent=compactMoney(future);$("goalSip").textContent=compactMoney(sip);
    $("futureGoalCaption").textContent="Inflation assumption: "+inflation+"% per year";
  }
  const goalInfo={
    home:["A home of your own","Estimate a future home goal and consider how inflation may affect the amount you need."],
    education:["Education that opens doors","Education costs can change over time. Explore how inflation may affect your future target."],
    retirement:["A life after work","Think about your future lifestyle, expenses and the length of your retirement horizon."],
    travel:["Experiences worth remembering","Give a future experience a target amount and explore how time changes that goal."],
    wealth:["Long-term wealth creation","Explore the relationship between a long horizon, regular contributions and assumptions."]
  };
  document.querySelectorAll(".goal-option").forEach(btn=>btn.addEventListener("click",()=>{
    document.querySelectorAll(".goal-option").forEach(x=>x.classList.remove("active"));btn.classList.add("active");
    const item=goalInfo[btn.dataset.goal];$("goalTitle").textContent=item[0];$("goalDescription").textContent=item[1];
    trustLog("Goal Studio","goal_selected",{goal:btn.dataset.goal});updateGoal();
  }));
  ["goalAmount","goalYears","goalInflation"].forEach(id=>$(id)?.addEventListener("input",updateGoal));
  $("goalDetails")?.addEventListener("click",()=>{trustLog("Goal Studio","calculation_explained");toast("Future value uses the selected inflation assumption. The monthly SIP is an illustration using a hypothetical 10% annual return.");});
  $("resetGoal")?.addEventListener("click",()=>{$("goalAmount").value=5000000;$("goalYears").value=10;$("goalInflation").value=6;updateGoal();trustLog("Goal Studio","assumptions_reset");});
  updateGoal();

  function applyFundFilter(){
    const active=document.querySelector(".fund-tab.active")?.dataset.filter||"all",q=($("fundSearch")?.value||"").trim().toLowerCase();let shown=0;
    document.querySelectorAll(".fund-card").forEach(card=>{const category=active==="all"||card.dataset.category===active;const search=!q||(card.dataset.search+" "+card.textContent).toLowerCase().includes(q);card.hidden=!(category&&search);if(!card.hidden)shown++;});
    $("fundEmpty").hidden=shown!==0;
  }
  document.querySelectorAll(".fund-tab").forEach(btn=>btn.addEventListener("click",()=>{
    document.querySelectorAll(".fund-tab").forEach(x=>{x.classList.toggle("active",x===btn);x.setAttribute("aria-selected",x===btn?"true":"false");});
    applyFundFilter();trustLog("Fund Explorer","category_filter",{category:btn.dataset.filter});
  }));
  $("fundSearch")?.addEventListener("input",()=>{applyFundFilter();});
  $("fundSearch")?.addEventListener("change",()=>trustLog("Fund Explorer","search_submitted",{query_length:$("fundSearch").value.length}));
  document.querySelectorAll("[data-learn]").forEach(btn=>btn.addEventListener("click",()=>{trustLog("Fund Explorer","category_education_opened",{category:btn.dataset.learn});toast("Fund education preview: review the scheme objective, asset allocation, riskometer, costs and scheme documents before investing.");}));

  const toolConfigs={
    sip:{number:"01",title:"Systematic Investment Plan",desc:"See how a regular monthly contribution could accumulate over time under an assumed rate.",primary:"Monthly investment",min:500,max:100000,step:500,value:5000,secondary:"Investment period",years:10,rate:10,rateLabel:"Assumed annual return",result:"ESTIMATED FUTURE VALUE",invested:"TOTAL INVESTED",gain:"ILLUSTRATIVE GROWTH"},
    lumpsum:{number:"02",title:"Lumpsum investment",desc:"Explore how a one-time investment may grow over a selected period under an assumed rate.",primary:"One-time investment",min:5000,max:10000000,step:5000,value:100000,secondary:"Investment period",years:10,rate:10,rateLabel:"Assumed annual return",result:"ESTIMATED FUTURE VALUE",invested:"INITIAL INVESTMENT",gain:"ILLUSTRATIVE GROWTH"},
    stepup:{number:"03",title:"Step-up SIP",desc:"Illustrate a monthly SIP that increases by 10% at the beginning of each year.",primary:"Starting monthly SIP",min:500,max:100000,step:500,value:5000,secondary:"Investment period",years:10,rate:10,rateLabel:"Assumed annual return",result:"ESTIMATED FUTURE VALUE",invested:"TOTAL CONTRIBUTIONS",gain:"ILLUSTRATIVE GROWTH"},
    inflation:{number:"04",title:"Inflation impact",desc:"Understand how much a current expense could cost in the future if prices rise every year.",primary:"Current expense / goal",min:1000,max:10000000,step:1000,value:100000,secondary:"Time horizon",years:10,rate:6,rateLabel:"Assumed annual inflation",result:"ESTIMATED FUTURE COST",invested:"CURRENT COST",gain:"INCREASE DUE TO INFLATION"}
  };
  let currentTool="sip";
  function setRange(id,min,max,step,value){const el=$(id);el.min=min;el.max=max;el.step=step;el.value=value;}
  function updateTool(){
    const c=toolConfigs[currentTool],p=+$("toolPrimary").value,y=+$("toolSecondary").value,rate=+$("toolRate").value;
    $("toolPrimaryValue").textContent=compactMoney(p);$("toolSecondaryValue").textContent=y+" years";$("toolRateValue").textContent=rate+"%";
    let fv=0,invested=0;
    if(currentTool==="sip"){const r=Math.pow(1+rate/100,1/12)-1,n=y*12;fv=r?p*(Math.pow(1+r,n)-1)/r*(1+r):p*n;invested=p*n;}
    if(currentTool==="lumpsum"){fv=p*Math.pow(1+rate/100,y);invested=p;}
    if(currentTool==="stepup"){let balance=0;for(let yr=0;yr<y;yr++){const monthly=p*Math.pow(1.10,yr),r=Math.pow(1+rate/100,1/12)-1;for(let m=0;m<12;m++){balance=balance*(1+r)+monthly;invested+=monthly;}}fv=balance;}
    if(currentTool==="inflation"){fv=p*Math.pow(1+rate/100,y);invested=p;}
    $("toolResult").textContent=compactMoney(fv);$("toolInvested").textContent=compactMoney(invested);$("toolGain").textContent=compactMoney(Math.max(0,fv-invested));
    $("toolResultLabel").textContent=c.result;$("toolInvestedLabel").textContent=c.invested;$("toolGainLabel").textContent=c.gain;
  }
  function selectTool(name){
    currentTool=name;const c=toolConfigs[name];
    document.querySelectorAll(".tool-choice").forEach(b=>b.classList.toggle("active",b.dataset.tool===name));
    $("toolNumber").textContent=c.number;$("toolTitle").textContent=c.title;$("toolDesc").textContent=c.desc;
    $("toolPrimaryLabel").innerHTML=c.primary+' <b id="toolPrimaryValue"></b>';$("toolSecondaryLabel").innerHTML=c.secondary+' <b id="toolSecondaryValue"></b>';$("toolRateLabel").innerHTML=c.rateLabel+' <b id="toolRateValue"></b>';
    setRange("toolPrimary",c.min,c.max,c.step,c.value);setRange("toolSecondary",1,35,1,c.years);setRange("toolRate",name==="inflation"?1:1,name==="inflation"?12:15,1,c.rate);
    $("toolRateWrap").hidden=false;$("toolDisclaimer").textContent=name==="inflation"?"Inflation is uncertain and varies by category and location. This is a simplified illustration, not a forecast.":"This calculator is for illustration only. Returns are not guaranteed and actual outcomes may differ. It does not account for taxes, loads or scheme expenses.";
    updateTool();trustLog("Calculators","calculator_selected",{calculator:name});
  }
  document.querySelectorAll(".tool-choice").forEach(b=>b.addEventListener("click",()=>selectTool(b.dataset.tool)));
  ["toolPrimary","toolSecondary","toolRate"].forEach(id=>$(id)?.addEventListener("input",updateTool));
  selectTool("sip");

  const questions=[
    {q:"When do you expect to need this money?",opts:["Within the next 2 years","In 2 to 5 years","In 5 to 10 years","More than 10 years from now"]},
    {q:"How would you feel if your investment value temporarily fell?",opts:["I would be very uncomfortable","I would be concerned and review my plan","I could tolerate some fluctuations","I understand markets fluctuate and can stay invested"]},
    {q:"What is the main purpose of this investment?",opts:["Preserve capital / near-term need","A balance of stability and growth","Long-term wealth creation","A long-term goal with flexibility"]},
    {q:"How familiar are you with market-linked investments?",opts:["Not familiar yet","I understand the basics","I have some investing experience","I understand volatility and investment risk"] }
  ];
  let quizIndex=0,quizScores=[];
  function renderQuiz(){
    $("quizStep").textContent="QUESTION "+(quizIndex+1)+" OF "+questions.length;$("quizProgress").style.width=((quizIndex+1)/questions.length*100)+"%";
    $("quizQuestion").textContent=questions[quizIndex].q;$("quizOptions").innerHTML="";
    questions[quizIndex].opts.forEach((opt,i)=>{const b=document.createElement("button");b.type="button";b.textContent=opt;b.addEventListener("click",()=>{quizScores.push(i+1);trustLog("Risk Perspective","answer_selected",{question:quizIndex+1,choice:i+1});if(quizIndex<questions.length-1){quizIndex++;renderQuiz();}else showQuizResult();});$("quizOptions").appendChild(b);});
    $("quizHint").textContent="Choose the answer that feels closest to your situation.";$("quizRestart").hidden=true;$("quizResult").hidden=true;$("quizOptions").hidden=false;
  }
  function showQuizResult(){
    const score=quizScores.reduce((a,b)=>a+b,0),avg=score/questions.length;let title,desc;
    if(avg<1.8){title="More cautious starting point";desc="Your answers suggest a preference for lower volatility or shorter horizons. Learn about liquidity, capital risk and the characteristics of different asset classes.";}
    else if(avg<2.7){title="Balanced perspective";desc="Your answers suggest a mix of growth interest and caution. Learn how asset allocation, time horizon and risk capacity interact.";}
    else if(avg<3.5){title="Growth-oriented perspective";desc="Your answers suggest comfort with some market movement and a longer horizon. Learn about equity exposure, diversification and drawdowns.";}
    else{title="Higher tolerance for volatility";desc="Your answers suggest a greater comfort with uncertainty. Remember that risk capacity, financial circumstances and goals matter as much as willingness to take risk.";}
    $("quizOptions").hidden=true;$("quizQuestion").textContent="Your indicative learning summary";$("quizResult").hidden=false;$("quizResult").innerHTML="<b>"+title+"</b><p>"+desc+" This short prototype questionnaire is not a validated risk profiler and does not recommend a scheme or asset allocation.</p>";
    $("quizHint").textContent="You can revisit your answers at any time.";$("quizRestart").hidden=false;trustLog("Risk Perspective","questionnaire_completed",{indicative_band:title});
  }
  $("quizRestart")?.addEventListener("click",()=>{quizIndex=0;quizScores=[];renderQuiz();trustLog("Risk Perspective","questionnaire_restarted");});
  renderQuiz();

  const lessons={
    starter:["Mutual fund starter guide","A mutual fund pools money from investors and invests according to a stated objective. Before investing, understand the scheme objective, asset allocation, risks, costs, liquidity and applicable documents."],
    basics:["Mutual fund fundamentals","A mutual fund is a trust that pools money from investors and invests in securities according to a scheme mandate. NAV represents per-unit value; it changes with the value of the scheme's portfolio and liabilities."],
    sip:["Understanding SIPs","A Systematic Investment Plan is a method of investing a fixed amount at regular intervals. It supports investing discipline, but does not assure profit or protect against loss."],
    risk:["Risk, return and time horizon","Market-linked investments carry different risks. Equity values can be volatile; debt schemes carry credit and interest-rate risks. Time horizon alone does not remove investment risk."],
    diversification:["Asset allocation & diversification","Asset allocation is the mix of asset classes in a portfolio. Diversification can reduce concentration risk, but cannot eliminate market risk or assure returns."],
    documents:["How to read scheme documents","Read the Scheme Information Document, Key Information Memorandum and Statement of Additional Information. Review the investment objective, asset allocation, risk factors, expenses, exit load and benchmark."],
    process:["Why a process matters more than a forecast","A repeatable investment process can help investors stay focused on goals, risk and diversification instead of reacting to every short-term market movement."],
    volatility:["Making sense of market volatility","Market prices move as information, expectations and liquidity change. Volatility is part of investing; understand your time horizon and risk capacity before making decisions."],
    consistency:["The value of staying consistent","Regular investing can build a habit, but it does not assure returns. Review your goals and portfolio periodically rather than reacting to every market movement."]
  };
  document.querySelectorAll("[data-lesson]").forEach(btn=>btn.addEventListener("click",()=>{const item=lessons[btn.dataset.lesson];if(item){trustLog("Learning Academy","lesson_opened",{lesson:btn.dataset.lesson});toast(item[0]+": "+item[1]);}}));
  document.querySelectorAll("[data-article]").forEach(btn=>btn.addEventListener("click",()=>{const item=lessons[btn.dataset.article];if(item){trustLog("Insights","article_preview_opened",{article:btn.dataset.article});toast(item[0]+": "+item[1]);}}));
  document.querySelectorAll("[data-service]").forEach(a=>a.addEventListener("click",()=>{const key=a.dataset.service;const labels={nav:"NAV & IDCW",factsheet:"Factsheets and portfolio disclosures",ter:"Total expense ratio",forms:"Forms and downloads",help:"Help and grievance redressal"};$("serviceMessage").textContent=labels[key]+" will connect to TRUST's verified disclosure or service endpoint in the production implementation. No live data is displayed in this prototype.";trustLog("Investor Information","service_selected",{service:key});}));
  document.querySelectorAll("[data-doc]").forEach(a=>a.addEventListener("click",e=>{e.preventDefault();$("serviceMessage").textContent=a.dataset.doc+": this document link is a placeholder until the official TRUST-approved document repository is connected.";trustLog("Disclosure Centre","document_category_selected",{document:a.dataset.doc});}));
  $("mobileMenu")?.addEventListener("click",()=>{const nav=$("corpLinks"),open=nav.classList.toggle("open");$("mobileMenu").setAttribute("aria-expanded",String(open));trustLog("Navigation","mobile_menu_toggled",{open});});
  document.querySelectorAll(".corp-links a").forEach(a=>a.addEventListener("click",()=>{$("corpLinks").classList.remove("open");$("mobileMenu")?.setAttribute("aria-expanded","false");trustLog("Navigation","section_opened",{section:a.getAttribute("href")});}));
  document.querySelectorAll('a[href^="#"]').forEach(a=>{if(!a.dataset.service&&!a.dataset.doc)a.addEventListener("click",()=>{const target=a.getAttribute("href");if(target&&target.length>1)trustLog("Navigation","anchor_navigation",{target});});});
  $("openDiagnostics")?.addEventListener("click",()=>{$("diagnosticsPanel").hidden=false;renderLogs();trustLog("Experience Diagnostics","panel_opened");});
  $("closeDiagnostics")?.addEventListener("click",()=>{$("diagnosticsPanel").hidden=true;trustLog("Experience Diagnostics","panel_closed");});
  $("clearLogs")?.addEventListener("click",()=>{logs.length=0;renderLogs();console.info("[TRUST 360] Local interaction log cleared.");});
  trustLog("Corporate Website","experience_initialized",{version:"2.0",mode:"prototype",privacy:"no personal data captured"});
})();


/* FAQ interaction telemetry — content remains plain educational guidance */
document.querySelectorAll(".faq-list details").forEach((item,index)=>{
  item.addEventListener("toggle",()=>{if(item.open&&window.TRUSTExperienceLog)window.TRUSTExperienceLog.track("Investor FAQs","answer_expanded",{question:index+1});});
});
