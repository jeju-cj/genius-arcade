/* 하우머치 (전원 참가, 아케이드 규칙) */
{
const GA=window.GA,esc=GA.esc;
const ITEMS=['청자 찻잔','금시계','명화 스케치','다이아 반지','고서 한 권','은 촛대','옥 도장','오르골','자개 함','골동 항아리','동전 수집첩','만년필'];
function mount(root,ctx){
  const K=GA.mmKit(ctx),{field,ids,chOf,nm,allies,pairs,betray,later,$}=K;
  const N=ctx.set.lots||8,COINS=60,NOISE=10;
  root.innerHTML=`<div class="mm hm"><section class="table">
    <div class="top"><div><span class="note" style="margin:0">하우머치 · <span id="lotL"></span></span><div class="big" id="score"></div><small class="note" style="margin:0">내 점수 (코인 + 산 물건의 진짜 가치)</small></div><div class="note" style="margin:0;text-align:right">남은 코인 <b id="coins" style="color:var(--gold2);font-size:22px"></b><br>순위 <b id="rank"></b></div></div>
    <div class="panel"><h3 id="item"></h3><p class="note" style="margin:0">진짜 가치는 10~50 사이예요. 공개 힌트는 정확하고, 감정 의견은 최대 ±${NOISE} 틀려요.</p>
      <div class="chips" id="pub"></div><div class="chips" id="hints"></div>
      <div class="tools"><button class="gbtn" id="appr">가넷 1개로 정밀 감정</button></div></div>
    <div class="panel"><h3>감정 의견 사기</h3><p class="note" style="margin:0">코인 2개를 주고 캐릭터 한 명의 감정 의견을 사요. 물건마다 한 번. 거짓말을 할 수도 있어요.</p><div class="npcs" id="npcs"></div></div>
    <div class="step" id="bidBox"><div class="stepv"><span id="bidV">0</span><small>내 입찰 코인</small></div><button data-d="-5">−5</button><button data-d="-1">−1</button><button data-d="1">+1</button><button data-d="5">+5</button></div>
    <button class="act go" id="go" style="width:100%;margin-top:12px">입찰</button>
    <p class="result" id="result" style="margin-top:12px"></p></section>
    <div class="panel"><h3 id="ldH">순위</h3><table class="lead" id="lead"></table></div>
    <div id="ally"></div>
    <details class="rules"><summary>게임 규칙</summary><ul>
      <li>모두 코인 ${COINS}개로 시작해요. 물건 ${N}개가 하나씩 경매에 나와요. 진짜 가치는 10~50 사이예요.</li>
      <li>물건마다 모두가 보는 <b>공개 힌트</b> 2개가 나와요(예: "22~37 사이", "끝자리는 홀수", "30보다 크다"). 공개 힌트는 항상 맞아요.</li>
      <li>물건마다 모두 몰래 감정 의견을 하나씩 받아요. 진짜 가치에서 최대 ±${NOISE}만큼 틀려요. 공개 힌트와 겹치는 범위를 찾아보세요.</li>
      <li><b>감정 의견 사기</b>: 코인 2개로 캐릭터 한 명의 의견을 사요(물건마다 한 번). 거짓말일 수도 있어요.</li>
      <li>연합은 자기 감정 의견을 알려 줘요(거짓일 수도 있어요). 가넷 1개로 정밀 감정(±2)을 받을 수 있어요.</li>
      <li>모두 몰래 입찰해서 <b>남과 겹치지 않은 입찰 중 가장 높은 사람</b>이 그 금액을 내고 물건을 가져가요. 최고액끼리 겹치면 그다음 단독 최고액이 가져가요.</li>
      <li>점수 = 남은 코인 + 산 물건들의 진짜 가치. 가치보다 비싸게 사면 손해예요. 1위가 승리.</li>
      <li>아케이드 규칙으로 재구성했어요.</li></ul></details>
    <section style="margin-top:14px"><h3 style="margin:0 0 8px;font-size:18px">기록</h3><ul class="log" id="log"></ul></section></div>`;
  let S,AP=null;
  const P=id=>S.pl[id],score=id=>P(id).coins+P(id).val;
  const est=v=>Math.max(5,v+Math.round((Math.random()*2-1)*NOISE));
  function init(){
    const names=GA.shuffle(ITEMS.slice());
    S={lots:Array.from({length:N},(_,i)=>({n:names[i%names.length],v:10+Math.floor(Math.random()*41)})),i:0,pl:{},bid:0,phase:'bid',last:null,log:[]};
    for(const id of ids)S.pl[id]={coins:COINS,val:0,items:[]};
    deal();render();
  }
  /* 공개 힌트: 범위·끝자리·기준값 중 2개, 항상 참 */
  function pubHints(v){
    const lo=Math.max(10,v-Math.floor(Math.random()*15)),hi=Math.min(50,lo+15);
    const t=Math.random()<.5&&v>15?v-1-Math.floor(Math.random()*8):v+1+Math.floor(Math.random()*8);
    const all=[{txt:`${lo}~${hi} 사이`,ok:x=>x>=lo&&x<=hi},{txt:`끝자리는 ${v%2?'홀수':'짝수'}`,ok:x=>x%2===v%2},
      t<v?{txt:`${t}보다 크다`,ok:x=>x>t}:{txt:`${t}보다 작다`,ok:x=>x<t},{txt:`끝자리는 ${v%10>=5?'5 이상':'5 미만'}`,ok:x=>(x%10>=5)===(v%10>=5)}];
    return GA.shuffle(all).slice(0,2);
  }
  /* 공개 힌트와 의견(±NOISE)에 맞는 값들의 평균 */
  function guess(es){
    const c=[];for(let x=10;x<=50;x++)if(S.pub.every(h=>h.ok(x))&&es.every(e=>Math.abs(x-e)<=NOISE))c.push(x);
    if(!c.length)return Math.round(es.reduce((a,b)=>a+b,0)/es.length);
    return c.reduce((a,b)=>a+b,0)/c.length;
  }
  function deal(){
    const v=S.lots[S.i].v;S.est={};for(const id of ids)S.est[id]=est(v);S.pub=pubHints(v);S.bought=false;
    S.hints=[{src:'내 감정',x:S.est.me}];
    for(const a of allies){const t=S.est[a],x=betray(a,1.2)?Math.max(5,t+(Math.random()<.5?-1:1)*(8+Math.floor(Math.random()*8))):t;S.hints.push({src:chOf(a).name+' (연합)',x});AP&&AP.ping(a,`${S.lots[S.i].n}, 제 감정은 ${x}이에요.`)}
    S.appr=false;S.bid=0;S.yield=false;S.bt=[];
  }
  function aiBid(id){
    const c=chOf(id),p=P(id),left=N-S.i;
    const es=[S.est[id]];const m=pairs[id];if(m&&c.lv!=='b')es.push(S.est[m]);
    const e=c.lv==='b'?S.est[id]:guess(es);
    const k=c.lv==='p'?.72+Math.random()*.12:c.lv==='a'?.68+Math.random()*.24:.5+Math.random()*.7;
    let b=Math.round(e*k);
    b=Math.min(b,Math.round(p.coins*(left<=2?1:.55)));
    return Math.max(0,Math.min(p.coins,b));
  }
  function place(){
    if(S.phase!=='bid')return;
    const L=S.lots[S.i],bids={me:Math.min(S.bid,P('me').coins)};
    for(const c of field){bids[c.id]=aiBid(c.id);if(S.yield&&allies.has(c.id)){if(betray(c.id)){S.bt.push(c.id)}else bids[c.id]=0}}
    for(const b of S.bt){GA.setTrust(b,K.trust(b)-.05);S.log.unshift(`배신! ${nm(b)}가 양보 약속을 어기고 ${bids[b]}코인을 걸었어요.`)}
    const R=GA.sealed(bids),w=R.winner,max=R.price;
    if(w){P(w).coins-=max;P(w).val+=L.v;P(w).items.push(L)}
    S.log.unshift(`<b>${S.i+1}. ${L.n} (진짜 ${L.v})</b> ${R.clash.length?`${R.clash.join('·')}코인 겹침 → `:''}${w?`${nm(w)} ${max}코인 낙찰 (${L.v-max>=0?'+':''}${L.v-max})`:'유찰'} · 내 입찰 ${bids.me}`);
    S.last={bids,w,max,v:L.v};S.phase='show';render();
    later(()=>{S.i++;if(S.i>=N){S.phase='end';render();K.finish(K.rankBy(score,id=>P(id).coins),`${score('me')}점`,id=>`${score(id)}점`)}else{deal();S.phase='bid';render()}},2600);
  }
  function render(){
    const me=P('me'),bid=S.phase==='bid',rank=K.rankBy(score),L=S.lots[Math.min(S.i,N-1)];
    $('lotL').textContent=`${Math.min(S.i+1,N)} / ${N}번 물건`;$('score').textContent=`${score('me')}점`;$('coins').textContent=me.coins;$('rank').textContent=`${rank.indexOf('me')+1} / ${ids.length}`;
    $('item').textContent=S.phase==='end'?'경매 종료':S.phase==='show'?`${L.n} · 진짜 가치 ${L.v}`:L.n;
    $('pub').innerHTML=S.phase==='end'?'':S.pub.map(h=>`<span class="chip" style="border-color:var(--gold);color:var(--gold2)">공개: ${h.txt}</span>`).join('');
    $('npcs').innerHTML=K.npcGrid(null,!bid||S.bought||me.coins<2,c=>`${c.per} · 코인 ${P(c.id).coins}`);
    $('hints').innerHTML=S.phase==='end'?'':S.hints.map(h=>`<span class="chip">${h.x}<small>${esc(h.src)}</small></span>`).join('');
    $('appr').disabled=!bid||S.appr||ctx.gar<1;
    S.bid=Math.max(0,Math.min(S.bid,me.coins));$('bidV').textContent=S.bid;
    $('bidBox').querySelectorAll('button').forEach(b=>b.disabled=!bid);
    $('go').disabled=!bid;$('go').textContent=bid?`${S.bid}코인 입찰`:S.phase==='show'?'다음 물건 준비 중…':'경매 종료';
    $('result').textContent=S.phase==='show'&&S.last?(S.last.w?`${S.last.w==='me'?'낙찰!':`${chOf(S.last.w).name} 낙찰.`} ${S.last.max}코인 → 가치 ${S.last.v}`:'유찰됐어요.'):S.phase==='end'?`최종 ${score('me')}점`:'';
    const show=S.phase==='show'&&S.last;
    $('ldH').textContent=show?'이번 물건 입찰 결과':'순위';
    $('lead').innerHTML=show?K.table(Object.keys(S.last.bids).sort((a,b)=>S.last.bids[b]-S.last.bids[a]).map(id=>({id,cls:id===S.last.w?'win':'',cells:[`${S.last.bids[id]}코인`]})))
      :K.table(rank.map((id,i)=>({id,n:i+1,cells:[`물건 ${P(id).items.length}개`,`코인 ${P(id).coins}`,`${S.phase==='end'||id==='me'?score(id)+'점':'?'}`]})));
    $('log').innerHTML=S.log.map(l=>`<li>${l}</li>`).join('')||'<li>감정 경매가 시작됐어요.</li>';
  }
  $('bidBox').onclick=e=>{const b=e.target.closest('button[data-d]');if(!b||S.phase!=='bid')return;S.bid+=+b.dataset.d;render()};
  $('appr').onclick=()=>{if(S.phase!=='bid'||S.appr||!ctx.spend(1))return;S.appr=true;const v=S.lots[S.i].v;S.hints.push({src:'정밀 감정',x:v+Math.round((Math.random()*2-1)*2)});render()};
  $('npcs').onclick=e=>{const b=e.target.closest('.np');if(!b||b.disabled||S.phase!=='bid'||S.bought||P('me').coins<2)return;const id=b.dataset.id;
    S.bought=true;P('me').coins-=2;P(id).coins+=2;const t=S.est[id],x=betray(id,1.6)?Math.max(5,t+(Math.random()<.5?-1:1)*(8+Math.floor(Math.random()*8))):t;
    S.hints.push({src:chOf(id).name+' (구매)',x});S.log.unshift(`${nm(id)}에게 감정 의견을 샀어요.`);render()};
  $('go').onclick=place;
  AP=K.panel({game:'하우머치',
    help:['물건마다 연합이 자기 감정 의견을 알려 줘요. 배신하면 크게 틀린 숫자를 말해요.','"이번 물건 양보해": 연합은 이번 물건에 입찰하지 않아요(배신 가능).'],
    signals:[{k:'yield',label:'이번 물건 양보해',when:()=>S.phase==='bid'&&!S.yield}],
    onSignal(k){if(k==='yield'){S.yield=true;return {}}},
    brief:()=>`${S.i+1}번째 물건 ${S.lots[Math.min(S.i,N-1)].n}, 플레이어 코인 ${P('me').coins}.`,onChange:render});
  init();
  return K.stop;
}
GA.register({id:'howmuch',title:'하우머치',sub:'감정 의견을 모아 진짜 가치를 추리하는 경매',desc:'모두가 조금씩 틀린 감정 의견을 받아요. 연합의 의견을 모아 진짜 가치보다 싸게 사는 사람이 이겨요.',tags:['전원 참가','경매','추리'],multi:true,field:true,
  art:`<svg viewBox="0 0 120 80"><path d="M40 62h40l-6-30H46z" fill="#5b9bff"/><ellipse cx="60" cy="32" rx="16" ry="5" fill="#8fc2ff"/><text x="92" y="34" font-size="22" font-weight="800" fill="#f2c14e">?</text><text x="18" y="56" font-size="16" font-weight="800" fill="#f2c14e">₩</text></svg>`,
  rules:['물건마다 항상 맞는 공개 힌트 2개와, 조금씩 틀린 내 감정 의견을 받아요.','코인 2개로 캐릭터의 의견을 사거나, 연합 의견·가넷 정밀 감정을 쓸 수 있어요. 거짓 의견도 있어요.','모두 몰래 입찰해서 남과 겹치지 않은 최고액이 사요.','점수 = 남은 코인 + 산 물건의 진짜 가치. 1위가 승리.'],
  opts:[{k:'lots',l:'물건 수',v:[[6,'6개'],[8,'8개'],[10,'10개']],d:8}],mount});
}
