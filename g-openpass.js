/* 오픈, 패스 */
{
const GA=window.GA;
const css=`
.op .slots{display:grid;grid-template-columns:repeat(10,minmax(0,1fr));gap:4px;margin-top:8px}
@media(max-width:520px){.op .slots{grid-template-columns:repeat(5,minmax(0,1fr))}}
.op .sl{aspect-ratio:3/4;border-radius:8px;border:1px dashed var(--line);display:grid;place-items:center;font-family:"Black Han Sans",sans-serif;font-size:clamp(18px,5vw,26px)}
.op .sl.n{background:linear-gradient(160deg,#fff,#dfe5ee);color:#0d1118;border:0}
.op .sl.s{background:linear-gradient(160deg,#ff6b70,#c9252b);color:#fff;border:0}
.op .sl.hb{background:#0e1522;border:1px solid rgba(143,194,255,.5);color:var(--glow)}
.op .sl.hs{background:#2a0b12;border:1px solid rgba(255,77,106,.6);color:var(--gar2)}
.op .val{font-family:"Black Han Sans",sans-serif;font-size:clamp(26px,6vw,36px);color:var(--gold2)}
.op .expr{color:var(--dim);font-size:14px;word-break:break-all}
.op .draw{display:grid;grid-template-columns:auto minmax(0,1fr);gap:16px;align-items:center;margin:14px 0}
.op .nx{width:clamp(80px,22vw,104px);aspect-ratio:3/4;border-radius:12px;display:grid;place-items:center;font-family:"Black Han Sans",sans-serif;font-size:20px;text-align:center;line-height:1.2}
.op .nx.n{background:#0e1522;border:2px solid rgba(143,194,255,.7);color:var(--glow);box-shadow:0 0 20px rgba(143,194,255,.3)}
.op .nx.s{background:#2a0b12;border:2px solid rgba(255,77,106,.8);color:var(--gar2);box-shadow:0 0 20px rgba(255,77,106,.3)}
.op .nx b{display:block;font-size:40px;color:#fff}
.op .pool{display:grid;grid-template-columns:repeat(auto-fill,minmax(40px,1fr));gap:5px;margin-top:8px}
.op .pc{aspect-ratio:3/4;border-radius:7px;font-family:"Black Han Sans",sans-serif;font-size:18px;padding:0;border:2px solid transparent}
.op .pc.n{background:#f3f5f8;color:#0d1118}.op .pc.s{background:#c9252b;color:#fff}
.op .pc.pk{box-shadow:inset 0 -4px 0 var(--gold)}
.op .pc.nk{box-shadow:inset 0 -4px 0 #5b8fd8}
.op .pc[aria-pressed=false]{opacity:.28}
.op .pc[aria-pressed=true]{border-color:var(--glow)}
.op .cnt{font-family:"Black Han Sans",sans-serif;font-size:22px}
.op .lead{width:100%;border-collapse:collapse;font-size:13px;margin-top:6px}.op .lead td{padding:5px 4px;border-bottom:1px solid var(--line)}.op .lead td.r{text-align:right;white-space:nowrap}.op .lead tr.me td{background:rgba(242,193,78,.08)}.op .lead .av{width:24px;height:24px;display:inline-block;vertical-align:middle;margin-right:6px}.op .lead .ex{color:var(--dim);font-size:12px;word-break:break-all}
.op .rowb{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}
`;
const SYM=['+','-','×','÷'];
const BASE=[0,1,2,3,4,5,6,7,8,9,'-','-','-','÷','÷','÷','×','×','+','+'];
const PACK=[7,7,7,8,8,8,9,9,9,10,'-','-','÷','÷','×','×','×','+','+','+'];
const typ=v=>typeof v==='number'?'n':'s';
function evalF(cards){
  const t=[];for(const v of cards){if(!t.length||typ(t[t.length-1])!==typ(v))t.push(v)}
  if(t.length&&typ(t[0])==='s')t.unshift(0);
  if(t.length&&typ(t[t.length-1])==='s')t.pop();
  if(!t.length)return {v:0,s:'0'};
  const nums=[t[0]],ops=[];
  for(let i=1;i<t.length;i+=2){const op=t[i],n=t[i+1];if(op==='×')nums[nums.length-1]*=n;else if(op==='÷')nums[nums.length-1]=n===0?0:nums[nums.length-1]/n;else{ops.push(op);nums.push(n)}}
  let v=nums[0];ops.forEach((o,i)=>{v=o==='+'?v+nums[i+1]:v-nums[i+1]});
  return {v:Math.round(v*100)/100,s:t.join(' ')};
}
function mount(root,ctx){
  const $=GA.$,L=ctx.L,ON=ctx.opp.name,PRICE=3,NPRICE=1,MULTI=!!ctx.field,AIS=MULTI?ctx.field:[ctx.opp];
  const meName=ctx.me?GA.esc(ctx.me.name):'나';
  if(!document.getElementById('css-op')){const st=document.createElement('style');st.id='css-op';st.textContent=css;document.head.appendChild(st)}
  root.innerHTML=`<div class="op">
    <section class="table" id="build">
      <h3 style="margin:0;font-size:22px">덱 만들기</h3>
      <p class="note" style="margin-top:4px">가진 카드 중 20장을 골라 덱을 만들어요. 파란 줄은 일반 팩, 금색 줄은 고급 팩 카드예요.</p>
      <div class="rowb"><button class="gbtn" id="buyN"><svg class="ic"><use href="#gem"/></svg> 일반 팩 · 가넷 ${NPRICE}</button><button class="gbtn" id="buy"><svg class="ic"><use href="#gem"/></svg> 고급 팩 · 가넷 ${PRICE}</button><button class="act" id="auto" style="min-height:44px">자동 추천</button><span class="cnt" id="cnt" style="margin-left:auto">0 / 20</span></div>
      <div class="pool" id="pool"></div>
      <button class="act go" id="ready" style="width:100%;margin-top:14px">덱 확정</button>
    </section>
    <section class="table" id="playA" hidden>
      ${MULTI?`<h3 style="margin:0;font-size:18px">${AIS.length+1}명 전원 참가</h3><table class="lead" id="lead"></table>`:`<div class="who"><span class="av">${GA.avatar(ctx.opp)}</span><strong>${GA.esc(ON)}</strong><span class="lvl ${ctx.opp.lv}">${L.lvl}</span><span class="note" style="margin:0" id="aInfo"></span></div>
      <div class="slots" id="aSlots"></div><div class="expr" id="aExpr"></div>`}
      <div class="draw" id="drawBox"><div class="nx" id="nx"></div><div><div class="turn mine" id="turn" style="text-align:left;margin:0"></div><p class="note" id="nxNote" style="margin:4px 0 0"></p></div></div>
      <div class="row2" id="btns"><button class="act" id="pass">패스</button><button class="act go" id="openB">오픈</button></div>
      <div class="rowb"><button class="gbtn" id="peek"><svg class="ic"><use href="#gem"/></svg> 미리보기 · 가넷 1</button></div>
      <div style="margin-top:14px"><strong>내 수식</strong> <span class="val" id="pVal"></span></div>
      <div class="slots" id="pSlots"></div><div class="expr" id="pExpr"></div>
    </section>
    <details class="rules"><summary>게임 규칙</summary><ul>
      <li>기본 카드 20장(숫자 0~9, 기호 − 3장·÷ 3장·× 2장·+ 2장)을 가져요. 가넷 ${NPRICE}개로 일반 팩(기본 카드와 같은 구성, 아케이드 규칙) 20장, 가넷 ${PRICE}개로 고급 팩(숫자 7~10, ×·+ 많음) 20장을 더 살 수 있어요. 팩마다 한 번씩 살 수 있어요.</li>
      <li>가진 카드 중 20장으로 덱을 만들면 섞여서 한 장씩 나와요. 카드 앞면은 안 보이고, 뒷면 색으로 숫자(파랑)인지 기호(빨강)인지만 알 수 있어요(아케이드 규칙).</li>
      <li>오픈하면 수식 칸에 들어가고, 패스하면 버려요. 패스는 10번까지. 10칸이 차면 수식 완성이에요.</li>
      <li>숫자나 기호가 연달아 나오면 맨 왼쪽 것만 인정돼요. 맨 앞이 기호면 앞에 0이 있다고 보고, 맨 끝 기호는 사라져요. ×·÷를 먼저 계산하고, 0으로 나누면 0이에요.</li>
      <li>${MULTI?'참가자 전원이 각자 수식을 만들고, 값이 큰 순서로 순위를 매겨요.':'수식 값이 큰 쪽이 이겨요.'}</li></ul></details>
    <section style="margin-top:14px"><h3 style="margin:0 0 8px;font-size:18px">기록</h3><ul class="log" id="log"></ul></section></div>`;
  let S,alive=true,timer=null;
  function init(){
    S={own:BASE.map((v,i)=>({v,pk:false,on:true,id:'b'+i})),bought:false,boughtN:false,phase:'build',deck:[],slots:[],pass:10,peek:false,log:[],
       ais:AIS.map(c=>({c,deck:[],slots:[],pass:10,gar:ctx.gar}))};
    renderBuild();
  }
  function buyN(){if(S.boughtN||!ctx.spend(NPRICE))return;S.boughtN=true;BASE.forEach((v,i)=>S.own.push({v,nk:true,on:false,id:'n'+i}));S.log.unshift('<b>준비</b> 일반 팩을 샀어요.');renderBuild()}
  function buy(){if(S.bought||!ctx.spend(PRICE))return;S.bought=true;PACK.forEach((v,i)=>S.own.push({v,pk:true,on:false,id:'k'+i}));S.log.unshift('<b>준비</b> 고급 팩을 샀어요.');renderBuild()}
  const score=v=>typeof v==='number'?v:{'×':12,'+':4,'-':-6,'÷':-8}[v];
  function auto(){const nums=S.own.filter(c=>typ(c.v)==='n').sort((a,b)=>b.v-a.v),sy=S.own.filter(c=>typ(c.v)==='s').sort((a,b)=>score(b.v)-score(a.v));S.own.forEach(c=>c.on=false);nums.slice(0,10).forEach(c=>c.on=true);sy.slice(0,10).forEach(c=>c.on=true);renderBuild()}
  function renderBuild(){
    const n=S.own.filter(c=>c.on).length;
    $('pool').innerHTML=S.own.map((c,i)=>`<button class="pc ${typ(c.v)}${c.pk?' pk':''}${c.nk?' nk':''}" data-i="${i}" aria-pressed="${c.on}">${c.v}</button>`).join('');
    $('cnt').textContent=`${n} / 20`;$('ready').disabled=n!==20;$('buy').disabled=S.bought||ctx.gar<PRICE;$('buyN').disabled=S.boughtN||ctx.gar<NPRICE;
    $('log').innerHTML=S.log.map(l=>`<li>${l}</li>`).join('')||'<li>덱을 만들어 주세요.</li>';
  }
  function aiBuild(A){
    let own=BASE.slice();const lv=A.c.lv,N=GA.esc(A.c.name);
    const wantBuy=A.gar>=PRICE&&(lv==='p'||(lv==='a'&&Math.random()<.6)||(lv==='b'&&Math.random()<.3));
    if(wantBuy){own=own.concat(PACK);A.gar-=PRICE;S.log.unshift(`<b>준비</b> ${N}가 고급 팩을 샀어요.`)}
    if(A.gar>=NPRICE&&lv!=='b'&&Math.random()<(lv==='p'?.8:.5)){own=own.concat(BASE);A.gar-=NPRICE;S.log.unshift(`<b>준비</b> ${N}가 일반 팩을 샀어요.`)}
    if(lv==='b'){A.deck=GA.shuffle(own).slice(0,20)}
    else{const nums=own.filter(v=>typ(v)==='n').sort((a,b)=>b-a),sy=own.filter(v=>typ(v)==='s').sort((a,b)=>score(b)-score(a));
      const k=lv==='p'?10:9;A.deck=nums.slice(0,k).concat(sy.slice(0,20-k))}
    GA.shuffle(A.deck);
  }
  function ready(){
    if(S.own.filter(c=>c.on).length!==20)return;
    S.deck=GA.shuffle(S.own.filter(c=>c.on).map(c=>c.v));S.ais.forEach(aiBuild);
    S.phase='play';$('build').hidden=true;$('playA').hidden=false;render();
  }
  function aiStep(A){
    const lv=A.c.lv;if(A.slots.length>=10||!A.deck.length)return;
    const v=A.deck.pop(),need=A.slots.length%2===0?'n':'s',left=A.deck.length+1,slotsLeft=10-A.slots.length;
    let openIt;
    if(left<=slotsLeft||A.pass===0)openIt=true;
    else if(lv==='b'&&Math.random()<.35)openIt=Math.random()<.5;
    else openIt=typ(v)===need;
    if(lv==='p'&&openIt&&typ(v)==='n'&&v<=3&&A.pass>slotsLeft-1&&left>slotsLeft+1)openIt=false;
    if(openIt)A.slots.push(v);else A.pass--;
  }
  function step(openIt){
    if(S.phase!=='play'||!S.deck.length)return;
    const v=S.deck.pop(),slotsLeft=10-S.slots.length,left=S.deck.length+1;
    if(!openIt&&(S.pass===0||left<=slotsLeft))openIt=true;
    if(openIt)S.slots.push(v);else S.pass--;
    S.peek=false;S.ais.forEach(aiStep);
    if(S.slots.length>=10){for(const A of S.ais)while(A.slots.length<10&&A.deck.length)aiStep(A);return finish()}
    render();
  }
  function peek(){if(S.phase!=='play'||S.peek||!S.deck.length||!ctx.spend(1))return;S.peek=true;render()}
  function finish(){
    S.phase='end';render();
    const p=evalF(S.slots);
    if(!MULTI){const a=evalF(S.ais[0].slots);const res=p.v>a.v?'win':p.v<a.v?'lose':'draw';timer=setTimeout(()=>alive&&ctx.end(res,`내 수식 ${p.v} : ${a.v} ${ON}`),1600);return}
    const rows=[{id:'me',v:p.v},...S.ais.map(A=>({id:A.c.id,v:evalF(A.slots).v}))].sort((x,y)=>y.v-x.v||Math.random()-.5);
    const pos=rows.findIndex(r=>r.id==='me')+1,res=pos===1?'win':pos<=3?'draw':'lose';
    timer=setTimeout(()=>alive&&ctx.end(res,`내 수식 ${p.v} · ${rows.length}명 중 ${pos}위`,{ranking:rows.map(r=>r.id),scores:Object.fromEntries(rows.map(r=>[r.id,`수식 ${r.v}`]))}),1800);
  }
  function slotHTML(arr,hide){return Array.from({length:10},(_,i)=>{const v=arr[i];if(v===undefined)return '<div class="sl"></div>';if(hide)return `<div class="sl ${typ(v)==='n'?'hb':'hs'}">?</div>`;return `<div class="sl ${typ(v)}">${v}</div>`}).join('')}
  function render(){
    const end=S.phase==='end',p=evalF(S.slots);
    $('pSlots').innerHTML=slotHTML(S.slots,false);$('pVal').textContent=`= ${p.v}`;$('pExpr').textContent=p.s;
    if(!MULTI){const A=S.ais[0],a=evalF(A.slots);$('aSlots').innerHTML=slotHTML(A.slots,!end);$('aExpr').textContent=end?`${a.s} = ${a.v}`:'';$('aInfo').textContent=end?'':`· 패스 ${10-A.pass}번 썼어요`}
    else{
      const rows=[{me:1,n:meName,av:ctx.me?GA.avatar({g:ctx.me.g,c1:ctx.me.c1,c2:ctx.me.c2}):'',sl:S.slots,ps:S.pass},...S.ais.map(A=>({n:GA.esc(A.c.name)+((ctx.allies||[]).includes(A.c.id)?'<span class="allyb">연합</span>':''),av:GA.avatar(A.c),sl:A.slots,ps:A.pass}))].map(r=>({...r,e:evalF(r.sl)}));
      if(end)rows.sort((x,y)=>y.e.v-x.e.v);
      $('lead').innerHTML=`<tbody>${rows.map((r,i)=>`<tr class="${r.me?'me':''}"><td class="r" style="width:2em">${end?i+1:''}</td><td><span class="av">${r.av}</span>${r.n}${end?`<div class="ex">${GA.esc(r.e.s)}</div>`:''}</td><td class="r">${end?`= ${r.e.v}`:`${r.sl.length}/10칸 · 패스 ${10-r.ps}`}</td></tr>`).join('')}</tbody>`;
    }
    const nx=S.deck[S.deck.length-1];const box=$('nx');
    if(end||nx===undefined){box.className='nx';box.textContent='';$('btns').hidden=true}
    else{box.className='nx '+typ(nx);box.innerHTML=S.peek?`미리보기<b>${nx}</b>`:typ(nx)==='n'?'숫자<br>카드':'기호<br>카드';$('btns').hidden=false}
    const slotsLeft=10-S.slots.length,forced=S.pass===0||S.deck.length<=slotsLeft;
    $('turn').textContent=end?'수식 완성!':`${S.slots.length+1}번째 칸 · 남은 패스 ${S.pass}번`;
    $('nxNote').textContent=end?'':forced?'이제 패스할 수 없어요. 오픈만 돼요.':`덱에 남은 카드 ${S.deck.length}장`;
    $('pass').disabled=end||forced;$('openB').disabled=end;$('peek').disabled=end||S.peek||ctx.gar<1;
    $('log').innerHTML=S.log.map(l=>`<li>${l}</li>`).join('')||'<li>수식을 만들어 보세요.</li>';
  }
  $('pool').onclick=e=>{const b=e.target.closest('.pc');if(!b)return;const c=S.own[+b.dataset.i];const n=S.own.filter(x=>x.on).length;if(!c.on&&n>=20)return;c.on=!c.on;renderBuild()};
  $('buy').onclick=buy;$('buyN').onclick=buyN;$('auto').onclick=auto;$('ready').onclick=ready;
  $('pass').onclick=()=>step(false);$('openB').onclick=()=>step(true);$('peek').onclick=peek;
  init();
  return ()=>{alive=false;clearTimeout(timer)};
}
GA.register({id:'openpass',title:'오픈, 패스',sub:'카드를 오픈할지 패스할지 정해 가장 큰 수식을 만드는 게임',desc:'숫자와 기호 카드로 10칸 수식을 만들어요. 가넷으로 고급 팩을 사요.',tags:['1:1','전원','수식'],
  art:`<svg viewBox="0 0 120 80"><g font-family="Black Han Sans" font-size="16" text-anchor="middle"><rect x="6" y="22" width="20" height="28" rx="4" fill="#f3f5f8"/><text x="16" y="42" fill="#0d1118">9</text><rect x="29" y="22" width="20" height="28" rx="4" fill="#c9252b"/><text x="39" y="42" fill="#fff">×</text><rect x="52" y="22" width="20" height="28" rx="4" fill="#f3f5f8"/><text x="62" y="42" fill="#0d1118">8</text><rect x="75" y="22" width="20" height="28" rx="4" fill="#0e1522" stroke="#8fc2ff"/><text x="85" y="42" fill="#8fc2ff">?</text><text x="108" y="42" fill="#f2c14e">=</text></g></svg>`,
  rules:['기본 카드에 일반 팩(가넷 1)·고급 팩(가넷 3)을 더 사서 고른 20장으로 덱을 만들고, 한 장씩 오픈 또는 패스(최대 10번)해 10칸 수식을 채워요.','카드 뒷면 색으로 숫자인지 기호인지만 알 수 있어요.','연달아 나온 같은 종류는 맨 왼쪽만 인정. 값이 큰 수식이 승리.','가넷: 일반 팩(1개), 고급 팩(3개), 미리보기(1개) — 다음 카드 앞면을 봐요.'],
  opts:[{k:'mm',l:'인원',v:[['1v1','1:1'],['all','12명 전원']],d:'1v1'},{k:'gar',l:'시작 가넷',v:[[1,'1'],[3,'3'],[5,'5']],d:3}],mount});
}
