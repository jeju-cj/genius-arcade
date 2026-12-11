/* 사기 경마 (전원 참가, 아케이드 규칙) */
{
const GA=window.GA,esc=GA.esc;
const css=`
.hr .track{display:grid;gap:6px;margin-top:12px}
.hr .ln{display:grid;grid-template-columns:72px minmax(0,1fr) 40px;gap:8px;align-items:center}
.hr .ln b{font-size:14px;display:flex;align-items:center;gap:6px}.hr .ln b i{width:10px;height:10px;border-radius:3px}
.hr .rail{position:relative;height:30px;border-radius:999px;background:repeating-linear-gradient(90deg,rgba(150,175,220,.08) 0 8%,rgba(150,175,220,.03) 8% 16%);border:1px solid var(--line);overflow:hidden}
.hr .hz{position:absolute;top:2px;width:26px;height:24px;border-radius:8px;display:grid;place-items:center;font-weight:800;font-size:13px;color:#081020;transition:left .9s cubic-bezier(.3,1.4,.5,1)}
.hr .ln .d{font-family:"Black Han Sans",sans-serif;font-size:18px;text-align:right}
.hr .ln .d small{display:block;font-family:"Noto Sans KR";font-size:11px;color:var(--gold2)}
`;
const HS=[{n:'번개',c:'#f2c14e'},{n:'천둥',c:'#8fc2ff'},{n:'폭풍',c:'#4fd08a'},{n:'회오리',c:'#c79bff'},{n:'해일',c:'#ff7a8f'}];
const LEGS=4,MULT=[5,4,3,2],COINS=20,MAXM=5;
function mount(root,ctx){
  const K=GA.mmKit(ctx),{field,ids,chOf,nm,allies,pairs,trust,betray,later,$}=K;
  if(!document.getElementById('css-hr')){const st=document.createElement('style');st.id='css-hr';st.textContent=css;document.head.appendChild(st)}
  root.innerHTML=`<div class="mm hr"><section class="table">
    <div class="top"><div><span class="note" style="margin:0">사기 경마 · <span id="legL"></span></span><div class="big" id="coins"></div><small class="note" style="margin:0">내 코인 · 순위 <b id="rank"></b></small></div><div class="note" style="margin:0;text-align:right">이번 구간 배당 <b id="mult" style="color:var(--gold2);font-size:22px"></b></div></div>
    <div class="track" id="track"></div>
    <div class="panel"><h3>내가 아는 이번 구간 정보</h3><p class="note" style="margin:0">카드는 이번 구간에 그 말이 몇 칸 달리는지 알려 줘요. 연합 정보는 거짓일 수도 있어요.</p><div class="chips" id="info"></div></div>
    <div class="panel"><h3>베팅</h3><p class="note" style="margin:0">최종 1등 말에 건 베팅만 배당을 받아요. 일찍 걸수록 배당이 커요.</p>
      <div class="opts" id="horses"></div>
      <div class="step" id="amt"><div class="stepv"><span id="amtV">0</span><small>걸 코인</small></div><button data-d="-5">−5</button><button data-d="-1">−1</button><button data-d="1">+1</button><button data-d="5">+5</button></div>
      <div class="chips" id="tix"></div>
      <div class="tools"><button class="gbtn" id="rumor">가넷 1개로 소문 퍼뜨리기</button></div>
      <div class="opts" id="rumorBox" hidden></div>
      <button class="act go" id="go" style="width:100%;margin-top:12px"></button>
      <p class="result" id="result" style="margin-top:10px"></p></div>
    <div class="panel"><h3>정보 사기</h3><p class="note" style="margin:0">코인 2개를 주고 한 명의 정보 카드를 사요. 구간마다 한 번. 거짓말일 수도 있어요.</p><div class="npcs" id="npcs"></div><div class="say" id="say" hidden></div></div>
    <div class="panel"><h3 id="ldH">순위</h3><table class="lead" id="lead"></table></div>
    <div id="ally"></div>
    <details class="rules"><summary>게임 규칙</summary><ul>
      <li>말 5마리가 ${LEGS}구간을 달려요. 각 말은 구간마다 0~${MAXM}칸을 달리고, ${LEGS}구간 합계가 가장 큰 말이 1등이에요(동점이면 마지막 구간에서 더 달린 말).</li>
      <li>모두 코인 ${COINS}개로 시작해요. 구간마다 정보 카드 1장을 몰래 받아요. 카드는 이번 구간 어떤 말의 이동 칸수를 알려 줘요.</li>
      <li>구간마다 한 말에 코인을 걸 수 있어요. 1등 말에 건 코인은 ${MULT.map((m,i)=>`${i+1}구간 ×${m}`).join(', ')}로 돌려받고, 나머지는 잃어요.</li>
      <li>연합은 자기 카드를 알려 줘요(거짓일 수도). 코인 2개로 다른 사람의 카드를 살 수도 있어요.</li>
      <li>사기: 가넷 1개로 "어떤 말이 이번 구간 크게 달린다/멈춘다"는 소문을 퍼뜨려요. 나를 믿는 사람들이 속아서 잘못 걸어요.</li>
      <li>베팅 총액은 구간이 끝날 때 말별로 공개돼요. 최종 코인 순위로 결정. 아케이드 규칙으로 재구성했어요.</li></ul></details>
    <section style="margin-top:14px"><h3 style="margin:0 0 8px;font-size:18px">기록</h3><ul class="log" id="log"></ul></section></div>`;
  let S,AP=null;
  const P=id=>S.pl[id];
  function init(){
    S={leg:0,mv:Array.from({length:LEGS},()=>HS.map(()=>Math.floor(Math.random()*(MAXM+1)))),pos:HS.map(()=>0),pl:{},h:null,amt:0,phase:'bet',bought:false,rumor:null,rOpen:false,last:null,log:[],say:''};
    for(const id of ids)S.pl[id]={coins:COINS,tix:[],know:{}};
    deal();render();
  }
  function card(){const h=Math.floor(Math.random()*HS.length);return {h,m:S.mv[S.leg][h]}}
  function lie(c){let m;do m=Math.floor(Math.random()*(MAXM+1));while(m===c.m);return {h:c.h,m,lie:true}}
  function deal(){
    S.cards={};for(const id of ids)S.cards[id]=card();
    S.mine=[{...S.cards.me,src:'내 카드'}];
    for(const a of allies){const c=S.cards[a],g=betray(a)?lie(c):c;S.mine.push({...g,src:chOf(a).name+' (연합)'});AP&&AP.ping(a,`${S.leg+1}구간 제 카드는 ${HS[g.h].n} +${g.m}예요.`)}
    for(const id of ids){const k={};k[S.cards[id].h]=S.cards[id].m;P(id).know=k}
    for(const [a,b] of Object.entries(pairs)){const c=S.cards[b];if(P(a).know[c.h]===undefined)P(a).know[c.h]=c.m}
  }
  /* 몬테카를로 우승 확률 */
  function winP(know,bias){
    const w=HS.map(()=>0),T=160;
    for(let t=0;t<T;t++){
      const p=S.pos.slice(),last=[];
      for(let l=S.leg;l<LEGS;l++)HS.forEach((_,h)=>{const m=l===S.leg&&know[h]!==undefined?know[h]:Math.floor(Math.random()*(MAXM+1))+(l===S.leg&&bias&&bias.h===h?bias.d:0);p[h]+=m;if(l===LEGS-1)last[h]=m});
      let b=0;for(let h=1;h<HS.length;h++)if(p[h]>p[b]||(p[h]===p[b]&&last[h]>last[b]))b=h;w[b]++;
    }
    return w.map(x=>x/T);
  }
  function aiBets(){
    const m=MULT[S.leg],bets=[];
    for(const c of field){
      const p=P(c.id);if(p.coins<=0)continue;
      let bias=null;
      if(S.rumor&&p.know[S.rumor.h]===undefined){const believe=allies.has(c.id)?.85:Math.min(.9,.25+trust(c.id)*.8+(K.schemer?.1:0)+(S.spread?.25:0));if(Math.random()<believe)bias={h:S.rumor.h,d:S.rumor.d}}
      const wp=winP(p.know,bias);let h=0;wp.forEach((x,i)=>{if(x>wp[h])h=i});
      let f=(wp[h]*m-1)/(m-1);
      if(c.lv==='b'){if(Math.random()<.5)h=Math.floor(Math.random()*HS.length);f=Math.random()*.4}
      else f*=c.lv==='p'?.55:.45+Math.random()*.2;
      const amt=Math.max(0,Math.min(p.coins,Math.round(p.coins*f)));
      if(amt>0){p.coins-=amt;p.tix.push({h,a:amt,leg:S.leg});bets.push([c.id,h,amt])}
    }
    return bets;
  }
  function confirm(){
    if(S.phase!=='bet')return;
    const me=P('me'),amt=Math.min(S.amt,me.coins);
    if(amt>0&&S.h!==null){me.coins-=amt;me.tix.push({h:S.h,a:amt,leg:S.leg})}
    aiBets();
    const tot=HS.map(()=>0);for(const id of ids)for(const t of P(id).tix)if(t.leg===S.leg)tot[t.h]+=t.a;
    const mv=S.mv[S.leg];mv.forEach((m,h)=>S.pos[h]+=m);
    S.log.unshift(`<b>${S.leg+1}구간</b> ${HS.map((x,h)=>`${x.n} +${mv[h]}`).join(' · ')}${amt>0&&S.h!==null?` · 나: ${HS[S.h].n}에 ${amt}코인`:''}`);
    S.log.unshift(`<b>${S.leg+1}구간 베팅 총액</b> ${HS.map((x,h)=>`${x.n} ${tot[h]}`).join(' · ')}`);
    S.last={tot};S.phase='run';S.h=null;S.amt=0;S.rOpen=false;render();
    later(next,2600);
  }
  function next(){
    S.leg++;S.rumor=null;S.bought=false;S.say='';S.intel=false;S.spread=false;
    if(S.leg>=LEGS){
      const last=S.mv[LEGS-1];let w=0;for(let h=1;h<HS.length;h++)if(S.pos[h]>S.pos[w]||(S.pos[h]===S.pos[w]&&last[h]>last[w]))w=h;
      S.win=w;
      for(const id of ids)for(const t of P(id).tix)if(t.h===w)P(id).coins+=t.a*MULT[t.leg];
      S.log.unshift(`<b>결승</b> 1등은 ${HS[w].n}! 배당이 지급됐어요.`);
      S.phase='end';render();
      K.finish(K.rankBy(id=>P(id).coins),`${P('me').coins}코인`,id=>`${P(id).coins}코인`);return;
    }
    deal();S.phase='bet';render();
  }
  function buy(id){
    if(S.phase!=='bet'||S.bought||P('me').coins<2)return;
    S.bought=true;P('me').coins-=2;P(id).coins+=2;
    const c=S.cards[id],liar=betray(id,1.6);const got=liar?lie(c):c;
    S.mine.push({...got,src:chOf(id).name+' (구매)'});
    S.say=`${chOf(id).name}: "${GA.pick(['이거 진짜예요.','쉿, 비밀로 해 주세요.','코인 값은 할 거예요.'])}" → ${HS[got.h].n} +${got.m}`;
    S.log.unshift(`<b>${S.leg+1}구간</b> ${nm(id)}에게 정보를 샀어요.`);render();
  }
  function rumor(h,d){
    if(S.phase!=='bet'||S.rumor||!ctx.spend(1))return;
    S.rumor={h,d};S.rOpen=false;S.log.unshift(`<b>${S.leg+1}구간</b> 소문을 퍼뜨렸어요: "${HS[h].n}가 이번에 ${d>0?'폭주한대':'멈춘대'}"`);render();
  }
  function render(){
    const me=P('me'),bet=S.phase==='bet',rank=K.rankBy(id=>P(id).coins);
    $('legL').textContent=S.phase==='end'?'결승':`${Math.min(S.leg+1,LEGS)} / ${LEGS}구간`;
    $('coins').textContent=`${me.coins}코인`;$('rank').textContent=`${rank.indexOf('me')+1} / ${ids.length}`;
    $('mult').textContent=S.phase==='end'?'-':`×${MULT[Math.min(S.leg,LEGS-1)]}`;
    const mx=Math.max(14,...S.pos);
    const myBet=HS.map((_,h)=>me.tix.filter(t=>t.h===h).reduce((a,t)=>a+t.a,0));
    $('track').innerHTML=HS.map((x,h)=>`<div class="ln"><b><i style="background:${x.c}"></i>${x.n}</b><div class="rail"><span class="hz" style="left:calc(${S.pos[h]/mx*100}% * .9);background:${x.c}">${h+1}</span></div><span class="d">${S.pos[h]}${myBet[h]?`<small>${myBet[h]}</small>`:''}</span></div>`).join('');
    $('info').innerHTML=bet?S.mine.map(c=>`<span class="chip"><span style="color:${HS[c.h].c}">${HS[c.h].n}</span> +${c.m}<small>${esc(c.src)}</small></span>`).join(''):`<span class="chip">${S.phase==='end'?`1등 ${HS[S.win].n}`:'말들이 달리는 중…'}</span>`;
    $('horses').innerHTML=HS.map((x,h)=>`<button class="opt" data-h="${h}" aria-pressed="${S.h===h}" ${bet?'':'disabled'}><b style="color:${x.c}">${x.n}</b><small>현재 ${S.pos[h]}칸${S.last?` · 베팅 ${S.last.tot[h]}`:''}</small></button>`).join('');
    S.amt=Math.max(0,Math.min(S.amt,me.coins));$('amtV').textContent=S.amt;
    $('amt').querySelectorAll('button').forEach(b=>b.disabled=!bet);
    $('tix').innerHTML=me.tix.map(t=>`<span class="chip"><span style="color:${HS[t.h].c}">${HS[t.h].n}</span> ${t.a}코인<small>×${MULT[t.leg]}</small></span>`).join('');
    $('rumor').disabled=!bet||!!S.rumor||ctx.gar<1;$('rumor').textContent=S.rumor?`소문: ${HS[S.rumor.h].n} ${S.rumor.d>0?'폭주':'멈춤'}`:'가넷 1개로 소문 퍼뜨리기';
    $('rumorBox').hidden=!S.rOpen;$('rumorBox').innerHTML=HS.map((x,h)=>`<button class="opt" data-h="${h}" data-d="3"><b style="color:${x.c}">${x.n}</b><small>폭주한대</small></button><button class="opt" data-h="${h}" data-d="-3"><b style="color:${x.c}">${x.n}</b><small>멈춘대</small></button>`).join('');
    $('go').disabled=!bet;$('go').textContent=bet?(S.h!==null&&S.amt>0?`${HS[S.h].n}에 ${S.amt}코인 걸고 출발`:'안 걸고 출발'):S.phase==='run'?'달리는 중…':'경주 끝';
    $('result').textContent=S.phase==='end'?`1등 ${HS[S.win].n}. 최종 ${me.coins}코인.`:'';
    $('npcs').innerHTML=K.npcGrid(null,!bet||S.bought||me.coins<2,c=>`${c.per} · 코인 ${P(c.id).coins}`);
    $('say').hidden=!S.say;$('say').textContent=S.say;
    $('lead').innerHTML=K.table(rank.map((id,i)=>({id,n:i+1,cells:[`${P(id).coins}코인`,`베팅 ${P(id).tix.length}장`]})));
    $('log').innerHTML=S.log.map(l=>`<li>${l}</li>`).join('')||'<li>경주가 곧 시작돼요.</li>';
  }
  $('horses').onclick=e=>{const b=e.target.closest('.opt');if(!b||S.phase!=='bet')return;S.h=+b.dataset.h;render()};
  $('amt').onclick=e=>{const b=e.target.closest('button[data-d]');if(!b||S.phase!=='bet')return;S.amt+=+b.dataset.d;if(S.h===null&&S.amt>0)S.h=0;render()};
  $('rumor').onclick=()=>{if(S.phase!=='bet'||S.rumor)return;S.rOpen=!S.rOpen;render()};
  $('rumorBox').onclick=e=>{const b=e.target.closest('.opt');if(b)rumor(+b.dataset.h,+b.dataset.d)};
  $('npcs').onclick=e=>{const b=e.target.closest('.np');if(b&&!b.disabled)buy(b.dataset.id)};
  $('go').onclick=confirm;
  AP=K.panel({game:'사기 경마',
    help:['매 구간 연합이 자기 정보 카드를 알려 줘요. 배신하면 거짓 숫자예요.','"추가 정보 줘": 연합이 몰래 모은 카드를 한 장씩 더 알려 줘요(구간마다 1번).','"소문 같이 퍼뜨려": 내가 퍼뜨린 소문을 연합이 거들어서 더 많은 사람이 속아요.'],
    signals:[{k:'intel',label:'추가 정보 줘',when:()=>S.phase==='bet'&&!S.intel},{k:'spread',label:'소문 같이 퍼뜨려',when:()=>S.phase==='bet'&&S.rumor&&!S.spread}],
    onSignal(k){
      if(k==='intel'){S.intel=true;const say={};for(const a of allies){const c=card(),g=betray(a)?lie(c):c;S.mine.push({...g,src:chOf(a).name+' (연합 추가)'});say[a]=`몰래 알아낸 거예요: ${HS[g.h].n} +${g.m}`}render();return {say}}
      if(k==='spread'){S.spread=true;render();return {msg:'연합이 소문을 거들었어요. 더 많은 사람이 믿을 거예요.'}}
    },
    brief:()=>`${S.leg+1}구간, 말 위치 ${HS.map((x,h)=>x.n+S.pos[h]).join(' ')}. 플레이어 코인 ${P('me').coins}.`,onChange:render});
  init();
  return K.stop;
}
GA.register({id:'horse',title:'사기 경마',sub:'정보를 사고팔고, 소문을 퍼뜨려 남을 속이는 베팅 레이스',desc:'말 5마리의 숨은 이동 정보를 모아 1등 말에 걸어요. 연합의 정보도, 남의 소문도 거짓일 수 있어요.',tags:['전원 참가','정보전','사기'],multi:true,field:true,
  art:`<svg viewBox="0 0 120 80"><rect x="8" y="14" width="104" height="10" rx="5" fill="#f2c14e" opacity=".3"/><rect x="8" y="34" width="104" height="10" rx="5" fill="#8fc2ff" opacity=".3"/><rect x="8" y="54" width="104" height="10" rx="5" fill="#ff7a8f" opacity=".3"/><circle cx="84" cy="19" r="8" fill="#f2c14e"/><circle cx="56" cy="39" r="8" fill="#8fc2ff"/><circle cx="96" cy="59" r="8" fill="#ff7a8f"/><path d="M110 8v66" stroke="#fff" stroke-width="3" stroke-dasharray="4 4"/></svg>`,
  rules:['말 5마리가 4구간을 달려요. 구간마다 어떤 말이 몇 칸 달리는지 알려 주는 정보 카드를 1장씩 받아요.','구간마다 한 말에 코인을 걸어요. 1등 말에 건 코인만 배당(×5→×2)을 받아요.','연합은 정보를 나눠 주고, 코인으로 정보를 살 수도 있어요. 거짓 정보도 있어요.','가넷 1개로 소문을 퍼뜨려 남을 속일 수 있어요. 최종 코인 순위로 결정.'],
  opts:[],mount});
}
