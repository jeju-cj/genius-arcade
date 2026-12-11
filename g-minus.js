/* 마이너스 경매 (전원 참가, 아케이드 규칙) */
{
const GA=window.GA,esc=GA.esc;
const css=`
.mn .stage2{display:grid;grid-template-columns:auto minmax(0,1fr);gap:16px;align-items:center;margin:14px 0;padding:14px 0;border-block:1px solid var(--line)}
.mn .mc{width:clamp(96px,26vw,124px);aspect-ratio:3/4;border-radius:18px;display:grid;place-items:center;background:linear-gradient(160deg,#25324e,#0d1424);border:2px solid #5b9bff;box-shadow:0 0 30px rgba(91,155,255,.35)}
.mn .mc b{font-family:"Black Han Sans",sans-serif;font-size:clamp(40px,11vw,54px);color:#8fc2ff}
.mn .pot{display:flex;align-items:center;gap:6px;font-size:15px;margin-top:6px}
.mn .pot svg{width:22px;height:22px}
.mn .turn{display:flex;gap:4px;flex-wrap:wrap;margin-top:8px}
.mn .turn span{width:30px;height:30px;border-radius:50%;border:2px solid transparent;opacity:.5}
.mn .turn span.on{border-color:var(--gold);opacity:1;box-shadow:0 0 12px rgba(242,193,78,.5)}
.mn .turn span .av{width:100%;height:100%;display:block}
.mn .cs{display:inline-flex;flex-wrap:wrap;gap:2px;justify-content:flex-end}
.mn .cs i{font-style:normal;font-size:11px;font-weight:700;min-width:20px;padding:0 3px;border-radius:5px;background:rgba(91,155,255,.18);color:#8fc2ff}
.mn .cs i.h{background:rgba(255,92,108,.25);color:#ff9aa8}
.mn .row2{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}.mn .row2 .act{min-height:54px}
`;
function runs(cards){const s=cards.slice().sort((a,b)=>a-b),heads=[];s.forEach((c,i)=>{if(i===0||s[i-1]!==c-1)heads.push(c)});return {s,heads}}
const pen=cards=>runs(cards).heads.reduce((a,b)=>a+b,0);
function mount(root,ctx){
  const K=GA.mmKit(ctx),{field,ids,chOf,nm,av,allies,betray,later,$}=K;
  if(!document.getElementById('css-mn')){const st=document.createElement('style');st.id='css-mn';st.textContent=css;document.head.appendChild(st)}
  const CH=ids.length>=9?7:ids.length>=6?9:11,LOW=3,HIGH=ids.length>=9?32:28;
  root.innerHTML=`<div class="mm mn"><section class="table">
    <div class="top"><div><span class="note" style="margin:0">마이너스 경매 · 남은 카드 <b id="left"></b>장</span><div class="big" id="score"></div><small class="note" style="margin:0">내 점수 (코인 − 카드)</small></div><div class="note" style="margin:0;text-align:right">내 코인 <b id="chips" style="color:var(--gold2);font-size:22px"></b><br>순위 <b id="rank"></b></div></div>
    <div class="stage2"><div class="mc"><b id="card"></b></div><div><strong id="who"></strong><div class="pot"><svg><use href="#coin"/></svg>카드 위 코인 <b id="pot"></b>개</div><div class="turn" id="turn"></div></div></div>
    <div class="row2"><button class="act" id="pass">코인 1개 내고 패스</button><button class="act go" id="take">카드 가져가기</button></div>
    <div class="tools"><button class="gbtn" id="dump" ${allies.size?'':'hidden'}>연합에게 떠넘기기 부탁</button><button class="gbtn" id="aid">가넷 1개로 코인 +3</button></div>
    <div class="chips" id="mine"></div>
    <p class="result" id="result" style="margin-top:10px"></p></section>
    <div class="panel"><h3>점수 순위</h3><p class="note" style="margin:0">빨간 숫자는 연속 카드 묶음에서 실제로 점수가 깎이는 가장 작은 카드예요.</p><table class="lead" id="lead"></table></div>
    <div id="ally"></div>
    <details class="rules"><summary>게임 규칙</summary><ul>
      <li>${LOW}~${HIGH}의 마이너스 카드 중 6장을 몰래 빼고 나머지를 한 장씩 경매해요. 모두 코인 ${CH}개로 시작해요.</li>
      <li>내 차례에 카드를 가져가거나, 코인 1개를 카드 위에 얹고 패스해요. 코인이 없으면 반드시 가져가야 해요.</li>
      <li>카드를 가져가면 그 위에 쌓인 코인도 모두 가져가고, 다음 카드는 가져간 사람부터 시작해요.</li>
      <li>점수 = 남은 코인 − 카드 숫자 합. 단, 연속된 숫자(예: 14·15·16)는 가장 작은 숫자 하나만 빼요.</li>
      <li>연합에게 떠넘기기를 부탁하면 다음 차례의 연합이 카드를 대신 가져가요(배신할 수도 있어요). 가넷 1개로 코인 3개를 받을 수 있어요(게임당 2번).</li>
      <li>점수가 가장 높은 사람이 1위. 아케이드 규칙으로 재구성했어요.</li></ul></details>
    <section style="margin-top:14px"><h3 style="margin:0 0 8px;font-size:18px">기록</h3><ul class="log" id="log"></ul></section></div>`;
  let S,AP=null;
  const P=id=>S.pl[id],score=id=>P(id).chips-pen(P(id).cards);
  function init(){
    const all=[];for(let c=LOW;c<=HIGH;c++)all.push(c);
    S={deck:GA.shuffle(all).slice(6),cur:null,pot:0,turn:Math.floor(Math.random()*ids.length),pl:{},dump:null,aid:0,log:[],done:false,msg:'',loan:false};
    for(const id of ids)S.pl[id]={chips:CH,cards:[]};
    flip();render();loop();
  }
  function flip(){S.cur=S.deck.pop();S.pot=0;S.dump=null}
  const cost=(id,c)=>pen([...P(id).cards,c])-pen(P(id).cards);
  function aiTake(id){
    const p=P(id),c=chOf(id);if(p.chips<=0)return true;
    if(S.dump&&allies.has(id)&&S.dump.card===S.cur&&!S.dump.used){S.dump.used=true;if(!betray(id)){S.log.unshift(`${nm(id)}가 약속대로 카드를 받아 줬어요.`);AP&&AP.ping(id,`−${S.cur} 카드 제가 받았어요!`);return true}S.log.unshift(`배신! ${nm(id)}가 떠넘기기 약속을 어겼어요.`);GA.setTrust(id,K.trust(id)-.05)}
    const net=cost(id,S.cur)-S.pot;
    const thr=c.lv==='p'?(p.chips<=2?8:3):c.lv==='a'?(p.chips<=2?9:4+Math.random()*3):6+Math.random()*10;
    if(net<=0)return c.lv==='b'?Math.random()<.7:!(c.lv==='p'&&S.pot<3&&net>-3&&Math.random()<.6);
    return net<=thr&&Math.random()<(c.lv==='b'?.5:.8);
  }
  function act(id,take){
    if(take){
      const p=P(id);p.chips+=S.pot;p.cards.push(S.cur);
      S.log.unshift(`<b>${S.cur}</b> ${nm(id)}가 가져감 · 코인 ${S.pot}개`);
      if(!S.deck.length){S.cur=null;end();return}
      flip();S.turn=ids.indexOf(id);
    }else{P(id).chips--;S.pot++;S.turn=(S.turn+1)%ids.length}
    render();loop();
  }
  function loop(){
    if(S.done)return;
    const id=ids[S.turn];if(id==='me'){if(P('me').chips<=0)S.msg='코인이 없어서 가져가야 해요.';render();return}
    later(()=>act(id,aiTake(id)),180);
  }
  function end(){
    S.done=true;render();
    K.finish(K.rankBy(score,id=>P(id).chips),`${score('me')}점`,id=>`${score(id)}점`);
  }
  function render(){
    const me=P('me'),myTurn=!S.done&&ids[S.turn]==='me',rank=K.rankBy(score,id=>P(id).chips);
    $('left').textContent=S.deck.length+(S.cur?1:0);$('score').textContent=`${score('me')}점`;$('chips').textContent=me.chips;$('rank').textContent=`${rank.indexOf('me')+1} / ${ids.length}`;
    $('card').textContent=S.cur?`−${S.cur}`:'끝';$('pot').textContent=S.pot;
    $('who').textContent=S.done?'경매 종료':myTurn?`내 차례 · 가져가면 ${-cost('me',S.cur)+S.pot>=0?'+':''}${S.pot-cost('me',S.cur)}점`:`${chOf(ids[S.turn]).name}의 차례`;
    $('turn').innerHTML=ids.map((id,i)=>`<span class="${i===S.turn&&!S.done?'on':''}" title="${nm(id)}"><span class="av">${av(id)}</span></span>`).join('');
    $('take').disabled=!myTurn;$('pass').disabled=!myTurn||me.chips<=0;
    $('dump').hidden=!allies.size;$('dump').disabled=!myTurn||!!S.dump||me.chips<=0;$('aid').disabled=S.done||S.aid>=2||ctx.gar<1;
    const hd=runs(me.cards).heads;
    $('mine').innerHTML=me.cards.length?runs(me.cards).s.map(c=>`<span class="chip" style="${hd.includes(c)?'color:#ff9aa8':''}">−${c}</span>`).join(''):'<span class="chip">아직 카드가 없어요</span>';
    $('result').textContent=S.done?`최종 ${score('me')}점`:S.msg;
    $('lead').innerHTML=K.table(rank.map((id,i)=>{const r=runs(P(id).cards);return {id,n:i+1,cells:[`<span class="cs">${r.s.map(c=>`<i class="${r.heads.includes(c)?'h':''}">${c}</i>`).join('')}</span>`,`코인 ${P(id).chips}`,`${score(id)}점`]}}));
    $('log').innerHTML=S.log.slice(0,40).map(l=>`<li>${l}</li>`).join('')||'<li>경매가 시작됐어요.</li>';
  }
  $('take').onclick=()=>{if(ids[S.turn]==='me'&&!S.done){S.msg='';act('me',true)}};
  $('pass').onclick=()=>{if(ids[S.turn]==='me'&&!S.done&&P('me').chips>0){S.msg='';act('me',false)}};
  function dump(){if(ids[S.turn]!=='me'||S.dump||P('me').chips<=0)return false;S.dump={card:S.cur,used:false};S.log.unshift(`연합에게 −${S.cur} 카드를 떠넘겨 달라고 부탁했어요.`);act('me',false);return true}
  $('dump').onclick=dump;
  AP=K.panel({game:'마이너스 경매',
    help:['"이 카드 받아 줘": 내가 패스하면 다음 차례의 연합이 이 카드를 대신 가져가요(배신 가능).','"코인 빌려줘": 코인이 가장 많은 연합이 2개를 보내 줘요(게임당 1번).','연합이 카드를 받아 주면 무전으로 알려 줘요.'],
    signals:[{k:'dump',label:'이 카드 받아 줘',when:()=>!S.done&&ids[S.turn]==='me'&&!S.dump&&P('me').chips>0},{k:'loan',label:'코인 빌려줘',when:()=>!S.done&&!S.loan}],
    onSignal(k){
      if(k==='dump'){const c=S.cur;return dump()?{msg:`−${c} 카드를 연합에게 넘기고 패스했어요.`}:{fail:'지금은 떠넘길 수 없어요.'}}
      if(k==='loan'){S.loan=true;const a=[...allies].sort((x,y)=>P(y).chips-P(x).chips)[0];if(P(a).chips<3||betray(a,1.5))return {fail:`${chOf(a).name}: "지금은 저도 빠듯해요."`};P(a).chips-=2;P('me').chips+=2;render();return {say:{[a]:'코인 2개 보냈어요. 나중에 갚아요!'}}}
    },
    brief:()=>`현재 카드 -${S.cur}, 쌓인 코인 ${S.pot}, 플레이어 코인 ${P('me').chips}, 플레이어 점수 ${score('me')}.`,onChange:render});
  $('aid').onclick=()=>{if(S.aid>=2||!ctx.spend(1))return;S.aid++;P('me').chips+=3;S.log.unshift('가넷 1개로 코인 3개를 받았어요.');render()};
  init();
  return K.stop;
}
GA.register({id:'minus',title:'마이너스 경매',sub:'마이너스 카드를 코인으로 떠넘기는 눈치 싸움',desc:'받기 싫은 마이너스 카드에 코인을 얹어 넘기고, 코인이 쌓이면 누군가 가져가요. 연속 숫자를 모으는 게 핵심.',tags:['전원 참가','떠넘기기','빠름'],multi:true,field:true,
  art:`<svg viewBox="0 0 120 80"><rect x="34" y="8" width="44" height="60" rx="8" fill="#14203a" stroke="#5b9bff" stroke-width="3"/><text x="56" y="47" text-anchor="middle" font-size="22" font-weight="800" fill="#8fc2ff">−17</text><circle cx="92" cy="58" r="9" fill="#f2c14e"/><circle cx="98" cy="50" r="9" fill="#e0a92e"/></svg>`,
  rules:['마이너스 카드가 한 장씩 나와요. 내 차례에 가져가거나, 코인 1개를 얹고 패스해요.','가져가면 쌓인 코인도 받아요. 코인이 없으면 꼭 가져가야 해요.','점수 = 코인 − 카드 합. 연속된 숫자는 가장 작은 것만 빼요.','연합에게 떠넘기기를 부탁할 수 있어요(배신 가능). 점수 1위가 승리.'],
  opts:[],mount});
}
