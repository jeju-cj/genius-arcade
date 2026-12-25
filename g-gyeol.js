/* 결! 합! */
{
const GA=window.GA;
const css=`
.gy .bar{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.gy .sc{display:flex;gap:18px;align-items:baseline}
.gy .sc div{text-align:center}.gy .sc b{display:block;font-family:"Black Han Sans",sans-serif;font-size:clamp(32px,8vw,44px);line-height:1}
.gy .sc small{color:var(--dim);font-size:13px}
.gy .meta{color:var(--dim);font-size:14px;text-align:right}
.gy .grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;width:100%;max-width:360px;margin:14px auto 0}
.gy .cd9{position:relative;aspect-ratio:1;border-radius:14px;border:2px solid rgba(160,190,240,.25);padding:0;display:grid;place-items:center;transition:transform .15s,box-shadow .15s}
.gy .cd9 svg{width:62%;height:62%}
.gy .cd9 .n{position:absolute;top:5px;left:6px;min-width:22px;height:22px;border-radius:999px;display:grid;place-items:center;background:rgba(6,8,12,.85);font-family:"Black Han Sans",sans-serif;font-size:13px;color:var(--glow)}
.gy .cd9.on{transform:scale(.94);border-color:var(--glow);box-shadow:0 0 0 3px var(--glow),0 0 22px rgba(143,194,255,.6)}
.gy .cd9.hint{animation:gyh .7s ease-in-out 5}
@keyframes gyh{50%{box-shadow:0 0 0 4px var(--gar2),0 0 26px rgba(255,77,106,.8)}}
.gy .bg0{background:#15171c}.gy .bg1{background:#7d8491}.gy .bg2{background:#f3f5f8}
.gy .found{display:flex;flex-wrap:wrap;gap:6px;margin-top:12px;min-height:30px;justify-content:center}
.gy .found span{font-size:13px;font-weight:700;border-radius:999px;padding:2px 10px;border:1px solid var(--line)}
.gy .found span.p{border-color:var(--gold);color:var(--gold2)}.gy .found span.a{border-color:#5b8fd8;color:#b3cdf5}
.gy .flash{text-align:center;font-family:"Black Han Sans",sans-serif;font-size:clamp(26px,6vw,34px);min-height:44px;margin-top:8px}
.gy .flash.good{color:var(--gold2)}.gy .flash.bad{color:var(--gar2)}.gy .flash.ai{color:#b3cdf5}
.gy .ctl{display:grid;grid-template-columns:2fr 1fr;gap:10px;margin-top:14px}
.gy .lg{display:inline-flex;gap:3px;vertical-align:middle;margin:0 4px}.gy .lg i{width:20px;height:20px;border-radius:5px;display:inline-grid;place-items:center}.gy .lg i svg{width:70%;height:70%}
.gy .ok{color:var(--gold2)}.gy .ng{color:var(--gar2)}
.gy .mini{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;font-size:12px}.gy .mini span{border:1px solid var(--line);border-radius:999px;padding:1px 8px;color:var(--dim)}.gy .mini span.me{border-color:var(--gold);color:var(--gold2)}
.gy .gyeol{font-family:"Black Han Sans",sans-serif;font-size:24px}
`;
const COL=['#ff3b55','#ffd23a','#3a8bff'],BG=['bg0','bg1','bg2'],SH=['원','세모','네모'],CN=['빨강','노랑','파랑'],BN=['검정','회색','흰색'];
function shape(s,c){const f=COL[c],st='stroke="#000" stroke-opacity=".25" stroke-width="3"';
  return s===0?`<svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="24" fill="${f}" ${st}/></svg>`:s===1?`<svg viewBox="0 0 60 60"><path d="M30 5L56 52H4z" fill="${f}" ${st}/></svg>`:`<svg viewBox="0 0 60 60"><rect x="7" y="7" width="46" height="46" rx="4" fill="${f}" ${st}/></svg>`}
const valid=(a,b,c)=>(a.s+b.s+c.s)%3===0&&(a.c+b.c+c.c)%3===0&&(a.b+b.b+c.b)%3===0;
GA.gyeol={css,shape,valid,COL,BG,SH,CN,BN};
function mount(root,ctx){
  const $=GA.$,L=ctx.L,ROUNDS=ctx.set.rounds,MULTI=!!ctx.field,AIS=MULTI?ctx.field:[ctx.opp];
  const SP={b:[9000,15000],a:[5500,9500],p:[3200,6000]},ER={b:.22,a:.08,p:.02},SLOW=MULTI?Math.max(2.2,AIS.length*.45):1;
  const meN=ctx.me?GA.esc(ctx.me.name):'나';
  if(!document.getElementById('css-gy')){const st=document.createElement('style');st.id='css-gy';st.textContent=css;document.head.appendChild(st)}
  root.innerHTML=`<div class="gy"><section class="table">
    ${MULTI?`<div class="bar"><div><strong>${AIS.length+1}명 전원 참가</strong><div class="meta" style="text-align:left"><span id="rd"></span></div></div><div class="sc"><div><b id="pS">0</b><small>${meN}</small></div><div><b id="pR" style="color:#b3cdf5">-</b><small>순위</small></div></div></div><div class="mini" id="mini"></div>`
    :`<div class="bar"><div class="who"><span class="av">${GA.avatar(ctx.opp)}</span><strong>${GA.esc(ctx.opp.name)}</strong><span class="lvl ${ctx.opp.lv}">${L.lvl}</span></div>
    <div class="sc"><div><b id="pS">0</b><small>나</small></div><div><b id="aS" style="color:#b3cdf5">0</b><small>${GA.esc(ctx.opp.name)}</small></div></div></div>
    <div class="meta"><span id="rd"></span></div>`}
    <div class="grid" id="grid"></div>
    <div class="flash" id="flash" aria-live="polite"></div>
    <div class="found" id="found"></div></section>
    <div class="ctl"><button class="act go gyeol" id="gy">결!</button><button class="gbtn" id="hint" style="justify-content:center"><svg class="ic"><use href="#gem"/></svg> 힌트 · 가넷 1</button></div>
    <p class="note">카드 3장을 고르면 바로 "합!"을 외쳐요. 남은 합이 없다고 생각되면 "결!"을 외치세요.</p>
    <details class="rules"><summary>게임 규칙</summary><ul>
      <li>카드는 도형(원·세모·네모), 도형 색(빨강·노랑·파랑), 배경색(검정·회색·흰색) 세 가지 속성이 있어요.</li>
      <li>세 장의 카드가 속성마다 모두 같거나 모두 다르면 "합"이에요. 맞히면 +1, 틀리거나 이미 나온 합이면 −1.</li>
      <li>판에 남은 합이 없을 때 "결!"을 외치면 +3, 아직 남았는데 외치면 −1.</li>
      <li>${ROUNDS}판이 끝났을 때 ${MULTI?'점수 순으로 순위를 매겨요.':'점수가 높은 쪽이 이겨요.'}</li></ul></details>
    <section style="margin-top:14px"><h3 style="margin:0 0 8px;font-size:18px">기록</h3><ul class="log" id="log"></ul></section></div>`;
  let S,flT=null,alive=true,T={};
  function deal(){
    const all=[];for(let s=0;s<3;s++)for(let c=0;c<3;c++)for(let b=0;b<3;b++)all.push({s,c,b});
    S.cards=GA.shuffle(all).slice(0,9);S.sets=[];
    for(let i=0;i<9;i++)for(let j=i+1;j<9;j++)for(let k=j+1;k<9;k++)if(valid(S.cards[i],S.cards[j],S.cards[k]))S.sets.push([i,j,k].join('-'));
    S.found=[];S.sel=[];S.hint=-1;
  }
  function init(){S={sc:{me:0},round:1,log:[]};AIS.forEach(c=>S.sc[c.id]=0);deal();render();AIS.forEach(schedule)}
  const mini=t=>`<span class="lg">${t.map(i=>{const c=S.cards[i];return `<i class="${BG[c.b]}">${shape(c.s,c.c)}</i>`}).join('')}</span>`;
  const nm=id=>id==='me'?meN:GA.esc(AIS.find(c=>c.id===id).name)+((ctx.allies||[]).includes(id)?'<span class="allyb">연합</span>':'');
  const addLog=(id,txt,ok,pt)=>{S.log.unshift(`<b>${S.round}판</b> ${nm(id)}: ${txt} <span class="${ok?'ok':'ng'}">${pt}</span>`)};
  const unfound=()=>S.sets.filter(k=>!S.found.some(f=>f.k===k));
  function flash(t,cls){const f=$('flash');f.textContent=t;f.className='flash '+cls;clearTimeout(flT);flT=setTimeout(()=>{if(alive)f.textContent=''},1600)}
  function schedule(c){clearTimeout(T[c.id]);const [lo,hi]=SP[c.lv];T[c.id]=setTimeout(()=>aiAct(c),(lo+Math.random()*(hi-lo))*SLOW)}
  function aiAct(c){
    if(!alive||S.done)return;
    const u=unfound(),N=c.name+((ctx.allies||[]).includes(c.id)?' (연합)':'');
    if(Math.random()<ER[c.lv]){
      if(u.length&&Math.random()<.3){S.sc[c.id]--;flash(`${N}: 결! … 틀렸어요 (−1)`,'ai');addLog(c.id,'결! (합이 남아 있었어요)',false,'−1')}
      else{const t=GA.shuffle([0,1,2,3,4,5,6,7,8]).slice(0,3).sort((a,b)=>a-b);S.sc[c.id]--;flash(`${N}: 합! ${t.map(x=>x+1).join('-')} … 틀렸어요 (−1)`,'ai');addLog(c.id,`합! ${t.map(x=>x+1).join('-')}${mini(t)}`,false,'−1')}
      render();schedule(c);return;
    }
    if(u.length){const k=GA.pick(u);S.found.push({k,w:'a',id:c.id});S.sc[c.id]++;const t=k.split('-').map(Number);flash(`${N}: 합! ${t.map(x=>x+1).join('-')} (+1)`,'ai');addLog(c.id,`합! ${t.map(x=>x+1).join('-')}${mini(t)}`,true,'+1');render();schedule(c);return}
    S.sc[c.id]+=3;flash(`${N}: 결! (+3)`,'ai');addLog(c.id,'결!',true,'+3');render();endRound();
  }
  function claim(){
    const t=S.sel.slice().sort((a,b)=>a-b),k=t.join('-');S.sel=[];
    const dup=S.found.some(f=>f.k===k),ok=valid(...t.map(i=>S.cards[i]))&&!dup;
    if(ok){S.found.push({k,w:'p',id:'me'});S.sc.me++;flash(`합! ${t.map(x=>x+1).join('-')} (+1)`,'good')}
    else{S.sc.me--;flash(dup?'이미 나온 합이에요 (−1)':'합이 아니에요 (−1)','bad')}
    addLog('me',`합! ${t.map(x=>x+1).join('-')}${mini(t)}${ok?'':dup?' (이미 나옴)':' (합 아님)'}`,ok,ok?'+1':'−1');
    render();
  }
  function gyeol(){
    if(S.done)return;
    if(unfound().length){S.sc.me--;flash('아직 합이 남았어요 (−1)','bad');addLog('me','결! (합이 남아 있었어요)',false,'−1');render();return}
    S.sc.me+=3;flash('결! (+3)','good');addLog('me','결!',true,'+3');render();endRound();
  }
  const ranking=()=>Object.keys(S.sc).sort((a,b)=>S.sc[b]-S.sc[a]||Math.random()-.5);
  function endRound(){
    S.done=true;Object.values(T).forEach(clearTimeout);
    setTimeout(()=>{
      if(!alive)return;
      if(S.round>=ROUNDS){
        if(!MULTI){const a=S.sc[AIS[0].id],m=S.sc.me;ctx.end(m>a?'win':m<a?'lose':'draw',`최종 점수 나 ${m} : ${a} ${GA.esc(AIS[0].name)}`);return}
        const r=ranking(),pos=r.indexOf('me')+1;ctx.end(pos===1?'win':pos<=3?'draw':'lose',`${S.sc.me}점 · ${r.length}명 중 ${pos}위`,{ranking:r,scores:Object.fromEntries(r.map(id=>[id,`${S.sc[id]}점`]))});return;
      }
      S.log.unshift(`<b>${S.round}판 종료</b> 이 판의 합은 모두 ${S.sets.length}개였어요`);
      S.round++;deal();S.done=false;flash(`${S.round}판 시작!`,'good');render();AIS.forEach(schedule);
    },1800);
  }
  function hint(){
    if(S.done||S.hint>=0||!ctx.spend(1))return;
    const u=unfound();
    if(!u.length){flash('남은 합이 없어요. 결을 외치세요!','good');return}
    S.hint=+GA.pick(u).split('-')[Math.floor(Math.random()*3)];addLog('me',`힌트 사용 (${S.hint+1}번 카드)`,true,'가넷 −1');render();
    setTimeout(()=>{if(alive){S.hint=-1;render()}},3600);
  }
  function render(){
    $('pS').textContent=S.sc.me;$('rd').textContent=`${S.round} / ${ROUNDS}판`;
    if(MULTI){const r=ranking();$('pR').textContent=`${r.indexOf('me')+1}위`;$('mini').innerHTML=r.slice(0,6).map((id,i)=>`<span class="${id==='me'?'me':''}">${i+1}. ${nm(id)} ${S.sc[id]}</span>`).join('')}
    else $('aS').textContent=S.sc[AIS[0].id];
    $('grid').innerHTML=S.cards.map((c,i)=>`<button class="cd9 ${BG[c.b]}${S.sel.includes(i)?' on':''}${S.hint===i?' hint':''}" data-i="${i}" aria-label="${i+1}번 ${CN[c.c]} ${SH[c.s]}, ${BN[c.b]} 배경" ${S.done?'disabled':''}><span class="n">${i+1}</span>${shape(c.s,c.c)}</button>`).join('');
    $('found').innerHTML=S.found.map(f=>`<span class="${f.w}">${f.k.split('-').map(x=>+x+1).join('-')}${MULTI?' · '+nm(f.id):''}</span>`).join('')||'<span style="border:0;color:var(--dim)">아직 나온 합이 없어요</span>';
    $('log').innerHTML=S.log.map(l=>`<li>${l}</li>`).join('')||'<li>아직 기록이 없어요.</li>';
    $('gy').disabled=!!S.done;$('hint').disabled=!!S.done||ctx.gar<1||S.hint>=0;
  }
  $('grid').onclick=e=>{const b=e.target.closest('.cd9');if(!b||S.done)return;const i=+b.dataset.i;S.sel=S.sel.includes(i)?S.sel.filter(x=>x!==i):[...S.sel,i];if(S.sel.length===3)claim();else render()};
  $('gy').onclick=gyeol;$('hint').onclick=hint;
  init();
  return ()=>{alive=false;Object.values(T).forEach(clearTimeout);clearTimeout(flT)};
}
GA.register({id:'gyeol',title:'결! 합!',sub:'9장 카드에서 속성이 맞는 세 장을 누가 더 빨리 찾나',desc:'도형·색·배경이 모두 같거나 모두 다른 세 장을 찾아 외쳐요.',tags:['1:1','전원','순발력'],
  art:`<svg viewBox="0 0 120 80"><rect x="10" y="14" width="30" height="30" rx="5" fill="#15171c"/><circle cx="25" cy="29" r="9" fill="#ff3b55"/><rect x="45" y="14" width="30" height="30" rx="5" fill="#7d8491"/><path d="M60 19l10 18H50z" fill="#ffd23a"/><rect x="80" y="14" width="30" height="30" rx="5" fill="#f3f5f8"/><rect x="88" y="22" width="14" height="14" fill="#3a8bff"/><text x="60" y="68" font-family="Black Han Sans" font-size="16" fill="#f2c14e" text-anchor="middle">합!</text></svg>`,
  rules:['9장 카드에서 속성이 모두 같거나 모두 다른 세 장(합)을 찾아요. +1, 틀리면 −1.','남은 합이 없을 때 "결!" +3, 아니면 −1.','상대도 실시간으로 합을 찾아요. 레벨이 높을수록 빨라요.','가넷: 힌트 — 남은 합에 속한 카드 한 장을 깜빡여 줘요.'],
  opts:[{k:'mm',l:'인원',v:[['1v1','1:1'],['all','12명 전원']],d:'1v1'},{k:'rounds',l:'판 수',v:[[3,'3판'],[5,'5판']],d:3},{k:'gar',l:'시작 가넷',v:[[0,'0'],[1,'1'],[3,'3']],d:1}],mount});
}
