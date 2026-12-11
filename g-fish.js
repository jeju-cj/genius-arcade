/* 생선가게 (전원 참가, 아케이드 규칙) */
{
const GA=window.GA,esc=GA.esc;
const FISH=[{k:'go',n:'고등어',pot:12,c:'#8fc2ff'},{k:'gal',n:'갈치',pot:18,c:'#c9d6ea'},{k:'cham',n:'참치',pot:26,c:'#ff7a8f'},{k:'oj',n:'오징어',pot:36,c:'#f2c14e'}];
function mount(root,ctx){
  const K=GA.mmKit(ctx),{field,ids,chOf,nm,allies,pairs,betray,later,$}=K;
  const R=ctx.set.rounds||5,SC=ids.length/12;
  root.innerHTML=`<div class="mm fs"><section class="table">
    <div class="top"><div><span class="note" style="margin:0">생선가게 · <span id="rL"></span></span><div class="big" id="coins"></div><small class="note" style="margin:0">내 코인 · 순위 <b id="rank"></b></small></div><div class="note" id="ev" style="margin:0;text-align:right;max-width:52%"></div></div>
    <div class="opts" id="fish"></div>
    <div class="panel" id="allyP" ${allies.size?'':'hidden'}><h3>연합 지시</h3><p class="note" style="margin:0">연합에게 이번 라운드에 팔 생선을 정해 줘요. 나와 겹치지 않게 나누면 좋아요. 몰래 어길 수도 있어요.</p><div class="opts" id="allyF"></div></div>
    <div class="tools"><button class="gbtn" id="peek">가넷 1개로 시장 엿보기</button></div>
    <div class="chips" id="peekBox"></div>
    <button class="act go" id="go" style="width:100%;margin-top:12px"></button>
    <p class="result" id="result" style="margin-top:10px"></p></section>
    <div class="panel"><h3 id="ldH">순위</h3><table class="lead" id="lead"></table></div>
    <div id="ally"></div>
    <details class="rules"><summary>게임 규칙</summary><ul>
      <li>${R}라운드 동안 매번 고등어·갈치·참치·오징어 중 하나를 몰래 골라 팔아요.</li>
      <li>생선마다 그날 시장 판매액이 정해져 있고(고등어 ${Math.round(12*SC)}, 갈치 ${Math.round(18*SC)}, 참치 ${Math.round(26*SC)}, 오징어 ${Math.round(36*SC)}), 같은 생선을 고른 사람끼리 똑같이 나눠요(버림). 혼자 고르면 전부 가져가요.</li>
      <li>라운드마다 소식이 있어요: 어떤 생선은 풍어(판매액 1.5배), 어떤 생선은 폭락(0.5배).</li>
      <li><b>연속 판매</b>: 바로 전 라운드와 같은 생선을 팔면 손님이 질려서 번 돈의 절반만 받아요.</li>
      <li>연합에게 팔 생선을 지시할 수 있어요(어길 수도 있어요). 캐릭터끼리도 담합해요.</li>
      <li>가넷 1개로 이번 라운드 다른 사람들이 지금 마음먹은 생선 분포를 엿볼 수 있어요.</li>
      <li>최종 코인 1위가 승리. 아케이드 규칙으로 재구성했어요.</li></ul></details>
    <section style="margin-top:14px"><h3 style="margin:0 0 8px;font-size:18px">기록</h3><ul class="log" id="log"></ul></section></div>`;
  let S,AP=null;
  const P=id=>S.pl[id];
  function init(){S={r:0,pl:{},pick:null,aPick:null,peek:false,phase:'pick',last:null,prev:null,log:[]};for(const id of ids)S.pl[id]={coins:0,h:[]};round()}
  function round(){
    const ev=GA.shuffle([0,1,2,3]);S.mul=[1,1,1,1];S.mul[ev[0]]=1.5;if(Math.random()<.7)S.mul[ev[1]]=.5;
    S.pots=FISH.map((f,i)=>Math.max(1,Math.round(f.pot*SC*S.mul[i])));
    /* AI 예정 선택 */
    /* 판매액에 비례해 섞어 고르고(균형), 지난 라운드에 몰렸던 생선은 조금 피해요 */
    const tot=S.pots.reduce((a,b)=>a+b,0),eq=S.pots.map(p=>p/tot*ids.length);
    S.plan={};
    for(const c of field){
      const k=c.lv==='p'?.6:c.lv==='a'?.35:0;
      const lastF=P(c.id).h[P(c.id).h.length-1];
      const w=S.pots.map((p,i)=>(i===lastF?(c.lv==='b'?.7:.35):1)*Math.pow(p,1.15)*Math.pow(S.prev?(eq[i]+.5)/(S.prev[i]+.5):1,k)*(c.lv==='b'?.5+Math.random():1));
      let r=Math.random()*w.reduce((a,b)=>a+b,0),f=0;while(f<3&&r>w[f]){r-=w[f];f++}
      S.plan[c.id]=f;
    }
    for(const [a,b] of Object.entries(pairs))if(a<b&&S.plan[a]===S.plan[b]){const alt=[0,1,2,3].filter(i=>i!==S.plan[b]).sort((x,y)=>S.pots[y]-S.pots[x]);S.plan[a]=Math.random()<.6?alt[0]:alt[1]}
    S.pick=null;S.aPick=null;S.peek=false;S.spread=false;S.phase='pick';
    for(const a of allies)AP&&AP.ping(a,`${S.r+1}라운드 저는 ${FISH[S.plan[a]].n} 생각 중이에요.`);
    render();
  }
  function sell(){
    if(S.phase!=='pick'||S.pick===null)return;
    const ch={me:S.pick},bt=[];
    const spreadF=S.spread?[0,1,2,3].filter(i=>i!==S.pick).sort((x,y)=>S.pots[y]-S.pots[x]):null;let si=0;
    for(const c of field){let f=S.plan[c.id];if(allies.has(c.id)&&spreadF){if(betray(c.id,1.2)){bt.push(c.id);f=S.pick}else f=spreadF[si++%3]}else if(allies.has(c.id)&&S.aPick!==null){if(betray(c.id,1.2)){bt.push(c.id);const alt=[0,1,2,3].sort((x,y)=>S.pots[y]-S.pots[x]);f=alt[0]===S.aPick?alt[1]:alt[0]}else f=S.aPick}ch[c.id]=f}
    const cnt=[0,0,0,0];for(const id of ids)cnt[ch[id]]++;
    const pay=cnt.map((n,i)=>n?Math.floor(S.pots[i]/n):0);
    /* 같은 생선을 연달아 팔면 손님이 질려서 절반만 벌어요 */
    const got={};for(const id of ids){const h=P(id).h,rep=h.length&&h[h.length-1]===ch[id];got[id]=rep?Math.floor(pay[ch[id]]/2):pay[ch[id]];P(id).coins+=got[id];P(id).h.push(ch[id])}
    for(const b of bt){GA.setTrust(b,K.trust(b)-.05);S.log.unshift(`<b>${S.r+1}R</b> 배신! ${nm(b)}가 지시와 다른 생선을 팔았어요.`)}
    S.log.unshift(`<b>${S.r+1}R</b> ${FISH.map((f,i)=>`${f.n} ${cnt[i]}명·${pay[i]}`).join(' · ')} → 나는 ${FISH[S.pick].n} +${pay[S.pick]}`);
    S.last={ch,cnt,pay,got};S.prev=cnt;S.phase='show';render();
    later(()=>{S.r++;if(S.r>=R){S.phase='end';render();K.finish(K.rankBy(id=>P(id).coins),`${P('me').coins}코인`,id=>`${P(id).coins}코인`)}else round()},2800);
  }
  function render(){
    const me=P('me'),pk=S.phase==='pick',rank=K.rankBy(id=>P(id).coins);
    $('rL').textContent=`${Math.min(S.r+1,R)} / ${R}라운드`;$('coins').textContent=`${me.coins}코인`;$('rank').textContent=`${rank.indexOf('me')+1} / ${ids.length}`;
    $('ev').innerHTML=S.mul.map((m,i)=>m>1?`<b style="color:var(--gold2)">${FISH[i].n} 풍어!</b>`:m<1?`<b style="color:#8fc2ff">${FISH[i].n} 폭락</b>`:'').filter(Boolean).join('<br>');
    const show=S.phase!=='pick'&&S.last;
    $('fish').innerHTML=FISH.map((f,i)=>`<button class="opt" data-i="${i}" aria-pressed="${S.pick===i}" ${pk?'':'disabled'}><b style="color:${f.c}">${f.n}</b><small>판매액 ${S.pots[i]}${show?` · ${S.last.cnt[i]}명 → 1인 ${S.last.pay[i]}`:''}</small></button>`).join('');
    $('allyF').innerHTML=FISH.map((f,i)=>`<button class="opt" data-i="${i}" aria-pressed="${S.aPick===i}" ${pk?'':'disabled'}><b style="color:${f.c}">${f.n}</b><small>연합 ${allies.size}명</small></button>`).join('');
    $('allyP').hidden=!allies.size;$('peek').disabled=!pk||S.peek||ctx.gar<1;
    if(S.peek&&pk){const cnt=[0,0,0,0];for(const c of field)cnt[allies.has(c.id)&&S.aPick!==null?S.aPick:S.plan[c.id]]++;$('peekBox').innerHTML=FISH.map((f,i)=>`<span class="chip">${f.n} ${cnt[i]}명<small>나 빼고</small></span>`).join('')}else $('peekBox').innerHTML='';
    $('go').disabled=!pk||S.pick===null;$('go').textContent=pk?(S.pick===null?'팔 생선을 고르세요':`${FISH[S.pick].n} 팔기`):S.phase==='show'?'다음 라운드 준비 중…':'장사 끝';
    $('result').textContent=show?`${FISH[S.last.ch.me].n}를 ${S.last.cnt[S.last.ch.me]}명이 골라서 +${S.last.got.me}코인${S.last.got.me<S.last.pay[S.last.ch.me]?' (연속 판매라 절반)':''}`:'';
    $('ldH').textContent=show?'이번 라운드 선택':'순위';
    $('lead').innerHTML=show?K.table(ids.slice().sort((a,b)=>S.last.ch[a]-S.last.ch[b]).map(id=>({id,cells:[`<span style="color:${FISH[S.last.ch[id]].c}">${FISH[S.last.ch[id]].n}</span>`,`+${S.last.got[id]}`]})))
      :K.table(rank.map((id,i)=>({id,n:i+1,cells:[P(id).h.map(f=>`<span style="color:${FISH[f].c}">●</span>`).join(''),`${P(id).coins}코인`]})));
    $('log').innerHTML=S.log.map(l=>`<li>${l}</li>`).join('')||'<li>장이 열렸어요.</li>';
  }
  $('fish').onclick=e=>{const b=e.target.closest('.opt');if(!b||S.phase!=='pick')return;S.pick=+b.dataset.i;render()};
  $('allyF').onclick=e=>{const b=e.target.closest('.opt');if(!b||S.phase!=='pick')return;S.aPick=S.aPick===+b.dataset.i?null:+b.dataset.i;render()};
  $('peek').onclick=()=>{if(S.phase!=='pick'||S.peek||!ctx.spend(1))return;S.peek=true;S.log.unshift(`<b>${S.r+1}R</b> 가넷 1개로 시장을 엿봤어요.`);render()};
  $('go').onclick=sell;
  AP=K.panel({game:'생선가게',
    help:['매 라운드 연합이 무슨 생선을 생각 중인지 무전으로 알려 줘요.','연합 지시: 위의 "연합 지시"에서 생선 하나를 정해 주면 그걸 팔아요.','"나랑 겹치지 마": 연합이 내 생선을 피해 서로 다른 생선으로 흩어져요. 배신하면 내 생선으로 몰려와요.'],
    signals:[{k:'spread',label:'나랑 겹치지 마',when:()=>S.phase==='pick'&&S.pick!==null&&!S.spread}],
    onSignal(k){if(k==='spread'){S.spread=true;S.aPick=null;render();return {msg:`연합이 ${FISH[S.pick].n}를 피해 흩어지기로 했어요.`}}},
    brief:()=>`${S.r+1}라운드, 판매액 ${FISH.map((f,i)=>f.n+S.pots[i]).join(' ')}, 플레이어가 고른 생선 ${S.pick===null?'없음':FISH[S.pick].n}.`,onChange:render});
  init();
  return K.stop;
}
GA.register({id:'fish',title:'생선가게',sub:'남들과 다른 생선을 골라야 돈이 되는 눈치 장사',desc:'같은 생선을 고른 사람끼리 판매액을 나눠요. 비싼 생선에 몰리면 손해. 연합끼리 나눠 맡는 담합이 핵심.',tags:['전원 참가','눈치','담합'],multi:true,field:true,
  art:`<svg viewBox="0 0 120 80"><path d="M18 40c14-18 44-18 60 0-16 18-46 18-60 0z" fill="#8fc2ff"/><path d="M78 40l18-14v28z" fill="#8fc2ff"/><circle cx="32" cy="37" r="3" fill="#081020"/><path d="M40 52c10-10 30-10 40 0" stroke="#f2c14e" stroke-width="4" fill="none" opacity=".6"/></svg>`,
  rules:['매 라운드 고등어·갈치·참치·오징어 중 하나를 몰래 골라요.','같은 생선을 고른 사람끼리 그 생선 판매액을 나눠요. 비쌀수록 몰리기 쉬워요.','풍어·폭락 소식이 판매액을 바꾸고, 같은 생선을 연달아 팔면 절반만 벌어요. 연합에게 생선을 지시할 수 있어요.','가넷 1개로 시장 분포를 엿볼 수 있어요. 최종 코인 1위가 승리.'],
  opts:[{k:'rounds',l:'라운드',v:[[4,'4라운드'],[5,'5라운드'],[6,'6라운드']],d:5}],mount});
}
