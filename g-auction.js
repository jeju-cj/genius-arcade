/* 블라인드 경매 (전원 참가, 아케이드 오리지널) */
{
const GA=window.GA,esc=GA.esc;
const css=`
.au .top{display:flex;justify-content:space-between;align-items:flex-end;gap:10px;flex-wrap:wrap}
.au .big{font-family:"Black Han Sans",sans-serif;font-size:clamp(30px,7vw,42px);line-height:1;color:var(--gold2)}
.au .lot{display:grid;grid-template-columns:auto minmax(0,1fr);gap:16px;align-items:center;margin:14px 0;padding:14px 0;border-block:1px solid var(--line)}
.au .gemc{width:clamp(92px,24vw,120px);aspect-ratio:1;border-radius:24px;display:grid;place-items:center;background:radial-gradient(circle at 40% 30%,#ff8aa0,#d4213f 55%,#6e0a1c);box-shadow:0 0 40px rgba(255,77,106,.45),inset 0 -6px 0 rgba(0,0,0,.25)}
.au .gemc b{font-family:"Black Han Sans",sans-serif;font-size:clamp(42px,11vw,56px);color:#fff;text-shadow:0 3px 0 rgba(0,0,0,.3)}
.au .gemc small{display:block;text-align:center;font-size:12px;color:#ffe0e6;margin-top:-8px}
.au .queue{display:flex;gap:4px;flex-wrap:wrap;margin-top:6px}
.au .queue i{min-width:26px;height:26px;border-radius:8px;display:grid;place-items:center;font-style:normal;font-size:12px;font-weight:700;border:1px solid var(--line);color:var(--dim)}
.au .queue i.now{border-color:var(--gar2);color:#fff;background:rgba(212,33,63,.3)}.au .queue i.done{opacity:.35}
.au .bid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr)) ;gap:6px;margin-top:10px}
.au .bid button{min-height:46px;border-radius:12px;border:1px solid var(--line);background:var(--panel);font-weight:700;font-size:16px}
.au .bidv{grid-column:1/-1;text-align:center;font-family:"Black Han Sans",sans-serif;font-size:40px;line-height:1.1}
.au .bidv small{display:block;font-family:"Noto Sans KR";font-size:13px;color:var(--dim)}
.au .tools{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}
.au .tools .gbtn[aria-pressed=true]{border-color:var(--gold);background:rgba(242,193,78,.18)}
.au .panel{margin-top:14px;border:1px solid var(--line);border-radius:18px;padding:14px;background:linear-gradient(180deg,rgba(150,175,220,.08),rgba(150,175,220,.02))}
.au .panel h3{margin:0 0 4px;font-size:18px}
.au .npcs{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:6px;margin-top:8px}
.au .np{display:grid;grid-template-columns:32px minmax(0,1fr);gap:8px;align-items:center;text-align:left;border:1px solid var(--line);border-radius:12px;background:var(--panel);padding:6px 8px}
.au .np .av{width:32px;height:32px}.au .np b{font-size:13px;display:block}.au .np small{font-size:11px;color:var(--dim)}
.au .np.on{border-color:var(--gar2);background:rgba(212,33,63,.14)}.au .np:disabled{opacity:.4}
.au .lead{width:100%;border-collapse:collapse;font-size:14px}.au .lead td{padding:6px 4px;border-bottom:1px solid var(--line)}.au .lead td.r{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}
.au .lead tr.me td{background:rgba(242,193,78,.08)}.au .lead tr.win td{color:var(--gold2);font-weight:700}
.au .lead .av{width:24px;height:24px;display:inline-block;vertical-align:middle;margin-right:6px}
.au .tag{font-size:11px;font-weight:700;border:1px solid var(--gold);color:var(--gold2);border-radius:999px;padding:0 6px;margin-left:4px}
`;
const BETRAY={'의리':.04,'겁쟁이':.12,'계산':.1,'기회':.3,'변덕':.25};
const BASE={'의리':.85,'겁쟁이':.7,'계산':.6,'기회':.55,'변덕':.5};
function mount(root,ctx){
  const $=GA.$,COINS=30;
  if(!document.getElementById('css-au')){const st=document.createElement('style');st.id='css-au';st.textContent=css;document.head.appendChild(st)}
  const field=(ctx.field||ctx.npcs).slice(),ids=['me',...field.map(c=>c.id)],chOf=id=>field.find(c=>c.id===id);
  const meN=ctx.me?esc(ctx.me.name):'나',nm=id=>id==='me'?meN:esc(chOf(id).name);
  const av=id=>id==='me'?(ctx.me?GA.avatar({g:ctx.me.g,c1:ctx.me.c1,c2:ctx.me.c2}):''):GA.avatar(chOf(id));
  const allies=new Set((ctx.allies||[]).filter(id=>chOf(id)));
  const N=ctx.set.lots||Math.max(8,ids.length);
  const pairs={};
  if(ctx.npcAllies){for(const [a,b] of Object.entries(ctx.npcAllies))if(chOf(a)&&chOf(b))pairs[a]=b}
  else{const sh=GA.shuffle(field.map(c=>c.id));for(let i=0;i+1<sh.length;i+=2)if(Math.random()<.4){pairs[sh[i]]=sh[i+1];pairs[sh[i+1]]=sh[i]}}
  root.innerHTML=`<div class="au"><section class="table">
    <div class="top"><div><span class="note" style="margin:0">블라인드 경매 · <span id="lotL"></span></span><div class="big" id="score"></div><small class="note" style="margin:0">내 점수 = 가져온 물건 가치의 합</small></div><div class="note" style="margin:0;text-align:right">남은 코인 <b id="coins" style="color:var(--gold2)"></b><br>순위 <b id="rank" style="color:var(--ink)"></b></div></div>
    <div class="lot"><div class="gemc"><div><b id="val"></b><small>가넷 물건</small></div></div><div><strong id="lotT"></strong><p class="note" style="margin:4px 0 0">모두 몰래 코인을 걸어요. 다른 사람과 같은 금액이 아닌 입찰 중 가장 큰 사람이 가져가요. 남은 코인은 점수가 아니니 아끼지 마세요.</p><small class="note" style="display:block;margin-top:6px">경매 순서 (숫자 = 물건 가치)</small><div class="queue" id="queue"></div></div></div>
    <div class="bid" id="bidBox"><div class="bidv"><span id="bidV">0</span><small>내 입찰 코인</small></div><button data-d="-5">−5</button><button data-d="-1">−1</button><button data-d="1">+1</button><button data-d="5">+5</button></div>
    <div class="tools"><button class="gbtn" id="decl" aria-pressed="false" ${allies.size?'':'hidden'}>연합에 양보 요청 (이건 내 거야)</button></div>
    <button class="act go" id="go" style="width:100%;margin-top:12px">입찰</button>
    <p class="result" id="result" style="margin-top:12px"></p></section>
    <div class="panel"><h3>뒷거래 (매수)</h3><p class="note" style="margin:0">코인을 주고 이번 물건에 입찰하지 말아 달라고 부탁해요. 받아 주는지는 성격과 신뢰에 달렸고, 돈만 받고 배신할 수도 있어요. 물건마다 한 명에게만.</p>
      <div class="npcs" id="npcs"></div><div class="tools" id="bribeBox"></div></div>
    <div class="panel"><h3 id="bidsH">점수 순위</h3><table class="lead" id="lead"></table></div>
    <div id="ally"></div>
    <details class="rules"><summary>게임 규칙</summary><ul>
      <li>참가자 모두 코인 ${COINS}개로 시작해요. 가치가 1~${Math.max(10,N)}인 가넷 물건 ${N}개가 하나씩 경매에 나와요. 앞으로 나올 물건 순서는 공개돼요.</li>
      <li>물건마다 모두 몰래 입찰해요. <b>남과 겹치지 않은 입찰 중 가장 높은 사람</b>이 물건을 가져가고 입찰한 코인을 내요. 예: 12·12·9·7이면 12끼리 부딪혀서 9를 쓴 사람이 9코인에 가져가요. 겹치지 않은 입찰이 없으면 유찰이에요.</li>
      <li>최종 점수는 <b>가져온 물건 가치의 합</b>이에요. 남은 코인은 점수가 아니라 동점일 때만 따져요. 아끼기만 하면 지고, 다 쓰면 끝이에요.</li>
      <li>연합에게 양보를 요청하면 연합은 그 물건에 입찰하지 않아요. 하지만 배신할 수도 있어요. 캐릭터끼리도 서로 양보해요.</li>
      <li>뒷거래: 코인을 주고 한 명에게 입찰하지 말아 달라고 부탁할 수 있어요.</li>
      <li>아케이드 오리지널 규칙이에요.</li></ul></details>
    <section style="margin-top:14px"><h3 style="margin:0 0 8px;font-size:18px">기록</h3><ul class="log" id="log"></ul></section></div>`;
  let S,alive=true,timer=null,AP=null;
  const P=id=>S.pl[id],score=id=>P(id).pts;
  function init(){
    S={lots:GA.shuffle(Array.from({length:Math.max(10,N)},(_,i)=>i+1)).slice(0,N),i:0,pl:{},bid:0,decl:false,bribe:null,sel:null,phase:'bid',last:null,log:[]};
    for(const id of ids)S.pl[id]={coins:COINS,pts:0,won:[]};
    render();
  }
  const trust=id=>GA.getTrust(id,{'의리':.6,'겁쟁이':.5,'계산':.5,'기회':.45,'변덕':.5}[chOf(id).per]);
  function aiBid(id,v,left,decl){
    const c=chOf(id),p=P(id),lv=c.lv;
    const rem=S.lots.slice(S.i).reduce((a,b)=>a+b,0);
    let b;
    if(left<=1)b=p.coins;
    else{
      const agg=lv==='p'?1.7:lv==='a'?1.45:.6+Math.random()*1.4;
      b=p.coins*v/rem*agg*(.8+Math.random()*.4);
      if(lv!=='b'&&v<=rem/left*.6)b*=.4;          /* 작은 물건은 가볍게 */
      b=Math.round(b)+(lv==='p'&&Math.random()<.5?1:0); /* 겹침 피하기 */
    }
    b=Math.max(0,Math.min(p.coins,b));
    /* 캐릭터끼리의 양보: 둘 중 덜 필요한 쪽이 접어요 */
    const mate=pairs[id];if(mate&&P(mate)&&(P(mate).coins>p.coins)&&Math.random()<.7)b=0;
    if(decl&&allies.has(id)){if(Math.random()<BETRAY[c.per])S.betrayed.push(id);else b=0}
    if(S.bribe&&S.bribe.id===id&&S.bribe.ok){if(Math.random()<BETRAY[c.per]*1.5)S.betrayed.push(id);else b=0}
    return b;
  }
  function bribe(n){
    if(S.phase!=='bid'||S.bribe||!S.sel||P('me').coins<n)return;
    const id=S.sel,c=chOf(id),me=P('me');
    const pr=Math.min(.95,BASE[c.per]*(.3+trust(id))+n*.07+(ctx.me&&ctx.me.style==='schemer'?.12:0));
    me.coins-=n;
    if(Math.random()<pr){P(id).coins+=n;S.bribe={id,n,ok:true};S.log.unshift(`<b>${S.i+1}번</b> ${nm(id)}에게 코인 ${n}개를 주고 양보를 약속받았어요.`);S.msg=`${chOf(id).name}: "${GA.pick(['좋아요, 이번엔 빠질게요.','거래 성립. 믿어도 돼요.','코인 고마워요.'])}"`;GA.setTrust(id,trust(id)+.04)}
    else{me.coins+=n;S.bribe={id,n:0,ok:false};S.msg=`${chOf(id).name}: "${GA.pick(['돈으로 사려고요? 사양할게요.','그건 좀 곤란해요.'])}"`;S.log.unshift(`<b>${S.i+1}번</b> ${nm(id)}가 매수를 거절했어요.`)}
    render();
  }
  function place(){
    if(S.phase!=='bid')return;
    const v=S.lots[S.i],left=N-S.i;S.betrayed=[];
    const bids={me:Math.min(S.bid,P('me').coins)};
    for(const c of field)bids[c.id]=aiBid(c.id,v,left,S.decl);
    const R=GA.sealed(bids),winner=R.winner,max=R.price;
    if(winner){P(winner).coins-=max;P(winner).pts+=v;P(winner).won.push(v)}
    for(const b of S.betrayed){const c=chOf(b);GA.setTrust(b,trust(b)-.05);S.log.unshift(`<b>${S.i+1}번</b> 배신! ${esc(c.name)}가 약속을 어기고 ${bids[b]}코인을 걸었어요.`)}
    S.log.unshift(`<b>${S.i+1}번 물건 (가치 ${v})</b> ${R.clash.length?`${R.clash.join('·')}코인 겹침 → `:''}${winner?`${nm(winner)} 낙찰 · ${max}코인`:R.max>0?'단독 입찰이 없어 유찰':'아무도 입찰하지 않아 유찰'} · 내 입찰 ${bids.me}`);
    S.last={bids,winner,max,v};S.phase='show';render();
    timer=setTimeout(next,2600);
  }
  function next(){
    if(!alive)return;
    S.i++;S.bid=0;S.decl=false;S.bribe=null;S.sel=null;S.msg='';
    if(S.i>=N){
      S.phase='end';render();
      const r=ids.slice().sort((a,b)=>score(b)-score(a)||P(b).coins-P(a).coins||Math.random()-.5),pos=r.indexOf('me')+1;
      const res=ids.length===2?(pos===1?'win':'lose'):pos===1?'win':pos<=3?'draw':'lose';
      timer=setTimeout(()=>alive&&ctx.end(res,`${score('me')}점 · ${ids.length}명 중 ${pos}위`,{ranking:r,scores:Object.fromEntries(r.map(id=>[id,`${score(id)}점`]))}),1200);return;
    }
    S.phase='bid';render();
  }
  function render(){
    const me=P('me'),r=ids.slice().sort((a,b)=>score(b)-score(a)||P(b).coins-P(a).coins),v=S.lots[Math.min(S.i,N-1)];
    $('lotL').textContent=`${Math.min(S.i+1,N)} / ${N}번 물건`;$('score').textContent=`${score('me')}점`;$('coins').textContent=me.coins;$('rank').textContent=`${r.indexOf('me')+1} / ${ids.length}위`;
    $('val').textContent=S.phase==='end'?'끝':v;$('lotT').textContent=S.phase==='end'?'경매 종료':`이 물건을 가져가면 +${v}점`;
    $('queue').innerHTML=S.lots.map((x,i)=>`<i class="${i<S.i?'done':i===S.i&&S.phase!=='end'?'now':''}">${x}</i>`).join('');
    S.bid=Math.max(0,Math.min(S.bid,me.coins));$('bidV').textContent=S.bid;
    const bidding=S.phase==='bid';
    $('bidBox').querySelectorAll('button').forEach(b=>b.disabled=!bidding);
    $('go').disabled=!bidding;$('go').textContent=bidding?`${S.bid}코인 입찰`:S.phase==='show'?'다음 물건 준비 중…':'경매 종료';
    const d=$('decl');d.hidden=!allies.size;d.setAttribute('aria-pressed',S.decl);d.disabled=!bidding;
    if(S.last&&S.phase!=='bid'){const L=S.last;$('result').textContent=L.winner?`${L.winner==='me'?'낙찰!':`${chOf(L.winner).name} 낙찰.`} ${L.max}코인에 가치 ${L.v} 물건.`:'유찰됐어요.'}else $('result').textContent=S.msg||'';
    $('npcs').innerHTML=field.map(c=>`<button class="np${S.sel===c.id?' on':''}${allies.has(c.id)?' isally':''}" data-id="${c.id}" ${!bidding||S.bribe?'disabled':''}><span class="av">${GA.avatar(c)}</span><span><b>${esc(c.name)}${allies.has(c.id)?'<span class="allyb">연합</span>':''}</b><small>${c.per} · 코인 ${P(c.id).coins}</small></span></button>`).join('');
    $('bribeBox').innerHTML=S.sel&&bidding&&!S.bribe?[1,2,3,5].map(n=>`<button class="gbtn" data-n="${n}" ${me.coins<n?'disabled':''}>코인 ${n}개 주기</button>`).join(''):'';
    const show=S.phase==='show'&&S.last;
    $('bidsH').textContent=show?'이번 물건 입찰 결과':'점수 순위';
    $('lead').innerHTML=show?`<tbody>${Object.keys(S.last.bids).sort((a,b)=>S.last.bids[b]-S.last.bids[a]).map(id=>`<tr class="${id==='me'?'me':''}${id===S.last.winner?' win':''}"><td><span class="av">${av(id)}</span>${nm(id)}${allies.has(id)?'<span class="allyb">연합</span>':''}</td><td class="r">${S.last.bids[id]}코인</td></tr>`).join('')}</tbody>`
      :`<tbody>${r.map((id,i)=>`<tr class="${id==='me'?'me':''}"><td class="r" style="width:2em">${i+1}</td><td><span class="av">${av(id)}</span>${nm(id)}${allies.has(id)?'<span class="allyb">연합</span>':''}</td><td class="r">물건 ${P(id).won.length}개 · 코인 ${P(id).coins}</td><td class="r">${score(id)}점</td></tr>`).join('')}</tbody>`;
    $('log').innerHTML=S.log.map(l=>`<li>${l}</li>`).join('')||'<li>경매가 시작됐어요.</li>';
  }
  $('bidBox').onclick=e=>{const b=e.target.closest('button[data-d]');if(!b||S.phase!=='bid')return;S.bid+=+b.dataset.d;render()};
  $('decl').onclick=()=>{if(S.phase!=='bid')return;S.decl=!S.decl;render()};
  $('npcs').onclick=e=>{const b=e.target.closest('.np');if(!b||b.disabled)return;S.sel=S.sel===b.dataset.id?null:b.dataset.id;render()};
  $('bribeBox').onclick=e=>{const b=e.target.closest('button[data-n]');if(b)bribe(+b.dataset.n)};
  $('go').onclick=place;
  AP=GA.allyPanel({el:$('ally'),ctx,field,allies,game:'블라인드 경매',
    help:['"이번 물건 양보해": 연합은 이번 물건에 입찰하지 않아요(배신 가능). 위의 양보 요청 버튼과 같아요.','"코인 빌려줘": 코인이 가장 많은 연합이 3개를 보내 줘요(게임당 1번).','연합이 아니어도 아래 뒷거래로 코인을 주고 양보를 살 수 있어요.'],
    signals:[{k:'yield',label:'이번 물건 양보해',when:()=>S.phase==='bid'&&!S.decl},{k:'loan',label:'코인 빌려줘',when:()=>S.phase!=='end'&&!S.loan}],
    onSignal(k){
      if(k==='yield'){S.decl=true;render();return {}}
      if(k==='loan'){S.loan=true;const a=[...allies].sort((x,y)=>P(y).coins-P(x).coins)[0];if(P(a).coins<8||Math.random()<BETRAY[chOf(a).per]*1.5)return {fail:`${chOf(a).name}: "지금은 저도 코인이 필요해요."`};P(a).coins-=3;P('me').coins+=3;render();return {say:{[a]:'코인 3개 보냈어요. 잘 써요!'}}}
    },
    brief:()=>`${S.i+1}번 물건 가치 ${S.lots[Math.min(S.i,N-1)]}, 플레이어 코인 ${P('me').coins}.`,onChange:render});
  init();
  return ()=>{alive=false;clearTimeout(timer)};
}
GA.register({id:'auction',title:'블라인드 경매',sub:'몰래 입찰해서 가넷 물건을 싸게 모으는 전원 참가 경매',desc:'12명이 동시에 몰래 입찰해요. 연합의 양보 약속과 뒷거래가 승부를 가르죠.',tags:['전원 참가','경매','연합'],multi:true,field:true,
  art:`<svg viewBox="0 0 120 80"><path d="M60 10l22 16-22 32-22-32z" fill="#d4213f"/><path d="M60 10l22 16H38z" fill="#ff5c77"/><rect x="20" y="62" width="80" height="8" rx="4" fill="#f2c14e"/><path d="M92 30l14-14M98 36l14-14" stroke="#8fc2ff" stroke-width="4" stroke-linecap="round"/></svg>`,
  rules:['모두 코인 30개. 가치가 다른 가넷 물건이 하나씩 나오고, 모두 몰래 입찰해요.','남과 겹치지 않은 입찰 중 가장 높은 사람이 낙찰돼요. 최고액끼리 겹치면 그다음 단독 최고액이 가져가요.','점수 = 가져온 물건 가치의 합. 코인은 동점일 때만 따져요.','연합에 양보를 요청하거나, 코인을 주고 매수할 수 있어요. 배신도 있어요. 아케이드 오리지널 규칙.'],
  opts:[{k:'lots',l:'물건 수',v:[[0,'인원수만큼'],[8,'8개'],[12,'12개']],d:0}],mount});
}
