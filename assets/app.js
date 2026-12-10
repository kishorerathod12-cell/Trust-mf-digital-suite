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
  const categoryNotes={
    equity:["Equity funds","Equity schemes invest in shares and equity-related instruments. Their values can be affected by company performance, valuations, market sentiment, liquidity and economic conditions.",["Review the scheme's market-cap allocation and investment strategy.","Understand the riskometer, concentration and sector exposure.","Consider volatility and whether the investment horizon fits your goal."]],
    debt:["Debt funds","Debt schemes invest in fixed-income and money-market instruments. They can be affected by interest-rate changes, credit events, liquidity conditions and portfolio duration.",["Review credit quality and issuer concentration.","Understand modified duration and interest-rate sensitivity.","Check maturity profile, liquidity and exit-load terms."]],
    hybrid:["Hybrid funds","Hybrid schemes combine asset classes in the proportions and manner set out in the scheme mandate. Allocation may be fixed or dynamic.",["Review the scheme's asset-allocation range and rebalancing process.","Understand equity, debt and derivative exposures.","Check how the riskometer and portfolio mix may change."]],
    passive:["Index funds & ETFs","Passive schemes seek to track an index. Returns can differ from the index because of tracking difference, expenses, cash holdings and implementation.",["Review the benchmark index and its methodology.","Compare tracking difference and total expense ratio using current official data.","Understand ETF trading, liquidity and demat requirements where applicable."]],
    solution:["Solution-oriented funds","These schemes are designed around specified long-term objectives and may have lock-in or other conditions defined in their documents.",["Read the scheme objective and lock-in conditions.","Understand the underlying asset allocation and risk.","Check whether the time horizon fits the stated objective."]],
    elss:["ELSS / tax-saving funds","Equity-linked savings schemes have a statutory three-year lock-in for each investment and tax treatment that depends on prevailing law and an investor's tax regime.",["Understand the three-year lock-in for each instalment.","Review equity risk and the scheme's investment strategy.","Confirm current tax rules with a qualified tax professional."]],
    overnight:["Overnight funds","Overnight schemes invest in overnight securities with one-day maturity. Short maturity does not mean zero risk; credit, counterparty and operational risks remain.",["Review portfolio counterparties and credit exposure.","Understand the scheme's liquidity and redemption terms.","Do not assume returns or capital are guaranteed."]],
    liquid:["Liquid funds","Liquid schemes invest in short-maturity debt and money-market instruments. They may be used for short-term cash management, but are not bank deposits.",["Review credit quality and issuer concentration.","Understand liquidity and redemption cut-off rules.","Check exit load, expenses and applicable tax treatment."]],
    shortdebt:["Short-term debt funds","Shorter-duration debt strategies may have lower interest-rate sensitivity than longer-duration strategies, but credit and liquidity risks remain.",["Review portfolio duration and maturity profile.","Check credit quality and issuer concentration.","Understand the potential impact of interest-rate and credit events."]],
    longdebt:["Long-term debt funds","Longer-duration debt strategies can be more sensitive to changes in market interest rates. Credit and liquidity risks also apply.",["Review modified duration and maturity profile.","Understand how interest-rate changes can affect NAV.","Check credit quality, concentration and exit-load terms."]]
  };
  document.querySelectorAll("[data-learn]").forEach(btn=>btn.addEventListener("click",()=>{const d=categoryNotes[btn.dataset.learn];if(!d)return;$("fundDetailTitle").textContent=d[0];$("fundDetailBody").textContent=d[1];$("fundDetailChecks").innerHTML=d[2].map((x,i)=>"<div><b>What to review 0"+(i+1)+"</b><span>"+x+"</span></div>").join("");$("fundDetailPanel").hidden=false;$("fundDetailPanel").scrollIntoView({behavior:"smooth",block:"nearest"});trustLog("Fund Explorer","category_education_opened",{category:btn.dataset.learn});}));
  $("closeFundDetail")?.addEventListener("click",()=>{$("fundDetailPanel").hidden=true;trustLog("Fund Explorer","category_detail_closed");});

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

  const readerItems={
    starter:{category:"TRUST LEARNING ACADEMY",title:"Your mutual fund starter guide",intro:"A mutual fund is a way to participate in a professionally managed pool of investments. Start by understanding what you own, how it is valued and what risks you are taking.",sections:[["How a mutual fund works","Investors contribute money to a scheme and receive units. The scheme invests according to its stated investment objective and asset-allocation mandate. The value of each unit is reflected in the Net Asset Value (NAV), which changes as the underlying portfolio and liabilities change."],["What to understand before investing","Understand the scheme category, investment objective, asset allocation, benchmark, riskometer, costs, liquidity and applicable tax treatment. A scheme name alone does not explain all of its risks."],["Where to find reliable information","Use the Scheme Information Document (SID), Key Information Memorandum (KIM), Statement of Additional Information (SAI), latest factsheet and portfolio disclosures. Check that you are reading the correct plan and option."]],takeaways:["Know your goal and time horizon.","Read the scheme documents and riskometer.","Returns are not guaranteed; mutual fund investments are subject to market risks."],link:"#fund-explorer",linkLabel:"Explore fund categories"},
    basics:{category:"LEARNING MODULE / 01",title:"Mutual fund fundamentals",intro:"Learn the language of mutual funds so that scheme information becomes easier to evaluate.",sections:[["NAV and units","NAV is the per-unit value of a scheme after accounting for assets and liabilities. The number of units allotted depends on the applicable NAV and transaction rules."],["AMC, trustee and fund manager","The asset management company manages scheme operations and investments under the applicable framework. The trustee oversees the mutual fund and protects unitholder interests. The fund manager implements the scheme's investment strategy."],["Plans and options","Direct and Regular plans differ in distribution arrangements and expenses. Growth and IDCW options have different cash-flow and reinvestment characteristics. Review the scheme documents for the exact terms."]],takeaways:["NAV is not a measure of whether a fund is cheap or expensive.","Compare the same plan and option when reviewing NAV.","Read the SID and KIM before investing."],link:"#scheme-lab",linkLabel:"Explore TRUST schemes"},
    sip:{category:"LEARNING MODULE / 02",title:"Understanding SIPs",intro:"A Systematic Investment Plan is a method of investing a fixed amount at regular intervals. It is a way to invest, not a separate type of mutual fund.",sections:[["How an SIP works","An SIP instructs an investor to contribute a specified amount at a chosen frequency. Units are allotted based on the applicable NAV and transaction rules on each instalment date."],["Rupee-cost averaging","When prices are lower, a fixed contribution may buy more units; when prices are higher, it may buy fewer. This does not assure a profit or protect against loss."],["Discipline and review","An SIP can support a regular investing habit. It does not remove market risk, guarantee returns or ensure that a goal will be met. Review the goal, scheme and contribution amount as circumstances change."]],takeaways:["SIP is a contribution method, not a return guarantee.","Choose the amount and frequency based on cash flow.","Understand the scheme's risk and investment objective."],link:"#tools",linkLabel:"Try the SIP calculator"},
    risk:{category:"LEARNING MODULE / 03",title:"Risk, return and time horizon",intro:"Every investment involves trade-offs. Understand the risks that can affect the value of a mutual fund scheme.",sections:[["Equity and market risk","Equity schemes are exposed to share-price movements, company performance, valuations, liquidity and broader market conditions. Values can fall, sometimes sharply."],["Debt and credit risk","Debt schemes can be affected by changes in interest rates, issuer credit quality, spreads, liquidity and reinvestment conditions."],["Riskometer and suitability","The riskometer is a scheme-level risk indicator. It does not determine whether a scheme is suitable for every investor. Consider financial capacity, liquidity needs, goals and ability to bear losses."]],takeaways:["Longer horizons do not eliminate investment risk.","A scheme's riskometer is not a personal risk score.","Past performance may not be sustained in future."],link:"#risk-check",linkLabel:"Explore your risk perspective"},
    diversification:{category:"LEARNING MODULE / 04",title:"Asset allocation and diversification",intro:"A portfolio's mix of asset classes and underlying holdings can influence its risk characteristics.",sections:[["Asset allocation","Asset allocation describes how investments are distributed across asset classes such as equity, debt and cash. The right mix depends on objectives, risk capacity, liquidity needs and constraints."],["Diversification","Diversification spreads exposure across holdings, sectors, issuers or asset classes. It can reduce concentration risk, but cannot eliminate market risk or guarantee positive returns."],["Rebalancing","A portfolio's weights can drift as markets move. Rebalancing is a process of bringing exposures back towards a chosen allocation, subject to costs, taxes and suitability."]],takeaways:["Diversification is not a guarantee against loss.","Understand what drives each asset class.","Review allocation when goals or circumstances change."],link:"#allocation-lab",linkLabel:"Try the allocation playground"},
    documents:{category:"LEARNING MODULE / 05",title:"How to read scheme documents",intro:"Official scheme documents explain what a scheme can do, what risks it carries and what investors should review.",sections:[["Scheme Information Document (SID)","The SID describes the scheme objective, asset allocation, investment strategy, risk factors, benchmark, expenses, loads and other important terms."],["Key Information Memorandum (KIM) and SAI","The KIM provides a concise summary of key scheme information. The SAI contains common information about the mutual fund, AMC, trustees and service providers."],["Factsheets and disclosures","Factsheets and portfolio disclosures provide dated information about holdings, performance, risk measures and other scheme characteristics. Check the reporting date and compare like with like."]],takeaways:["Check the date and version of every document.","Review benchmark, riskometer, expenses and exit load.","Use official AMC and regulatory sources."],link:"#investor-services",linkLabel:"Open investor information"},
    process:{category:"TRUST INSIGHTS / INVESTING PRINCIPLES",title:"Why a process matters more than a forecast",intro:"A repeatable decision process can help investors stay focused on goals, risk and diversification rather than short-term predictions.",sections:[["Start with the purpose","A clear goal and time horizon help frame the questions an investor needs to answer. They do not predict market outcomes."],["Understand the exposure","Look through the scheme category to the portfolio, investment strategy, benchmark, riskometer, costs and liquidity terms."],["Review without reacting to every headline","A review process should consider material changes in goals, financial circumstances, scheme mandate and portfolio risks. Short-term market noise alone may not justify a change."]],takeaways:["Use a written goal and review process.","Understand the underlying portfolio, not just the label.","Avoid treating forecasts as certainties."],link:"#journey-builder",linkLabel:"Build your investor checklist"},
    volatility:{category:"TRUST INSIGHTS / MARKET BASICS",title:"Making sense of market volatility",intro:"Market prices move as expectations, liquidity, earnings, interest rates and new information change.",sections:[["Volatility is not the same as permanent loss","Short-term price changes are part of market investing. However, a decline can become a lasting loss, and investors should understand the underlying risk rather than assume recovery."],["Look at the source of risk","Equity valuations, issuer credit, interest rates, liquidity and concentration can affect schemes in different ways."],["Keep the goal in view","An investor's liquidity needs and ability to withstand losses matter. A long time horizon does not make an unsuitable investment suitable."]],takeaways:["Expect market-linked values to move.","Understand the source and scale of risk.","Do not assume past recovery patterns will repeat."],link:"#risk-check",linkLabel:"Understand risk"},
    consistency:{category:"TRUST INSIGHTS / INVESTOR BEHAVIOUR",title:"The value of staying consistent",intro:"Consistency is about following a considered process, not ignoring new information or holding every investment forever.",sections:[["Build a sustainable habit","Regular contributions should fit cash flow and emergency needs. Avoid committing money that may be needed for near-term expenses."],["Review with a purpose","Review goals, allocation, costs, scheme changes and risk. Avoid changing plans solely because of short-term market movements."],["Allow for changing circumstances","Life events, income changes, time horizon and liquidity needs can affect a plan. A review should reflect those changes."]],takeaways:["Keep contributions affordable and sustainable.","Review the scheme and goal periodically.","Consistency does not guarantee returns."],link:"#goal-studio",linkLabel:"Revisit Goal Studio"}
  };
  let readerReturnFocus=null;
  function closeReader(){const modal=$("readerModal");if(!modal||modal.hidden)return;modal.hidden=true;document.body.style.overflow="";readerReturnFocus?.focus?.();track("Content Reader","reader_closed");}
  function openReader(key,source,trigger){
    const d=readerItems[key];if(!d)return;readerReturnFocus=trigger;$("readerCategory").textContent=d.category;$("readerTitle").textContent=d.title;$("readerIntro").textContent=d.intro;
    $("readerBody").innerHTML=d.sections.map(x=>"<h3>"+escapeHTML(x[0])+"</h3><p>"+escapeHTML(x[1])+"</p>").join("");
    $("readerTakeaways").innerHTML=d.takeaways.map(x=>"<li>"+escapeHTML(x)+"</li>").join("");$("readerLink").href=d.link;$("readerLink").textContent=d.linkLabel+" ↗";$("readerModal").hidden=false;document.body.style.overflow="hidden";$("readerClose").focus();track(source,"content_opened",{content:key});
  }
  document.querySelectorAll("[data-lesson]").forEach(btn=>btn.addEventListener("click",()=>openReader(btn.dataset.lesson,"Learning Academy",btn)));
  document.querySelectorAll("[data-article]").forEach(btn=>btn.addEventListener("click",()=>openReader(btn.dataset.article,"Insights",btn)));
  $("readerClose")?.addEventListener("click",closeReader);$("readerBackdrop")?.addEventListener("click",closeReader);$("readerLink")?.addEventListener("click",closeReader);
  document.addEventListener("keydown",e=>{if($("readerModal")&&!$("readerModal").hidden){if(e.key==="Escape")closeReader();if(e.key==="Tab"){const items=[...$("readerModal").querySelectorAll('a[href],button:not([disabled])')];if(!items.length)return;const first=items[0],last=items[items.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}}});
  const serviceLinks={
    nav:{label:"Current NAV, historical NAV and latest dividend",url:"https://www.trustmf.com/navs"},
    factsheet:{label:"Official factsheets, portfolio reports and disclosures",url:"https://www.trustmf.com/disclosures"},
    ter:{label:"Total expense ratio and statutory disclosures",url:"https://www.trustmf.com/disclosures"},
    forms:{label:"Official forms and investor documents",url:"https://www.trustmf.com/downloads/"},
    help:{label:"Investor service contact and grievance support",url:"https://www.trustmf.com/contact-us"}
  };
  document.querySelectorAll("[data-service]").forEach(a=>{const d=serviceLinks[a.dataset.service];if(d){a.href=d.url;a.target="_blank";a.rel="noopener";}a.addEventListener("click",()=>{if(!d)return;$("serviceMessage").innerHTML=escapeHTML(d.label)+' — <a href="'+d.url+'" target="_blank" rel="noopener">Open official TRUST source ↗</a>';trustLog("Investor Information","service_selected",{service:a.dataset.service});});});
  const documentLinks={
    "SID / KIM / SAI":"https://www.trustmf.com/downloads/",
    "Investor charter":"https://www.trustmf.com/trustmfsys/wp-content/uploads/2024/03/Investor_Charter.pdf",
    "Riskometer and disclosures":"https://www.trustmf.com/disclosures",
    "Unclaimed dividend / redemption":"https://www.trustmf.com/disclosures"
  };
  document.querySelectorAll("[data-doc]").forEach(a=>{const url=documentLinks[a.dataset.doc];if(url){a.href=url;a.target="_blank";a.rel="noopener";}a.addEventListener("click",()=>{if(!url)return;$("serviceMessage").innerHTML=escapeHTML(a.dataset.doc)+' — <a href="'+url+'" target="_blank" rel="noopener">Open official TRUST document ↗</a>';trustLog("Disclosure Centre","document_category_selected",{document:a.dataset.doc});});});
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


/* TRUST 360 — Scheme Explorer and advanced planning calculators */
(function(){
 const $=id=>document.getElementById(id);
 const track=(feature,action,details={})=>window.TRUSTExperienceLog?.track(feature,action,details);
 const rupees=n=>{n=Number(n)||0;return (n<0?"-":"")+"₹"+Math.round(Math.abs(n)).toLocaleString("en-IN");};
 const short=n=>{n=Number(n)||0;const sign=n<0?"-":"";n=Math.abs(n);if(n>=10000000)return sign+"₹"+(n/10000000).toFixed(2)+" Cr";if(n>=100000)return sign+"₹"+(n/100000).toFixed(2)+" L";return rupees(sign?-n:n);};
 const escape=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 const profiles={
  flexi:{name:"TRUSTMF Flexi Cap Fund",category:"Equity · Flexi Cap",risk:"Very High",directNav:"₹13.59",regularNav:"₹13.02",aum:"₹1,020.18 Cr",aumCr:1020.18,min:"₹1,000",objective:"Dynamic equity exposure across large, mid and small-cap stocks."},
  mid:{name:"TRUSTMF Mid Cap Fund",category:"Equity · Mid Cap",risk:"Very High",directNav:"₹12.42",regularNav:"₹12.27",aum:"₹728.05 Cr",aumCr:728.05,min:"₹1,000",objective:"Equity exposure focused on mid-cap companies."},
  small:{name:"TRUSTMF Small Cap Fund",category:"Equity · Small Cap",risk:"Very High",directNav:"₹14.19",regularNav:"₹13.72",aum:"₹3,981.13 Cr",aumCr:3981.13,min:"₹1,000",objective:"Equity exposure focused on small-cap companies."},
  multi:{name:"TRUSTMF Multi Cap Fund",category:"Equity · Multi Cap",risk:"Very High",directNav:"₹12.55",regularNav:"₹12.25",aum:"₹972.86 Cr",aumCr:972.86,min:"₹1,000",objective:"Equity exposure across market capitalisations."},
  largemid:{name:"TRUSTMF Large & Mid Cap Fund",category:"Equity · Large & Mid Cap",risk:"Very High",directNav:"₹10.64",regularNav:"₹10.57",aum:"₹459.30 Cr",aumCr:459.3,min:"₹1,000",objective:"Equity exposure across large and mid-cap companies."},
  arbitrage:{name:"TRUSTMF Arbitrage Fund",category:"Hybrid · Arbitrage",risk:"Low",directNav:"₹10.8174",regularNav:"₹10.7101",aum:"₹158.55 Cr",aumCr:158.55,min:"₹1,000",objective:"Arbitrage-oriented hybrid strategy."},
  corporate:{name:"TRUSTMF Corporate Bond Fund",category:"Debt · Corporate Bond",risk:"Low to Moderate",directNav:"₹1,283.6243",regularNav:"₹1,264.0326",aum:"₹100.78 Cr",aumCr:100.78,min:"₹1,000",objective:"Debt exposure in corporate bonds."},
  short:{name:"TRUSTMF Short Term Fund",category:"Debt · Short Term",risk:"Low to Moderate",directNav:"₹1,372.6932",regularNav:"₹1,336.6851",aum:"₹104.29 Cr",aumCr:104.29,min:"₹1,000",objective:"Short-term debt and money-market instruments."},
  money:{name:"TRUSTMF Money Market Fund",category:"Debt · Money Market",risk:"Low to Moderate",directNav:"₹1,340.035",regularNav:"₹1,327.6405",aum:"₹259.27 Cr",aumCr:259.27,min:"₹1,000",objective:"Money-market instrument exposure."},
  liquid:{name:"TRUSTMF Liquid Fund",category:"Debt · Liquid",risk:"Low to Moderate",directNav:"₹1,393.6618",regularNav:"₹1,381.862",aum:"₹1,224.77 Cr",aumCr:1224.77,min:"₹1,000",objective:"Short-maturity debt and money-market instruments."},
  overnight:{name:"TRUSTMF Overnight Fund",category:"Debt · Overnight",risk:"Low",directNav:"₹1,318.3501",regularNav:"₹1,315.0936",aum:"₹29.36 Cr",aumCr:29.36,min:"₹1,000",objective:"Overnight securities with one-business-day maturity."}
 };
 function filterProfiles(){
  const q=($("schemeSearch")?.value||"").trim().toLowerCase(),cat=$("schemeCategory")?.value||"all",risk=$("schemeRisk")?.value||"all";let count=0;
  document.querySelectorAll(".scheme-card").forEach(card=>{const p=profiles[card.dataset.scheme],ok=(cat==="all"||card.dataset.category===cat)&&(risk==="all"||card.dataset.risk===risk)&&(!q||(card.dataset.search+" "+p.name+" "+p.objective).toLowerCase().includes(q));card.hidden=!ok;if(ok)count++;});
  $("schemeCount").textContent=count+" scheme"+(count===1?"":"s")+" shown";$("schemeEmpty").hidden=count!==0;renderAumChart();
 }
 function renderAumChart(){
  const visible=[...document.querySelectorAll(".scheme-card:not([hidden])")].map(card=>profiles[card.dataset.scheme]).filter(Boolean).sort((a,b)=>b.aumCr-a.aumCr);
  const total=visible.reduce((sum,p)=>sum+p.aumCr,0),max=Math.max(1,...visible.map(p=>p.aumCr));
  $("schemeAumTotal").textContent="₹"+total.toLocaleString("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2})+" Cr";
  $("schemeAumChart").innerHTML=visible.map(p=>{const width=p.aumCr/max*100,share=total?p.aumCr/total*100:0;return '<div class="aum-row"><div class="aum-row-head"><span>'+escape(p.name)+'</span><b>₹'+p.aumCr.toFixed(2)+' Cr</b></div><div class="aum-track"><i style="width:'+width.toFixed(2)+'%"></i></div><div class="aum-row-foot">'+share.toFixed(2)+'% of selected AUM</div></div>';}).join("");
 }
 ["schemeSearch","schemeCategory","schemeRisk"].forEach(id=>$(id)?.addEventListener(id==="schemeSearch"?"input":"change",()=>{filterProfiles();track("Scheme Explorer","filters_changed",{category:$("schemeCategory").value,risk:$("schemeRisk").value,query_length:$("schemeSearch").value.length});}));
 filterProfiles();
 const selected=()=>[...document.querySelectorAll(".compare-check input:checked")].map(x=>x.value);
 function updateShortlist(){const ids=selected();$("compareCount").textContent=ids.length+" of 3 selected";$("compareSchemes").disabled=ids.length<2||ids.length>3;document.querySelectorAll(".compare-check input:not(:checked)").forEach(x=>x.disabled=ids.length>=3);document.querySelectorAll(".compare-check input:checked").forEach(x=>x.disabled=false);}
 document.querySelectorAll(".compare-check input").forEach(x=>x.addEventListener("change",()=>{if(selected().length>3){x.checked=false;return;}updateShortlist();track("Scheme Explorer","profile_shortlisted",{profile:x.value,selected_count:selected().length});}));
 $("clearSchemes")?.addEventListener("click",()=>{document.querySelectorAll(".compare-check input").forEach(x=>{x.checked=false;x.disabled=false;});$("comparePanel").hidden=true;updateShortlist();track("Scheme Explorer","shortlist_cleared");});
 $("compareSchemes")?.addEventListener("click",()=>{const ids=selected();if(ids.length<2||ids.length>3)return;const rows=[["Scheme",...ids.map(x=>profiles[x].name)],["Category",...ids.map(x=>profiles[x].category)],["Scheme riskometer",...ids.map(x=>profiles[x].risk)],["Direct Plan · Growth NAV · 03 Dec 2026",...ids.map(x=>profiles[x].directNav)],["Regular Plan · Growth NAV · 03 Dec 2026",...ids.map(x=>profiles[x].regularNav)],["AUM · 31 Oct 2026",...ids.map(x=>profiles[x].aum)],["Minimum investment",...ids.map(x=>profiles[x].min)],["Scheme objective summary",...ids.map(x=>profiles[x].objective)],["Official source",...ids.map(x=>"TRUST official product and NAV pages")]];$("compareTable").innerHTML=rows.map((r,i)=>"<tr>"+r.map((v,j)=>j===0?"<td>"+escape(v)+"</td>":i===0?"<th>"+escape(v)+"</th>":"<td>"+escape(v)+"</td>").join("")+"</tr>").join("");$("comparePanel").hidden=false;$("comparePanel").scrollIntoView({behavior:"smooth",block:"nearest"});track("Scheme Explorer","comparison_opened",{profiles:ids});});
 $("closeCompare")?.addEventListener("click",()=>{$("comparePanel").hidden=true;track("Scheme Explorer","comparison_closed");});
 updateShortlist();

 const definitions={
  goal:{title:"Build towards a future goal",desc:"Estimate the monthly investment required to reach a future value after allowing for inflation.",fields:[["amount","Goal amount today (₹)",5000000,100000,50000000,50000],["years","Time to goal (years)",10,1,35,1],["inflation","Assumed annual inflation (%)",6,0,12,.5],["return","Assumed annual return (%)",10,0,20,.5]],sample:[5000000,10,6,10]},
  retirement:{title:"Estimate your retirement corpus",desc:"Translate today's monthly expenses into a future retirement income need, then estimate a monthly accumulation amount.",fields:[["expense","Current monthly household expenses (₹)",50000,10000,500000,1000],["years","Years until retirement",20,1,45,1],["duration","Years in retirement",25,5,40,1],["inflation","Assumed annual inflation (%)",6,0,12,.5],["pre","Assumed annual return before retirement (%)",10,0,20,.5],["post","Assumed annual return during retirement (%)",7,0,15,.5]],sample:[50000,20,25,6,10,7]},
  swp:{title:"Model a Systematic Withdrawal Plan",desc:"See how a starting corpus may respond to regular withdrawals under a simplified monthly return assumption.",fields:[["corpus","Starting corpus (₹)",5000000,100000,50000000,50000],["withdrawal","Monthly withdrawal (₹)",40000,1000,500000,1000],["years","Withdrawal period (years)",15,1,40,1],["return","Assumed annual return (%)",7,0,15,.5]],sample:[5000000,40000,15,7]},
  stp:{title:"Model a Systematic Transfer Plan",desc:"Illustrate phased transfers from a source balance into a destination investment. Both return assumptions are hypothetical.",fields:[["corpus","Starting source amount (₹)",3000000,100000,50000000,50000],["transfer","Monthly transfer (₹)",50000,1000,500000,1000],["years","Transfer period (years)",3,1,10,1],["source","Assumed annual source return (%)",5,0,12,.5],["target","Assumed annual destination return (%)",10,0,20,.5]],sample:[3000000,50000,3,5,10]},
  education:{title:"Plan for future education costs",desc:"Estimate the future cost of education and the monthly investment required under a chosen return assumption.",fields:[["amount","Education cost today (₹)",2500000,100000,30000000,50000],["years","Years until education goal",12,1,25,1],["inflation","Assumed annual education inflation (%)",8,0,15,.5],["return","Assumed annual return (%)",10,0,20,.5]],sample:[2500000,12,8,10]},
  cagr:{title:"Understand compound annual growth",desc:"Calculate the annualised growth rate between a starting value and an ending value over a specified period.",fields:[["start","Starting investment value (₹)",100000,1000,50000000,1000],["end","Ending investment value (₹)",180000,1000,100000000,1000],["years","Holding period (years)",6,1,50,1]],sample:[100000,180000,6]}
 };
 let activePlan="goal";
 function getVals(){return definitions[activePlan].fields.map((f,i)=>Number($("plan_"+f[0]).value)||0);}
 function inputField(f){return '<label class="planning-field"><span>'+escape(f[1])+'</span><input type="number" id="plan_'+f[0]+'" min="'+f[3]+'" max="'+f[4]+'" step="'+f[5]+'" value="'+f[2]+'" inputmode="decimal"><small>Sample starting value · adjust to test the scenario</small></label>';}
 function result(label,value,note){return '<div class="planning-result"><small>'+escape(label)+'</small><strong>'+escape(value)+'</strong><em>'+escape(note||"Illustrative estimate")+'</em></div>';}
 function annuityDuePayment(fv,r,n){if(n<=0)return 0;if(Math.abs(r)<1e-12)return fv/n;return fv*r/((Math.pow(1+r,n)-1)*(1+r));}
 function computePlan(){
  const d=definitions[activePlan],v=getVals();let cards=[],explain="";
  const monthly=(annual)=>Math.pow(1+annual/100,1/12)-1;
  if(activePlan==="goal"||activePlan==="education"){
   const [today,years,inflation,annualReturn]=v,n=years*12,future=today*Math.pow(1+inflation/100,years),sip=annuityDuePayment(future,monthly(annualReturn),n),invested=sip*n;
   cards=[result("FUTURE GOAL VALUE",short(future),"Inflation-adjusted target"),result("ESTIMATED MONTHLY SIP",rupees(sip),"Beginning-of-month contribution"),result("TOTAL CONTRIBUTIONS",short(invested),"Excludes taxes and costs")];
   explain="Calculation: future goal = today's goal × (1 + inflation)^years. The SIP assumes contributions at the beginning of each month and a constant effective annual return converted to a monthly rate. Actual returns are variable and not guaranteed.";
  }
  if(activePlan==="retirement"){
   const [expense,years,duration,inflation,pre,post]=v,first=expense*Math.pow(1+inflation/100,years),n=duration*12,r=monthly(post),g=monthly(inflation);let corpus=0;
   for(let m=0;m<n;m++)corpus+=first*Math.pow(1+g,m)/Math.pow(1+r,m+1);
   const sip=annuityDuePayment(corpus,monthly(pre),years*12),invested=sip*years*12;
   cards=[result("TARGET RETIREMENT CORPUS",short(corpus),"At the retirement date"),result("MONTHLY SIP TO BUILD CORPUS",rupees(sip),"Accumulation phase estimate"),result("MONTHLY EXPENSE AT RETIREMENT",rupees(first),"First month, inflation adjusted")];
   explain="The model inflates current monthly expenses until retirement, then discounts a monthly withdrawal stream that rises with assumed inflation over the retirement period. It assumes constant monthly return rates before and during retirement, end-of-month withdrawals, no existing corpus, no taxes and no fees. This is a simplified planning model, not a retirement recommendation.";
  }
  if(activePlan==="swp"){
   const [corpus,withdrawal,years,annualReturn]=v,n=years*12,r=monthly(annualReturn);let balance=corpus,total=0,months=0,exhausted=false;
   for(let m=0;m<n;m++){balance*=1+r;const paid=Math.min(withdrawal,balance);balance-=paid;total+=paid;months=m+1;if(paid<withdrawal){balance=0;exhausted=true;break;}}
   cards=[result("ESTIMATED ENDING CORPUS",short(balance),exhausted?"Corpus exhausted during period":"After selected withdrawal period"),result("TOTAL WITHDRAWALS",short(total),"Assumes fixed monthly amount"),result("MODELLED WITHDRAWAL MONTHS",String(months),exhausted?"Corpus depleted":"Full selected period")];
   explain="The model credits an effective monthly return at the start of each month and deducts the fixed withdrawal at month-end. It excludes tax, exit loads, inflation-linked withdrawal increases and market volatility. Real SWP outcomes are not smooth or guaranteed.";
  }
  if(activePlan==="stp"){
   const [corpus,transfer,years,sourceReturn,targetReturn]=v,n=years*12,rs=monthly(sourceReturn),rt=monthly(targetReturn);let source=corpus,target=0,total=0,months=0;
   for(let m=0;m<n;m++){source*=1+rs;target*=1+rt;const amount=Math.min(transfer,source);source-=amount;target+=amount;total+=amount;months=m+1;if(source<=0)break;}
   cards=[result("DESTINATION VALUE",short(target),"Includes assumed destination growth"),result("SOURCE BALANCE REMAINING",short(source),"After phased transfers"),result("TOTAL TRANSFERRED",short(total),months+" monthly cycles")];
   explain="Each month, the source balance earns the assumed source return, then the scheduled transfer (capped at the available source balance) moves to the destination. The destination earns its assumed return before that month's transfer is added. Taxes, exit loads, expenses and actual market movements are excluded.";
  }
  if(activePlan==="cagr"){
   const [start,end,years]=v,rate=start>0&&end>0&&years>0?(Math.pow(end/start,1/years)-1)*100:0,absolute=end-start;
   cards=[result("COMPOUND ANNUAL GROWTH",rate.toFixed(2)+"%","Annualised mathematical rate"),result("ABSOLUTE CHANGE",short(absolute),absolute>=0?"Increase in value":"Decrease in value"),result("ENDING VALUE",short(end),"User-entered value")];
   explain="CAGR = (ending value ÷ starting value)^(1 ÷ years) − 1. It smooths the growth rate mathematically and does not describe the actual path or volatility of returns. Enter values from a real statement only when you have them.";
  }
  $("planResults").innerHTML=cards.join("");$("planExplain").textContent=explain;
  let series=[],caption="Scenario value over time",startLabel="Start",endLabel="End";
  if(activePlan==="goal"||activePlan==="education"){const [today,years,inflation,annualReturn]=v,n=years*12,future=today*Math.pow(1+inflation/100,years),sip=annuityDuePayment(future,monthly(annualReturn),n),r=monthly(annualReturn);let bal=0;for(let m=1;m<=n;m++){bal=(bal+sip)*(1+r);if(m%12===0||m===n)series.push(bal);}caption="Illustrative accumulation path";endLabel=years+" years";}
  if(activePlan==="retirement"){const [expense,years,duration,inflation,pre,post]=v,first=expense*Math.pow(1+inflation/100,years),n=duration*12,r=monthly(post),g=monthly(inflation);let corpus=0;for(let m=0;m<n;m++)corpus+=first*Math.pow(1+g,m)/Math.pow(1+r,m+1);const sip=annuityDuePayment(corpus,monthly(pre),years*12),rate=monthly(pre);let bal=0;for(let m=1;m<=years*12;m++){bal=(bal+sip)*(1+rate);if(m%12===0||m===years*12)series.push(bal);}caption="Illustrative corpus accumulation";endLabel=years+" years";}
  if(activePlan==="swp"){const [corpus,withdrawal,years,annualReturn]=v,n=years*12,r=monthly(annualReturn);let bal=corpus;series.push(bal);for(let m=1;m<=n;m++){bal=Math.max(0,bal*(1+r)-withdrawal);if(m%12===0||m===n)series.push(bal);if(bal===0)break;}caption="Illustrative corpus after withdrawals";endLabel=years+" years";}
  if(activePlan==="stp"){const [corpus,transfer,years,sourceReturn,targetReturn]=v,n=years*12,rs=monthly(sourceReturn),rt=monthly(targetReturn);let source=corpus,target=0;series.push(target);for(let m=1;m<=n;m++){source*=1+rs;target*=1+rt;const amount=Math.min(transfer,source);source-=amount;target+=amount;if(m%12===0||m===n)series.push(target);if(source<=0)break;}caption="Illustrative destination value";endLabel=years+" years";}
  if(activePlan==="cagr"){const [start,end,years]=v;for(let y=0;y<=years;y++)series.push(start*Math.pow(end/start,y/years));caption="Illustrative compound growth path";endLabel=years+" years";}
  if(series.length<2)series=[0,1];const max=Math.max(...series,1),min=Math.min(0,...series),span=Math.max(1,max-min),pts=series.map((value,i)=>{const x=24+(556*i/(series.length-1)),y=125-((value-min)/span)*100;return x.toFixed(1)+","+y.toFixed(1);}).join(" ");$("planChartLine").setAttribute("points",pts);$("planChartCaption").textContent=caption;$("planChartStart").textContent=startLabel;$("planChartEnd").textContent=endLabel;
 }
 function selectPlan(name){
  activePlan=name;const d=definitions[name];document.querySelectorAll(".planning-tab").forEach(b=>{const on=b.dataset.plan===name;b.classList.toggle("active",on);b.setAttribute("aria-selected",String(on));});
  $("planTitle").textContent=d.title;$("planDescription").textContent=d.desc;$("planKicker").textContent="PLANNING TOOL / "+String(Object.keys(definitions).indexOf(name)+1).padStart(2,"0");
  $("planFields").innerHTML=d.fields.map(inputField).join("");d.fields.forEach(f=>$("plan_"+f[0]).addEventListener("input",computePlan));computePlan();track("Planning Suite","calculator_selected",{calculator:name});
 }
 document.querySelectorAll(".planning-tab").forEach(b=>b.addEventListener("click",()=>selectPlan(b.dataset.plan)));
 $("resetPlan")?.addEventListener("click",()=>{selectPlan(activePlan);track("Planning Suite","assumptions_reset",{calculator:activePlan});});
 $("planSample")?.addEventListener("click",()=>{const d=definitions[activePlan];d.fields.forEach((f,i)=>$("plan_"+f[0]).value=d.sample[i]);computePlan();track("Planning Suite","sample_scenario_loaded",{calculator:activePlan});});
 selectPlan("goal");
 track("Corporate Website","advanced_features_ready",{scheme_profiles:Object.keys(profiles).length,planning_tools:Object.keys(definitions).length});
})();

$("downloadPlan")?.addEventListener("click",()=>{
 const d=definitions[activePlan],rows=[["TRUST 360 — Illustrative planning summary"],["Calculator",d.title],["Generated locally",new Date().toLocaleString("en-IN")],["IMPORTANT","Illustration only. Not investment advice or a return forecast."],[],["Assumption","Value"]];
 d.fields.forEach(f=>rows.push([f[1],$("plan_"+f[0]).value]));
 rows.push([],["Output","Value"]);
 document.querySelectorAll("#planResults .planning-result").forEach(el=>rows.push([el.querySelector("small")?.textContent||"Result",el.querySelector("strong")?.textContent||""]));
 const csv=rows.map(row=>row.map(v=>'"'+String(v??"").replace(/"/g,'""')+'"').join(",")).join("\r\n");
 const url=URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8;"}));const a=document.createElement("a");a.href=url;a.download="trust-360-"+activePlan+"-illustration.csv";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);track("Planning Suite","summary_downloaded",{calculator:activePlan});
});

/* Guided investor starting-point flow */
(function(){
 const $=id=>document.getElementById(id),track=(feature,action,details={})=>window.TRUSTExperienceLog?.track(feature,action,details);
 const steps=[
  {q:"Where are you in your investment journey?",sub:"Choose the option that best describes you today.",opts:[["new","I'm new to mutual funds"],["existing","I already invest and want to learn more"],["goal","I'm exploring options for a specific goal"]]},
  {q:"When might you need this money?",sub:"Think about the time horizon for this particular goal.",opts:[["short","Within the next 3 years"],["medium","In 3 to 5 years"],["long","More than 5 years from now"]]},
  {q:"How do you feel about investment value moving up and down?",sub:"There is no right answer. Be honest about your comfort with uncertainty.",opts:[["cautious","I prefer lower fluctuations"],["balanced","I can accept some ups and downs"],["growth","I understand and can tolerate significant fluctuations"]]}
 ];
 let step=0,answers=[];
 function render(){
  const d=steps[step];$("journeyStepLabel").textContent="STEP 0"+(step+1)+" / 03";$("journeyStepProgress").textContent=Math.round((step+1)/3*100)+"% COMPLETE";$("journeyProgressBar").style.width=((step+1)/3*100)+"%";$("journeyQuestion").textContent=d.q;$("journeySubtext").textContent=d.sub;$("journeyChoices").innerHTML="";
  d.opts.forEach(([value,label])=>{const b=document.createElement("button");b.type="button";b.className="journey-choice"+(answers[step]===value?" active":"");b.textContent=label;b.addEventListener("click",()=>{answers[step]=value;render();track("Investor Journey","answer_selected",{step:step+1,choice:value});});$("journeyChoices").appendChild(b);});
  $("journeyBack").disabled=step===0;$("journeyNext").disabled=!answers[step];$("journeyNext").textContent=step===2?"Build my checklist →":"Continue →";
 }
 function complete(){
  const [intent,horizon,comfort]=answers;let title="Your learning path starts here",intro="Use this checklist to explore the questions that matter before investing.",items=[];
  if(intent==="new"){title="A confident first step";intro="Start with the basics, understand the process and learn how to review a scheme before you invest.";items.push(["Learn the mutual fund basics","Understand units, NAV, scheme objectives, costs and the role of the AMC."],["Know the account-opening process","Review KYC requirements, nomination, bank mandate and investor servicing steps."]);}
  if(intent==="existing"){title="Make your next review more meaningful";intro="Build on what you know by reviewing your goals, portfolio context and scheme disclosures.";items.push(["Review your existing goals","Check whether your time horizon, cash-flow needs and risk capacity have changed."],["Read current scheme disclosures","Review the latest factsheet, portfolio, riskometer, expense ratio and scheme documents."]);}
  if(intent==="goal"){title="Turn a goal into useful questions";intro="Translate your goal into a time horizon, future cost and a plan for reviewing progress.";items.push(["Quantify the future cost","Use the Goal Studio and education or retirement planner with realistic inflation assumptions."],["Understand the time horizon","Explore how liquidity needs and market volatility interact with your goal date."]);}
  if(horizon==="short")items.push(["Understand liquidity and capital risk","Learn about debt and money-market categories, credit risk, interest-rate risk and exit conditions."]);
  if(horizon==="medium")items.push(["Compare asset-class characteristics","Learn how debt and hybrid strategies differ in allocation, volatility and risks."]);
  if(horizon==="long")items.push(["Explore long-horizon investing concepts","Learn about equity and passive strategies, diversification, volatility and the possibility of loss."]);
  if(comfort==="cautious")items.push(["Read the riskometer carefully","Understand downside scenarios, credit quality, interest-rate sensitivity and whether you can tolerate temporary losses."]);
  if(comfort==="balanced")items.push(["Understand diversification","Explore how different asset classes behave and why diversification cannot eliminate risk."]);
  if(comfort==="growth")items.push(["Study volatility and drawdowns","Understand market cycles, concentration, liquidity and the possibility of significant losses."]);
  items.push(["Review before taking action","Read the SID, KIM, SAI, latest factsheet and all applicable disclosures. Seek regulated personalised advice where needed."]);
  $("journeyResultTitle").textContent=title;$("journeyResultIntro").textContent=intro;$("journeyChecklist").innerHTML=items.map((it,i)=>'<div class="journey-check-item"><span>0'+(i+1)+'</span><div><b>'+it[0]+'</b><small>'+it[1]+'</small></div></div>').join("");
  $("journeyResult").hidden=false;$("journey-builder").querySelector(".journey-builder-layout").hidden=true;$("journeyResult").scrollIntoView({behavior:"smooth",block:"nearest"});track("Investor Journey","checklist_generated",{investor_stage:intent,horizon,comfort,checklist_items:items.length});
 }
 $("journeyNext")?.addEventListener("click",()=>{if(!answers[step])return;if(step<2){step++;render();}else complete();});
 $("journeyBack")?.addEventListener("click",()=>{if(step>0){step--;render();}});
 $("journeyRestart")?.addEventListener("click",()=>{step=0;answers=[];$("journeyResult").hidden=true;$("journey-builder").querySelector(".journey-builder-layout").hidden=false;render();track("Investor Journey","restarted");});
 render();
})();


/* Asset allocation playground — no recommendation or performance projection */
(function(){
 const $=id=>document.getElementById(id),track=(feature,action,details={})=>window.TRUSTExperienceLog?.track(feature,action,details);
 const presets={cautious:[20,70,10],balanced:[50,40,10],growth:[75,20,5]};
 const names=["Equity","Debt","Cash / Other"];
 function update(){
  const vals=[$("equityAllocation").valueAsNumber,$("debtAllocation").valueAsNumber,$("cashAllocation").valueAsNumber],sum=vals.reduce((a,b)=>a+b,0);
  ["equity","debt","cash"].forEach((k,i)=>{$(k+"Value").textContent=vals[i]+"%";$(k+"Legend").textContent=vals[i]+"%";});
  $("allocationTotal").textContent=sum+"%";$("allocationRingTotal").textContent=sum+"%";
  const ok=sum===100;$("allocationWarning").hidden=ok;$("allocationRing").style.background=ok?"conic-gradient(#b99754 0 "+vals[0]+"%,#5f8299 "+vals[0]+"% "+(vals[0]+vals[1])+"%,#d9d6ce "+(vals[0]+vals[1])+"% 100%)":"conic-gradient(#e6e1d8 0 100%)";
  let insight="Equity exposure can increase sensitivity to equity-market movements. Debt investments carry interest-rate and credit risks. Cash and cash equivalents may support liquidity but can lose purchasing power to inflation.";
  if(ok&&vals[0]>=70)insight="This sample mix has a higher equity weight. Equity markets can be volatile and losses can be significant, including over extended periods. Debt and cash weights are lower in this illustration.";
  else if(ok&&vals[0]<=30)insight="This sample mix has a lower equity weight and a higher debt/cash weight. Debt is not risk-free: credit quality, interest-rate sensitivity and liquidity still matter.";
  else if(ok)insight="This sample mix spreads weights across equity, debt and cash. Diversification does not eliminate market risk; the underlying holdings and scheme mandates determine actual portfolio risk.";
  $("allocationInsight").textContent=insight;
  document.querySelectorAll(".allocation-presets button").forEach(b=>b.classList.toggle("active",presets[b.dataset.allocation]?.every((v,i)=>v===vals[i])));
 }
 ["equityAllocation","debtAllocation","cashAllocation"].forEach(id=>$(id)?.addEventListener("input",()=>{update();track("Asset Allocation Lab","weight_changed",{equity:$("equityAllocation").valueAsNumber,debt:$("debtAllocation").valueAsNumber,cash:$("cashAllocation").valueAsNumber});}));
 document.querySelectorAll(".allocation-presets button").forEach(b=>b.addEventListener("click",()=>{const vals=presets[b.dataset.allocation];if(!vals)return;["equityAllocation","debtAllocation","cashAllocation"].forEach((id,i)=>$(id).value=vals[i]);update();track("Asset Allocation Lab","sample_mix_loaded",{preset:b.dataset.allocation,weights:vals});}));
 $("downloadAllocation")?.addEventListener("click",()=>{const vals=[$("equityAllocation").valueAsNumber,$("debtAllocation").valueAsNumber,$("cashAllocation").valueAsNumber],sum=vals.reduce((a,b)=>a+b,0);const csv=[["TRUST 360 — Asset allocation illustration"],["Important","Educational sandbox only; not investment advice."],["Allocation total",sum+"%"],["Asset class","Weight"],...names.map((n,i)=>[n,vals[i]+"%"])].map(r=>r.map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(",")).join("\r\n");const url=URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8;"})),a=document.createElement("a");a.href=url;a.download="trust-360-allocation-illustration.csv";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);track("Asset Allocation Lab","summary_downloaded",{total:sum});});
 update();track("Asset Allocation Lab","initialized",{sample_mix:"balanced"});
})();


/* Searchable mutual fund glossary */
(function(){
 const $=id=>document.getElementById(id),track=(feature,action,details={})=>window.TRUSTExperienceLog?.track(feature,action,details);
 const terms=[
  ["NAV","basics","Net Asset Value","The per-unit value of a mutual fund scheme, calculated from its assets and liabilities after accounting for permissible expenses. NAV changes as the value of the scheme's portfolio changes."],
  ["AUM","basics","Assets Under Management","The market value of assets managed by a scheme or an asset management company at a stated date. AUM is a size measure, not a measure of performance or quality."],
  ["AMC","basics","Asset Management Company","The company appointed to manage the mutual fund's schemes and operations under the applicable regulatory framework."],
  ["SIP","transactions","Systematic Investment Plan","A method of investing a fixed amount at regular intervals in a mutual fund scheme. SIPs do not assure returns or protect against loss."],
  ["SWP","transactions","Systematic Withdrawal Plan","A facility that allows an investor to withdraw a specified amount at regular intervals by redeeming units, subject to scheme terms and available balance."],
  ["STP","transactions","Systematic Transfer Plan","A facility to transfer a specified amount at regular intervals from one scheme to another, subject to scheme terms, transaction rules and applicable taxes."],
  ["IDCW","transactions","Income Distribution cum Capital Withdrawal","A distribution option under which a scheme may distribute income, subject to availability and applicable rules. A distribution is not extra return; the scheme NAV is adjusted accordingly."],
  ["Exit load","documents","Redemption charge","A charge that may apply when units are redeemed or switched within a specified period. The applicable rate and period are set out in scheme documents."],
  ["TER","documents","Total Expense Ratio","The annual recurring expenses charged to a scheme, expressed as a percentage of its daily net assets. Check the latest disclosed TER for the relevant scheme and plan."],
  ["Benchmark","risk","Reference index","An index or reference measure used to compare a scheme's performance. The benchmark should be relevant to the scheme's objective and mandate."],
  ["Riskometer","risk","Scheme risk indicator","A standardised indicator of the level of risk associated with a mutual fund scheme. It is not a personal risk score or a guarantee of future risk."],
  ["Duration","risk","Interest-rate sensitivity measure","A measure used to estimate how sensitive a debt security or portfolio may be to changes in interest rates. Modified duration is commonly used as a price-sensitivity measure."],
  ["Credit risk","risk","Risk of issuer default or downgrade","The possibility that an issuer may fail to meet payment obligations or that its credit quality may deteriorate, affecting the value of a debt investment."],
  ["Tracking difference","risk","Index return gap","The difference between the return of a passive scheme and the return of its tracked index over a stated period. Expenses and implementation can contribute to the gap."],
  ["CAGR","risk","Compound Annual Growth Rate","A mathematical measure of the annualised growth rate between a starting value and an ending value over a period. It does not show the path or volatility of returns."],
  ["XIRR","risk","Annualised return for dated cash flows","A method of calculating an annualised return when investments and withdrawals occur on different dates. The result depends on the amount and timing of each cash flow."],
  ["SID","documents","Scheme Information Document","The primary scheme document describing the scheme objective, asset allocation, investment strategy, risks, benchmark, expenses, loads and other important terms."],
  ["KIM / SAI","documents","Key Information Memorandum / Statement of Additional Information","The KIM summarises key scheme information. The SAI contains common information about the mutual fund, AMC, trustees and service providers."]
 ];
 function render(){
  const q=($("glossarySearch").value||"").trim().toLowerCase(),cat=$("glossaryCategory").value;let count=0;
  $("glossaryGrid").innerHTML=terms.map((t,i)=>{const ok=(cat==="all"||cat===t[1])&&(!q||t.join(" ").toLowerCase().includes(q));if(!ok)return "";count++;return '<details class="glossary-card" data-term="'+i+'"><summary>'+t[0]+'</summary><small>'+t[2].toUpperCase()+'</small><p>'+t[3]+'</p></details>';}).join("");
  $("glossaryCount").textContent=count+" term"+(count===1?"":"s")+" shown";$("glossaryEmpty").hidden=count!==0;
  $("glossaryGrid").querySelectorAll("details").forEach(el=>el.addEventListener("toggle",()=>{if(el.open)track("Investor Glossary","term_opened",{term:terms[Number(el.dataset.term)][0]});}));
 }
 $("glossarySearch")?.addEventListener("input",()=>{render();track("Investor Glossary","search_used",{query_length:$("glossarySearch").value.length});});
 $("glossaryCategory")?.addEventListener("change",()=>{render();track("Investor Glossary","topic_filter_changed",{topic:$("glossaryCategory").value});});
 render();
})();


/* Date-aware NFO status; the offer terms themselves remain linked to the official source */
(function(){
 const el=document.getElementById("nfoStatus");if(!el)return;
 const today=new Date();today.setHours(0,0,0,0);
 const start=new Date(2026,11,1),close=new Date(2026,11,15);
 if(today<start)el.textContent="NFO OPENS · 01 DECEMBER 2026";
 else if(today<=close)el.textContent="NFO OPEN · CLOSES 15 DECEMBER 2026";
 else el.textContent="NFO CLOSED · OFFER PERIOD 01–15 DECEMBER 2026";
})();


/* TRUST 360: site-wide search and investor assistant prototype */
(function(){
 const $=id=>document.getElementById(id);
 const toggle=$("headerSearchToggle"),panel=$("headerSearchPanel"),input=$("siteSearchInput"),results=$("siteSearchResults"),clear=$("siteSearchClear");
 if(toggle&&panel&&input&&results){
  const index=[
   ["Complete KYC","KYC","kyc/","Complete KYC, new investor KYC, KYC status, update KYC"],
   ["KYC status & modification","KYC","kyc/","check KYC status modify update PAN CVL KRA CAMS KFin"],
   ["SIP calculator","Calculator","#planning-suite","SIP monthly investment calculator estimate"],
   ["Lumpsum calculator","Calculator","#planning-suite","one time investment lumpsum calculator"],
   ["Step-up SIP calculator","Calculator","#planning-suite","increase SIP annually step up"],
   ["Retirement & goal planners","Planning","#planning-suite","retirement education home goal future corpus"],
   ["Goal Studio","Planning","#goal-studio","financial goal inflation future amount"],
   ["Explore TRUST schemes","Schemes","#fund-explorer","fund explorer equity debt hybrid scheme"],
   ["Compare schemes","Schemes","#scheme-lab","scheme comparison compare funds"],
   ["Asset allocation lab","Planning","#allocation-lab","portfolio allocation equity debt mix"],
   ["Risk perspective","Learning","#risk-check","risk profile riskometer understand volatility"],
   ["Learning Academy","Learning","#learn","learn mutual funds beginner guide"],
   ["Investor glossary & FAQs","Learning","#glossary","definitions terminology FAQs mutual fund"],
   ["Purchase, SIP, redemption & switch","Transactions","services/#transactions","invest transact purchase redeem switch"],
   ["Change bank mandate","Service request","services/#nct","bank account change mandate NCT"],
   ["Nomination update","Service request","services/#nct","nominee nomination add change"],
   ["Update PAN, mobile, email or address","Service request","services/#nct","PAN mobile email address update"],
   ["Statements & tax documents","Documents","services/#documents","account statement capital gains tax"],
   ["NAV, factsheets & disclosures","Documents","services/#documents","NAV portfolio factsheet scheme documents"],
   ["Investor support & grievance","Support","services/#help","contact complaint grievance support"],
   ["TRUST Balanced Advantage Fund NFO","NFO","#nfo-centre","new fund offer NFO balanced advantage"]
  ];
  function score(item,q){const words=q.toLowerCase().split(/\s+/).filter(Boolean);const hay=(item[0]+" "+item[1]+" "+item[3]).toLowerCase();return words.reduce((s,w)=>s+(hay.includes(w)?(item[0].toLowerCase().includes(w)?4:2):0),0);}
  function render(q){results.innerHTML="";if(!q.trim()){results.innerHTML='<p class="site-search-empty">Popular: Complete KYC · SIP calculator · Change bank details · Download statement</p>';return;}
   const found=index.map(x=>({x,s:score(x,q)})).filter(x=>x.s>0).sort((a,b)=>b.s-a.s).slice(0,7);
   if(!found.length){results.innerHTML='<p class="site-search-empty">No exact match. Try “KYC”, “SIP”, “nomination” or “statement”, or ask the TRUST Assistant.</p><button type="button" class="search-ask-ai" id="searchAskAI">Ask TRUST Assistant ↗</button>'; $("searchAskAI")?.addEventListener("click",()=>{panel.hidden=true;toggle.setAttribute("aria-expanded","false");$("trustAIButton")?.click();});return;}
   found.forEach(({x})=>{const a=document.createElement("a");a.className="site-search-result";a.href=x[2];a.innerHTML='<span><b></b><small></small></span><i aria-hidden="true">↗</i>';a.querySelector("b").textContent=x[0];a.querySelector("small").textContent=x[1];a.setAttribute("role","option");a.addEventListener("click",()=>{panel.hidden=true;toggle.setAttribute("aria-expanded","false");});results.appendChild(a);});
  }
  toggle.addEventListener("click",()=>{const open=panel.hidden;panel.hidden=!open;toggle.setAttribute("aria-expanded",String(open));if(open){input.focus();render(input.value);}});
  input.addEventListener("input",()=>render(input.value));
  clear.addEventListener("click",()=>{input.value="";render("");input.focus();});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!panel.hidden){panel.hidden=true;toggle.setAttribute("aria-expanded","false");toggle.focus();}});
  document.addEventListener("click",e=>{if(!e.target.closest("#headerSearch")){panel.hidden=true;toggle.setAttribute("aria-expanded","false");}});
 }
 const ai=$("trustAIButton"),widget=$("trustAIWidget"),close=$("trustAIClose"),messages=$("trustAIMessages"),form=$("trustAIForm"),field=$("trustAIInput"),lead=$("trustAILead");
 if(!ai||!widget||!messages)return;
 function add(text,who){const el=document.createElement("div");el.className="trust-ai-message "+who;el.textContent=text;messages.appendChild(el);messages.scrollTop=messages.scrollHeight;}
 function answer(q){const s=q.toLowerCase();let reply="I can help you navigate TRUST’s website. Try searching for a specific scheme, calculator, document or investor service. For account-specific help, please use the secure Investor Portal or official support channel.";
  if(/callback|contact me|speak|call me|representative|human/.test(s)){lead.hidden=false;reply="Certainly. You can leave a callback request below. This is a demonstration form only; it does not send your details anywhere.";}
  else if(/kyc/.test(s)){reply="For KYC status or modification guidance, visit the TRUST KYC Centre. You can review the available KRA routes and official guidance there.";add(reply,"bot");add("Open KYC Centre ↗","link");const a=document.createElement("a");a.href="kyc/";a.textContent="Open KYC Centre";a.className="trust-ai-action";messages.appendChild(a);return;}
  else if(/sip|calculator|retirement|goal/.test(s)){reply="You can explore SIP, lumpsum, step-up SIP and goal-planning illustrations in the TRUST planning suite. These are educational calculations, not return forecasts or recommendations.";const a=document.createElement("a");a.href="#planning-suite";a.textContent="Explore calculators";a.className="trust-ai-action";messages.appendChild(a);}
  else if(/bank|nominee|nomination|address|mobile|email|pan|service request/.test(s)){reply="The Investor Services hub lists non-financial transaction (NCT) requests such as bank mandate, nomination and contact-detail updates. Availability and submission routes vary by request.";const a=document.createElement("a");a.href="services/#nct";a.textContent="View investor service requests";a.className="trust-ai-action";messages.appendChild(a);}
  else if(/statement|nav|factsheet|document|portfolio/.test(s)){reply="Statements, NAVs, factsheets and scheme disclosures are grouped in the Investor Services hub. For personal account statements, use the secure Investor Portal.";const a=document.createElement("a");a.href="services/#documents";a.textContent="Find documents & statements";a.className="trust-ai-action";messages.appendChild(a);}
  else if(/invest|purchase|redeem|switch|transaction/.test(s)){reply="For transactions, continue through the secure Investor Portal. This public website prototype does not process investments or collect account credentials.";const a=document.createElement("a");a.href="investor/";a.textContent="Open Investor Portal";a.className="trust-ai-action";messages.appendChild(a);}
  add(reply,"bot");
 }
 ai.addEventListener("click",()=>{widget.hidden=!widget.hidden;ai.setAttribute("aria-expanded",String(!widget.hidden));if(!widget.hidden)field.focus();});
 close.addEventListener("click",()=>{widget.hidden=true;ai.setAttribute("aria-expanded","false");ai.focus();});
 form.addEventListener("submit",e=>{e.preventDefault();const q=field.value.trim();if(!q)return;add(q,"user");field.value="";answer(q);});
 $("trustAIPrompts")?.addEventListener("click",e=>{const b=e.target.closest("[data-ai-prompt]");if(!b)return;add(b.dataset.aiPrompt,"user");answer(b.dataset.aiPrompt);});
 $("trustLeadForm")?.addEventListener("submit",e=>{e.preventDefault();lead.innerHTML='<b>Thank you for your interest.</b><p>This is a prototype only. Your details have not been sent or stored. A production callback workflow requires an approved secure CRM integration and privacy notice.</p>';});
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!widget.hidden){widget.hidden=true;ai.setAttribute("aria-expanded","false");ai.focus();}});
})();
