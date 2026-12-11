/* 수식 경매 (전원 참가, 아케이드 규칙) */
{
const GA=window.GA,esc=GA.esc;
const css=`
.fx .tgt{display:grid;grid-template-columns:auto minmax(0,1fr);gap:16px;align-items:center;margin:14px 0;padding:14px 0;border-block:1px solid var(--line)}
.fx .lotc{width:clamp(92px,24vw,116px);aspect-ratio:1;border-radius:22px;display:grid;place-items:center;background:radial-gradient(circle at 40% 30%,#ffe7a3,#e0a92e 55%,#7a5510);box-shadow:0 0 36px rgba(242,193,78,.4)}
.fx .lotc.op{background:radial-gradient(circle at 40% 30%,#bcd9ff,#3f7ae0 55%,#14306b);box-shadow:0 0 36px rgba(91,155,255,.4)}
.fx .lotc b{font-family:"Black Han Sans",sans-serif;font-size:clamp(44px,12vw,60px);color:#fff;text-shadow:0 3px 0 rgba(0,0,0,.3)}
.fx .tv{font-family:"Black Han Sans",sans-serif;font-size:34px;color:var(--gold2);line-height:1}
.fx .eq{font-family:"Black Han Sans",sans-serif;font-size:22px;margin-top:6px;letter-spacing:.04em}
.fx .hand{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}
.fx .hand i{font-style:normal;min-width:34px;height:40px;border-radius:10px;display:grid;place-items:center;font-weight:800;font-size:18px;background:rgba(242,193,78,.16);border:1px solid rgba(242,193,78,.5)}
.fx .hand i.o{background:rgba(91,155,255,.16);border-color:rgba(91,155,255,.5)}
.fx .queue{display:flex;gap:4px;flex-wrap:wrap;margin-top:6px}
.fx .queue i{min-width:26px;height:26px;border-radius:8px;display:grid;place-items:center;font-style:normal;font-size:12px;font-weight:700;border:1px solid var(--line);color:var(--dim)}
.fx .queue i.now{border-color:var(--gold);color:#fff;background:rgba(242,193,78,.25)}.fx .queue i.done{opacity:.35}
`;
const OPS=['+','−','×'];
const ap=(a,o,b)=>o==='+'?a+b:o==='−'?a-b:a*b;
/* 숫자와 기호를 번갈아 놓고 왼쪽부터 계산할 때 목표에 가장 가까운 식 */
function best(nums,ops,T){
  let bv=null,be='',bd=Infinity;
  if(!nums.length)return {v:null,e:'',d:Infinity};
  const un=nums.map(()=>false),uo=ops.map(()=>false);
  function dfs(v,e,depth){
    const d=Math.abs(v-T);if(d<bd||(d===bd&&e.length<be.length)){bd=d;bv=v;be=e}
    if(bd===0||depth>7)return;
    const triedO=new Set();
    for(let i=0;i<ops.length;i++){if(uo[i]||triedO.has(ops[i]))continue;triedO.add(ops[i]);uo[i]=true;
      const triedN=new Set();
      for(let j=0;j<nums.length;j++){if(un[j]||triedN.has(nums[j]))continue;triedN.add(nums[j]);un[j]=true;dfs(ap(v,ops[i],nums[j]),`${e} ${ops[i]} ${nums[j]}`,depth+1);un[j]=false;if(bd===0)break}
      uo[i]=false;if(bd===0)break}
  }
  const tried=new Set();
  for(let j=0;j<nums.length;j++){if(tried.has(nums[j]))continue;tried.add(nums[j]);un[j]=true;dfs(nums[j],String(nums[j]),0);un[j]=false;if(bd===0)break}
  return {v:bv,e:be,d:bd};
}
function mount(root,ctx){
  const K=GA.mmKit(ctx),{field,ids,chOf,nm,allies,pairs,betray,later,$}=K;
  if(!document.getElementById('css-fx')){const st=document.createElement('style');st.id='css-fx';st.textContent=css;document.head.appendChild(st)}
  const N=ctx.set.lots||12,COINS=20;
  root.innerHTML=`<div class="mm fx"><section class="table">
    <div class="top"><div><span class="note" style="margin:0">수식 경매 · <span id="lotL"></span></span><div class="tv">목표 <span id="tgt"></span></div></div><div class="note" style="margin:0;text-align:right">남은 코인 <b id="coins" style="color:var(--gold2);font-size:22px"></b><br>순위 <b id="rank"></b></div></div>
    <div class="tgt"><div class="lotc" id="lotc"><b id="lot"></b></div><div><strong>내 최선의 식</strong><div class="eq" id="eq"></div><small class="note" id="dist" style="margin:0"></small><div class="hand" id="hand"></div><div class="queue" id="queue"></div></div></div>
    <div class="step" id="bidBox"><div class="stepv"><span id="bidV">0</span><small>내 입찰 코인</small></div><button data-d="-5">−5</button><button data-d="-1">−1</button><button data-d="1">+1</button><button data-d="5">+5</button></div>
    <div class="tools"><button class="gbtn" id="decl" aria-pressed="false" ${allies.size?'':'hidden'}>연합에 양보 요청</button><button class="gbtn" id="peek">가넷 1개로 다음 카드 3장 보기</button></div>
    <button class="act go" id="go" style="width:100%;margin-top:12px">입찰</button>
    <p class="result" id="result" style="margin-top:12px"></p></section>
    <div class="panel"><h3 id="ldH">순위</h3><table class="lead" id="lead"></table></div>
    <div id="ally"></div>
    <details class="rules"><summary>게임 규칙</summary><ul>
      <li>목표 숫자가 공개돼요. 모두 숫자 카드 1장을 받고 코인 ${COINS}개로 시작해요.</li>
      <li>숫자(1~9)와 기호(+ − ×) 카드 ${N}장이 하나씩 경매에 나와요. 모두 몰래 입찰하고, 가장 많이 쓴 한 명이 가져가며 그 금액을 내요. 최고 입찰이 동률이면 유찰.</li>
      <li>경매가 끝나면 가진 카드로 숫자-기호-숫자… 순서의 식을 만들어요. 계산은 왼쪽부터 차례대로 해요. 모든 카드를 쓸 필요는 없어요. 가장 좋은 식은 자동으로 찾아 줘요.</li>
      <li>목표에 가장 가까운 사람이 1위. 차이가 같으면 남은 코인이 많은 사람이 앞서요.</li>
      <li>연합에 양보를 요청하면 연합은 그 카드에 입찰하지 않아요(배신 가능). 가넷 1개로 다음 카드 3장을 미리 볼 수 있어요.</li>
      <li>아케이드 규칙으로 재구성했어요.</li></ul></details>
    <section style="margin-top:14px"><h3 style="margin:0 0 8px;font-size:18px">기록</h3><ul class="log" id="log"></ul></section></div>`;
  let S,AP=null;
  const P=id=>S.pl[id];
  const rd=()=>1+Math.floor(Math.random()*9);
  const bestOf=(id,extra)=>{const p=P(id),n=p.n.slice(),o=p.o.slice();if(extra!==undefined)(typeof extra==='number'?n:o).push(extra);return best(n,o,S.T)};
  function init(){
    const lots=[];const nOps=Math.round(N*.42);for(let i=0;i<N;i++)lots.push(i<nOps?GA.pick(OPS):rd());
    S={T:24+Math.floor(Math.random()*50),lots:GA.shuffle(lots),i:0,pl:{},bid:0,decl:false,peek:-1,phase:'bid',last:null,log:[]};
    if(!S.lots.slice(0,4).some(x=>typeof x!=='number'))S.lots[1]='×';
    for(const id of ids)S.pl[id]={coins:COINS,n:[rd()],o:[]};
    for(const id of ids)P(id).b=bestOf(id);
    render();
  }
  function aiBid(id,lot,left){
    const c=chOf(id),p=P(id),now=p.b.d,w=bestOf(id,lot).d;
    let gain=Math.max(0,now-w);
    gain+=typeof lot==='number'?(p.o.length>p.n.length-1?2:.6):(p.n.length>p.o.length+1?2:.8);
    const urg=Math.min(1.6,.6+3/left);
    let b=Math.round(Math.min(p.coins*.55,gain*(c.lv==='p'?.9:c.lv==='a'?.75:.4+Math.random()*.8))*urg*(.8+Math.random()*.4));
    if(c.lv!=='b'&&now===0)b=0;
    b=Math.max(0,Math.min(p.coins,b));
    const mate=pairs[id];if(mate&&P(mate).b.d>now&&Math.random()<.6)b=0;
    if(S.decl&&allies.has(id)){if(betray(id))S.betrayed.push(id);else b=0}
    return b;
  }
  function place(){
    if(S.phase!=='bid')return;
    const lot=S.lots[S.i],left=N-S.i;S.betrayed=[];
    const bids={me:Math.min(S.bid,P('me').coins)};
    for(const c of field)bids[c.id]=aiBid(c.id,lot,left);
    const max=Math.max(...Object.values(bids)),top=Object.keys(bids).filter(k=>bids[k]===max);
    let w=null;
    if(max>0&&top.length===1){w=top[0];const p=P(w);p.coins-=max;(typeof lot==='number'?p.n:p.o).push(lot);p.b=bestOf(w)}
    for(const b of S.betrayed){GA.setTrust(b,K.trust(b)-.05);S.log.unshift(`<b>${S.i+1}번</b> 배신! ${nm(b)}가 약속을 어기고 ${bids[b]}코인을 걸었어요.`)}
    S.log.unshift(`<b>${S.i+1}번 [${lot}]</b> ${w?`${nm(w)} 낙찰 · ${max}코인`:max>0?`최고 ${max}코인 동률 → 유찰`:'입찰 없음 → 유찰'} · 내 입찰 ${bids.me}`);
    S.last={bids,w,max,lot};S.phase='show';render();
    later(next,2400);
  }
  function next(){
    S.i++;S.bid=0;S.decl=false;
    if(S.i>=N){
      S.phase='end';render();
      const sc=id=>-P(id).b.d;
      K.finish(K.rankBy(sc,id=>P(id).coins),`${P('me').b.v===null?'식 없음':`${P('me').b.e} = ${P('me').b.v}`} (목표 ${S.T})`,id=>`차이 ${P(id).b.d}`);return;
    }
    S.phase='bid';render();
  }
  function render(){
    const me=P('me'),bid=S.phase==='bid',lot=S.lots[Math.min(S.i,N-1)];
    const rank=K.rankBy(id=>-P(id).b.d,id=>P(id).coins);
    $('lotL').textContent=`${Math.min(S.i+1,N)} / ${N}번 카드`;$('tgt').textContent=S.T;$('coins').textContent=me.coins;$('rank').textContent=`${rank.indexOf('me')+1} / ${ids.length}`;
    $('lot').textContent=S.phase==='end'?'끝':lot;$('lotc').className='lotc'+(typeof lot==='number'||S.phase==='end'?'':' op');
    $('eq').textContent=me.b.v===null?'-':`${me.b.e} = ${me.b.v}`;$('dist').textContent=`목표와 차이 ${me.b.d}`;
    $('hand').innerHTML=me.n.map(x=>`<i>${x}</i>`).join('')+me.o.map(x=>`<i class="o">${x}</i>`).join('');
    $('queue').innerHTML=S.lots.map((x,i)=>`<i class="${i<S.i?'done':i===S.i&&S.phase!=='end'?'now':''}">${i<=S.i||i<=S.peek?x:'?'}</i>`).join('');
    S.bid=Math.max(0,Math.min(S.bid,me.coins));$('bidV').textContent=S.bid;
    $('bidBox').querySelectorAll('button').forEach(b=>b.disabled=!bid);
    $('go').disabled=!bid;$('go').textContent=bid?`${S.bid}코인 입찰`:S.phase==='show'?'다음 카드 준비 중…':'경매 종료';
    $('decl').hidden=!allies.size;$('decl').setAttribute('aria-pressed',S.decl);$('decl').disabled=!bid;
    $('peek').disabled=!bid||S.peek>=S.i+3||S.i+1>=N||ctx.gar<1;
    if(bid){const w=bestOf('me',lot);$('result').textContent=w.d<me.b.d?`이 카드를 얻으면 차이 ${me.b.d} → ${w.d}`:'이 카드로는 지금 식이 좋아지지 않아요.'}
    else if(S.last&&S.phase==='show')$('result').textContent=S.last.w?`${S.last.w==='me'?'낙찰!':`${chOf(S.last.w).name} 낙찰.`} ${S.last.max}코인`:'유찰됐어요.';
    else $('result').textContent=`최종: 목표와 차이 ${me.b.d}`;
    const show=S.phase==='show'&&S.last;
    $('ldH').textContent=show?'이번 카드 입찰 결과':S.phase==='end'?'최종 식':'순위 (지금 최선의 식 기준)';
    $('lead').innerHTML=show?K.table(Object.keys(S.last.bids).sort((a,b)=>S.last.bids[b]-S.last.bids[a]).map(id=>({id,cls:id===S.last.w?'win':'',cells:[`${S.last.bids[id]}코인`]})))
      :K.table(rank.map((id,i)=>({id,n:i+1,cells:[S.phase==='end'||id==='me'?esc(P(id).b.v===null?'-':`${P(id).b.e} = ${P(id).b.v}`):`카드 ${P(id).n.length+P(id).o.length}장`,`차이 ${P(id).b.d}`,`코인 ${P(id).coins}`]})));
    $('log').innerHTML=S.log.map(l=>`<li>${l}</li>`).join('')||`<li>목표 숫자는 ${S.T}이에요.</li>`;
  }
  $('bidBox').onclick=e=>{const b=e.target.closest('button[data-d]');if(!b||S.phase!=='bid')return;S.bid+=+b.dataset.d;render()};
  $('decl').onclick=()=>{if(S.phase!=='bid')return;S.decl=!S.decl;render()};
  $('peek').onclick=()=>{if(S.phase!=='bid'||!ctx.spend(1))return;S.peek=Math.min(N-1,S.i+3);S.log.unshift('가넷 1개로 다음 카드 3장을 봤어요.');render()};
  $('go').onclick=place;
  AP=K.panel({game:'수식 경매',
    help:['"이번 카드 양보해": 연합은 이번 카드에 입찰하지 않아요(배신 가능).','"카드 하나 줘": 연합이 가진 카드 중 내 식에 가장 도움이 되는 걸 한 장 줘요(게임당 1번).'],
    signals:[{k:'yield',label:'이번 카드 양보해',when:()=>S.phase==='bid'&&!S.decl},{k:'gift',label:'카드 하나 줘',when:()=>S.phase!=='end'&&!S.gift}],
    onSignal(k){
      if(k==='yield'){S.decl=true;render();return {}}
      if(k==='gift'){S.gift=true;let best=null;
        for(const a of allies){if(betray(a,1.3))continue;const p=P(a);[...p.n.map((x,i)=>['n',i,x]),...p.o.map((x,i)=>['o',i,x])].forEach(([t,i,x])=>{const d=bestOf('me',x).d;if(!best||d<best.d)best={a,t,i,x,d}})}
        if(!best||best.d>=P('me').b.d)return {fail:'연합 카드 중에 지금 식을 좋게 하는 카드가 없거나, 아무도 주지 않았어요.'};
        const p=P(best.a);(best.t==='n'?p.n:p.o).splice(best.i,1);p.b=bestOf(best.a);(best.t==='n'?P('me').n:P('me').o).push(best.x);P('me').b=bestOf('me');
        S.log.unshift(`${nm(best.a)}가 [${best.x}] 카드를 줬어요.`);render();return {say:{[best.a]:`[${best.x}] 카드 가져가요. 이걸로 차이가 ${best.d}로 줄 거예요.`}}}
    },
    brief:()=>`목표 ${S.T}, 플레이어 카드 숫자 ${P('me').n.join(',')} 기호 ${P('me').o.join(',')||'없음'}, 현재 경매 카드 [${S.lots[Math.min(S.i,N-1)]}].`,onChange:render});
  init();
  return K.stop;
}
GA.register({id:'formula',title:'수식 경매',sub:'숫자와 기호 카드를 경매로 모아 목표 숫자를 만드는 게임',desc:'숫자와 + − × 카드를 몰래 입찰로 사서, 목표에 가장 가까운 식을 만든 사람이 이겨요.',tags:['전원 참가','경매','계산'],multi:true,field:true,
  art:`<svg viewBox="0 0 120 80"><rect x="10" y="20" width="28" height="36" rx="8" fill="#e0a92e"/><rect x="46" y="20" width="28" height="36" rx="8" fill="#3f7ae0"/><rect x="82" y="20" width="28" height="36" rx="8" fill="#e0a92e"/><text x="24" y="45" text-anchor="middle" font-size="20" font-weight="800" fill="#fff">7</text><text x="60" y="45" text-anchor="middle" font-size="20" font-weight="800" fill="#fff">×</text><text x="96" y="45" text-anchor="middle" font-size="20" font-weight="800" fill="#fff">6</text></svg>`,
  rules:['목표 숫자가 공개되고, 숫자·기호 카드가 하나씩 경매에 나와요.','모두 몰래 입찰해서 가장 많이 쓴 한 명이 가져가요. 동률이면 유찰.','끝나면 카드로 식을 만들어 왼쪽부터 계산해요. 목표에 가장 가까운 사람이 1위.','연합 양보 요청과 가넷 미리보기를 쓸 수 있어요.'],
  opts:[{k:'lots',l:'카드 수',v:[[10,'10장'],[12,'12장'],[14,'14장']],d:12}],mount});
}
