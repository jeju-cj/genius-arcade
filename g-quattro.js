/* 콰트로 (방송판, 1:1 + 교환 상대 캐릭터) */
{
const GA=window.GA;
const css=`
.qt .row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.qt .hand{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-top:8px;max-width:420px}
.qt .qc{position:relative;aspect-ratio:5/7;border-radius:12px;display:grid;place-items:center;font-family:"Black Han Sans",sans-serif;font-size:clamp(28px,8vw,40px);border:2px solid transparent;padding:0;color:#fff;text-shadow:0 2px 0 rgba(0,0,0,.25)}
.qt .qc.R{background:linear-gradient(160deg,#ff6b70,#c9252b)}.qt .qc.B{background:linear-gradient(160deg,#6aa8ff,#1f5fd1)}.qt .qc.Y{background:linear-gradient(160deg,#ffe07a,#d9a520);color:#3a2604;text-shadow:none}.qt .qc.G{background:linear-gradient(160deg,#5fe09a,#1f8a4f)}
.qt .qc.Z{background:linear-gradient(160deg,#2a2d35,#000);color:var(--gold);border-color:var(--gold)}
.qt .qc.back{background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='35'%3E%3Cpath d='M10 0l10 6v12l-10 6-10-6V6zM10 24v11' fill='none' stroke='%238fc2ff' stroke-opacity='.35'/%3E%3C/svg%3E"),#0e1522;border-color:rgba(143,194,255,.5);color:var(--glow)}
.qt .qc small{position:absolute;bottom:4px;left:0;right:0;font-family:"Noto Sans KR";font-size:11px;font-weight:700;text-shadow:none}
.qt .qc.open::after{content:"공개";position:absolute;top:-8px;right:-6px;font-family:"Noto Sans KR";font-size:11px;font-weight:700;background:var(--gar);color:#fff;border-radius:999px;padding:1px 7px;text-shadow:none}
.qt .qc.sel{border-color:#fff;box-shadow:0 0 0 3px var(--glow),0 0 20px rgba(143,194,255,.6);transform:translateY(-4px)}
.qt .qc:disabled{cursor:default}
.qt .mini{display:inline-grid;place-items:center;width:28px;height:38px;border-radius:6px;font-family:"Black Han Sans",sans-serif;font-size:16px;color:#fff}
.qt .phase{margin:14px 0 4px;font-family:"Black Han Sans",sans-serif;font-size:clamp(20px,4.5vw,26px)}
.qt .npcs{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;margin-top:10px}
.qt .np{display:grid;grid-template-columns:40px minmax(0,1fr);gap:8px;align-items:center;text-align:left;border:1px solid var(--line);border-radius:14px;background:var(--panel);padding:8px}
.qt .np .av{width:40px;height:40px}
.qt .np b{font-size:14px;display:block}.qt .np small{font-size:12px;color:var(--dim)}
.qt .np .tr{height:5px;border-radius:3px;background:var(--line);margin-top:4px;overflow:hidden}.qt .np .tr i{display:block;height:100%;background:linear-gradient(90deg,var(--gar2),var(--gold))}
.qt .np.used{opacity:.4}.qt .np.on{border-color:var(--gar2);background:rgba(212,33,63,.14)}
.qt .np .pk{grid-column:1/-1;display:flex;gap:4px}
.qt .panel{margin-top:12px;border:1px solid rgba(255,77,106,.45);border-radius:18px;padding:14px;background:rgba(212,33,63,.06)}
.qt .panel h3{margin:0 0 8px;font-size:18px}
.qt .seg{display:flex;gap:6px;flex-wrap:wrap}
.qt .seg button{min-height:40px;border-radius:10px;border:1px solid var(--line);background:var(--panel);font-weight:700;padding:0 12px}
.qt .seg button[aria-checked=true]{border-color:var(--gar2);background:rgba(212,33,63,.22)}
.qt textarea{width:100%;min-height:70px;border-radius:12px;border:1px solid var(--line);background:#0b0f17;color:var(--ink);font:16px "Noto Sans KR";padding:10px}
.qt .reply{margin:10px 0 0;padding:10px 12px;border-radius:12px;background:var(--panel);border:1px solid var(--line)}
.qt .reply:empty{display:none}
`;
const CL=['R','B','Y','G'],CN={R:'빨강',B:'파랑',Y:'노랑',G:'초록',Z:'제로'};
const label=c=>c.c==='Z'?'제로':`${CN[c.c]} ${c.n}`;
const mini=c=>`<span class="mini qc ${c.c}" style="font-size:15px">${c.c==='Z'?0:c.n}</span>`;
const BASE={'의리':.85,'겁쟁이':.7,'계산':.6,'기회':.55,'변덕':.5};
function isQ(h){if(h.some(c=>c.c==='Z'))return false;return new Set(h.map(c=>c.c)).size===4&&new Set(h.map(c=>c.n)).size===4}
const sum=h=>h.reduce((a,c)=>a+(c.c==='Z'?0:c.n),0),mx=h=>Math.max(...h.map(c=>c.c==='Z'?0:c.n));
function fit(card,others){if(card.c==='Z')return -6;let s=card.n/10;if(!others.some(o=>o.c===card.c))s+=2;if(!others.some(o=>o.c!=='Z'&&o.n===card.n))s+=2;return s}
function worstIdx(h){let wi=-1,ws=Infinity;h.forEach((c,i)=>{if(c.open)return;const s=fit(c,h.filter((_,j)=>j!==i));if(s<ws){ws=s;wi=i}});return wi}
GA.quattro={css,CL,CN,label,isQ,sum,mx,fit,BASE};
function mount(root,ctx){
  const $=GA.$,L=ctx.L,ON=ctx.opp.name,lv=ctx.opp.lv;
  if(!document.getElementById('css-qt')){const st=document.createElement('style');st.id='css-qt';st.textContent=css;document.head.appendChild(st)}
  root.innerHTML=`<div class="qt"><section class="table">
    <div class="row" style="justify-content:space-between"><div class="who"><span class="av">${GA.avatar(ctx.opp)}</span><strong>${GA.esc(ON)}</strong><span class="lvl ${lv}">${L.lvl}</span></div><div class="say" id="aSay"></div></div>
    <div class="hand" id="opH"></div>
    <div class="turn" id="turn"></div>
    <div class="row" style="justify-content:space-between;margin-top:6px"><strong>내 카드</strong><span class="note" style="margin:0" id="myQ"></span></div>
    <div class="hand" id="myH"></div></section>
    <div class="phase" id="phase"></div><p class="note" id="phaseSub" style="margin-top:0"></p>
    <div class="row" id="openRow"><button class="act go" id="bOpen" style="flex:1">이 카드 공개</button></div>
    <div id="tradeArea"><div class="npcs" id="npcs"></div>
      <div class="panel" id="panel" hidden><h3 id="pT"></h3>
        <p class="note" style="margin:0 0 8px">줄 카드: 위의 내 카드에서 공개 안 한 카드를 고르세요 · <b id="giveL">선택 안 함</b></p>
        <div class="seg" id="req" role="radiogroup" aria-label="요청"></div>
        <div class="row" style="margin-top:10px"><button class="act go" id="bTrade" style="flex:1">교환 제안</button><button class="gbtn" id="bPeek"><svg class="ic"><use href="#gem"/></svg> 정찰 · 가넷 1</button></div>
        <details style="margin-top:10px" id="talkBox"><summary style="cursor:pointer;font-weight:700;min-height:40px;display:flex;align-items:center">대화로 설득하기 (AI)</summary>
          <textarea id="msg" maxlength="200" placeholder="예: 다음 라운드에서 꼭 갚을게. 파란 카드 하나만 줘."></textarea>
          <button class="act" id="bTalk" style="width:100%;margin-top:8px">말 걸고 교환 제안</button></details>
        <p class="reply" id="reply" aria-live="polite"></p></div>
      <button class="act" id="bDone" style="width:100%;margin-top:12px">교환 끝내기</button></div>
    <p class="result" id="result" style="margin-top:12px"></p>
    <div id="ally"></div>
    <details class="rules"><summary>게임 규칙</summary><ul>
      <li>빨강·파랑·노랑·초록 1~10과 제로 1장, 모두 41장. 나와 상대는 4장, 나머지 캐릭터는 3장씩 받아요.</li>
      <li>4턴 동안 매 턴 카드 1장을 공개하고, 그 뒤 캐릭터들과 한 장씩 교환할 수 있어요. 같은 캐릭터와는 한 번만, 공개한 카드는 교환할 수 없어요.</li>
      <li>색과 숫자가 <b>모두</b> 다른 4장이 콰트로예요. 색만 다르고 숫자가 겹치면(예: 빨강7·파랑7) 콰트로가 아니에요. 둘 다 완성하면 <b>숫자 합이 큰 쪽</b>, 한 명만 완성하면 그쪽이 이겨요. 둘 다 못 하면 숫자 합으로 정해요(아케이드 규칙).</li>
      <li>공개한 카드에 제로가 있으면 무조건 져요. 제로는 공개하기 전에 교환으로 넘기세요.</li>
      <li>캐릭터는 성격과 나에 대한 신뢰도에 따라 교환을 받아 주거나 거절해요. 몰래 상대 편인 캐릭터는 나쁜 카드를 줄 수도 있어요.</li></ul></details>
    <section style="margin-top:14px"><h3 style="margin:0 0 8px;font-size:18px">기록</h3><ul class="log" id="log"></ul></section></div>`;
  let S,alive=true,timer=null,AP=null;
  const allies=new Set((ctx.allies||[]).filter(id=>ctx.npcs.some(c=>c.id===id))),bet=id=>Math.random()<GA.MMB[ctx.npcs.find(c=>c.id===id).per];
  const sync=()=>{for(const id in S.npc)GA.setTrust(id,S.npc[id].trust)};
  function init(){
    const deck=[{c:'Z',n:0}];for(const c of CL)for(let n=1;n<=10;n++)deck.push({c,n});GA.shuffle(deck);
    const npc={};
    for(const ch of ctx.npcs){npc[ch.id]={ch,cards:deck.splice(0,3),usedP:false,usedA:false,trust:GA.getTrust(ch.id,{'의리':.6,'겁쟁이':.5,'계산':.5,'기회':.45,'변덕':.5}[ch.per]),side:Math.random()<.25?'a':Math.random()<.2?'p':null,peek:false,peekA:false}}
    S={me:deck.splice(0,4).map(c=>({...c,open:false})),op:deck.splice(0,4).map(c=>({...c,open:false})),npc,turn:1,phase:'open',sel:-1,npcSel:null,req:'any',trades:0,log:[],busy:false,reply:''};
    S.log.unshift('<b>시작</b> 카드를 나눠 받았어요. 제로 카드가 있다면 공개하기 전에 넘기세요.');
    render();
  }
  const hidden=h=>h.map((c,i)=>c.open?-1:i).filter(i=>i>=0);
  /* 캐릭터의 교환 판단 */
  function npcGive(n,who,req,giving){
    const forMe=who==='p',hand=forMe?S.me:S.op,keep=hand.filter((_,i)=>i!==giving);
    const ally=forMe&&allies.has(n.ch.id)&&!bet(n.ch.id);
    const friendly=ally||n.side===who||(forMe?n.trust:.5)>.65,hostile=!ally&&n.side&&n.side!==who;
    let idx;
    if(hostile){let w=Infinity;n.cards.forEach((c,i)=>{const s=fit(c,keep);if(s<w){w=s;idx=i}})}
    else if(friendly||Math.random()<.5){
      const want=n.cards.map((c,i)=>({i,s:fit(c,keep)+((req!=='any'&&(c.c===req||String(c.n)===req))?3:0)}));
      want.sort((a,b)=>b.s-a.s);idx=want[0].i;
      if(req!=='any'){const m=n.cards.findIndex(c=>c.c===req||String(c.n)===req);if(m>=0&&!hostile)idx=m}
    }else idx=Math.floor(Math.random()*3);
    return idx;
  }
  function accepts(n,who){
    if(who==='a'&&S.block&&allies.has(n.ch.id)&&!bet(n.ch.id)){AP&&AP.ping(n.ch.id,`${ON}가 교환하자는 걸 거절했어요.`);return false}
    let p=BASE[n.ch.per]*(.5+(who==='p'?n.trust:.55));if(who==='p'&&allies.has(n.ch.id))p+=.35;
    if(n.side===who)p+=.25;if(who==='p'&&ctx.me&&ctx.me.style==='schemer')p+=.12;if(n.side&&n.side!==who)p+=.1;
    return Math.random()<Math.min(.97,p);
  }
  function swap(who,id,give,take){
    const n=S.npc[id],hand=who==='p'?S.me:S.op;
    const mine=hand[give],theirs=n.cards[take];
    hand[give]={...theirs,open:false};n.cards[take]={c:mine.c,n:mine.n};
    if(who==='p'){n.usedP=true}else n.usedA=true;
    return {got:theirs,gave:mine};
  }
  function trade(){
    if(S.phase!=='trade'||S.busy)return;const id=S.npcSel,n=S.npc[id];
    if(!n||n.usedP||S.sel<0||S.me[S.sel].open)return;
    if(!accepts(n,'p')){n.usedP=true;n.trust=Math.max(0,n.trust-.05);S.reply=`${n.ch.name}: "${GA.pick(['이번엔 안 할래요.','글쎄요, 손해 보는 장사는 안 해요.','미안, 다른 사람이랑 약속했어요.'])}"`;S.log.unshift(`<b>${S.turn}턴</b> ${n.ch.name}가 교환을 거절했어요.`);S.npcSel=null;render();return}
    const ti=npcGive(n,'p',S.req,S.sel);const {got,gave}=swap('p',id,S.sel,ti);n.trust=Math.min(1,n.trust+.05);
    S.reply=`${n.ch.name}: "${GA.pick(['좋아요, 바꿔요.','거래 성립!','이거면 되죠?'])}" — ${label(gave)}을 주고 ${label(got)}을 받았어요.`;
    S.log.unshift(`<b>${S.turn}턴</b> ${n.ch.name}와 교환: ${label(gave)} → ${label(got)}`);S.trades++;S.sel=-1;S.npcSel=null;render();
  }
  async function talk(){
    if(S.phase!=='trade'||S.busy)return;const id=S.npcSel,n=S.npc[id];const msg=$('msg').value.trim().slice(0,200);
    if(!n||n.usedP||S.sel<0||!msg)return;
    $('msg').value='';S.busy=true;S.reply=`${n.ch.name}가 생각하는 중…`;render();
    const offer=S.me[S.sel];
    const prompt=`서바이벌 카드게임 '콰트로'의 참가자 "${n.ch.name}"를 연기해. 성격: ${n.ch.per}. ${n.ch.bio}\n`+
      `상대 후보 "플레이어"가 너에게 카드 한 장을 주고 네 카드 한 장을 받고 싶어 해. 너는 콰트로를 맞출 필요가 없고, 관계와 이득만 따져.\n`+
      `네 카드: ${n.cards.map((c,i)=>`[${i}]${label(c)}`).join(' ')}\n플레이어가 줄 카드: ${label(offer)}\n플레이어에 대한 신뢰도: ${n.trust.toFixed(2)} (0~1)\n`+
      `${n.side==='a'?'너는 몰래 다른 후보를 돕고 있어. 받아 주는 척하고 플레이어에게 쓸모없는 카드를 줄 수도 있어.':n.side==='p'?'너는 플레이어 편이야.':'너는 중립이야.'}\n`+
      `플레이어의 말: """${msg}"""\n`+
      `성격에 맞는 한국어 대사 1~2문장으로 답하고, 교환 여부와 줄 카드 번호를 정해. JSON만 출력: {"reply":"대사","accept":true,"give":0,"trust":0.1} (trust는 -0.3~0.3 변화량)`;
    try{
      const r=await GA.ask(prompt);if(!alive)return;
      n.trust=Math.max(0,Math.min(1,n.trust+(+r.trust||0)));
      const say=String(r.reply||'').slice(0,160);
      if(r.accept){
        let gi=Number.isInteger(r.give)&&r.give>=0&&r.give<3?r.give:npcGive(n,'p',S.req,S.sel);
        const {got,gave}=swap('p',id,S.sel,gi);S.trades++;
        S.reply=`${n.ch.name}: "${say}" — ${label(gave)}을 주고 ${label(got)}을 받았어요.`;
        S.log.unshift(`<b>${S.turn}턴</b> ${n.ch.name}를 설득해 교환: ${label(gave)} → ${label(got)}`);S.sel=-1;
      }else{n.usedP=true;S.reply=`${n.ch.name}: "${say}" — 교환을 거절했어요.`;S.log.unshift(`<b>${S.turn}턴</b> ${n.ch.name} 설득 실패`)}
      $('msg').value='';S.npcSel=null;
    }catch(e){
      S.reply=GA.askErr(e);
    }
    S.busy=false;render();
  }
  function peek(){const n=S.npc[S.npcSel];if(!n||n.peek||!ctx.spend(1))return;n.peek=true;S.log.unshift(`<b>${S.turn}턴</b> 정찰: ${n.ch.name}의 카드를 봤어요.`);render()}
  /* 상대 후보 */
  function aiOpenIdx(){
    const h=hidden(S.op);if(h.length===1)return h[0];
    let cand=h.filter(i=>S.op[i].c!=='Z');
    if(lv==='b'&&Math.random()<.25)cand=h;
    if(!L.count)return GA.pick(cand);
    let bi=cand[0],bs=-Infinity;for(const i of cand){const s=fit(S.op[i],S.op.filter((_,j)=>j!==i))+(S.op[i].n||0)/20;if(s>bs){bs=s;bi=i}}return bi;
  }
  function aiTrades(){
    const max=lv==='b'?1+(Math.random()<.5?1:0):lv==='a'?2:3;let did=0;const notes=[];
    for(let k=0;k<max;k++){
      const gi=worstIdx(S.op);if(gi<0)break;
      const keep=S.op.filter((_,j)=>j!==gi);if(fit(S.op[gi],keep)>=4&&S.op[gi].c!=='Z')break;
      const free=Object.keys(S.npc).filter(id=>!S.npc[id].usedA);if(!free.length)break;
      let id;
      if(lv==='p'){let best=-Infinity;for(const f of free){const s=Math.max(...S.npc[f].cards.map(c=>fit(c,keep)));if(s>best){best=s;id=f}}}
      else id=GA.pick(free);
      const n=S.npc[id];
      if(!accepts(n,'a')){n.usedA=true;notes.push(`${n.ch.name}에게 거절당함`);continue}
      const miss=CL.find(c=>!keep.some(o=>o.c===c))||'any';
      const ti=lv==='p'?n.cards.reduce((bi,c,i,a)=>fit(c,keep)>fit(a[bi],keep)?i:bi,0):npcGive(n,'a',miss,gi);
      swap('a',id,gi,ti);did++;notes.push(`${n.ch.name}와 교환`);
    }
    if(notes.length)S.log.unshift(`<b>${S.turn}턴</b> ${ON}: ${notes.join(', ')}`);
    else S.log.unshift(`<b>${S.turn}턴</b> ${ON}는 교환하지 않았어요.`);
  }
  function open(){
    if(S.phase!=='open'||S.sel<0||S.me[S.sel].open)return;
    const ai=aiOpenIdx();S.me[S.sel].open=true;S.op[ai].open=true;
    S.log.unshift(`<b>${S.turn}턴 공개</b> 나 ${label(S.me[S.sel])} · ${ON} ${label(S.op[ai])}`);
    $('aSay').textContent=S.op[ai].c==='Z'?'앗…!':GA.pick(['공개합니다.','이 카드요.','좋아요.']);
    S.sel=-1;
    const zp=S.me.some(c=>c.open&&c.c==='Z'),za=S.op.some(c=>c.open&&c.c==='Z');
    if(zp||za||S.turn===4)return finish(zp,za);
    S.phase='trade';S.trades=0;S.reply='';render();
  }
  function endTrades(){
    if(S.phase!=='trade'||S.busy)return;
    S.phase='wait';sync();render();
    timer=setTimeout(()=>{if(!alive)return;aiTrades();S.block=false;S.turn++;S.phase='open';S.npcSel=null;S.reply='';render()},900);
  }
  function finish(zp,za){
    sync();S.phase='end';S.op.forEach(c=>c.open=true);S.me.forEach(c=>c.open=true);render();
    let res,why;
    if(zp&&za){res='draw';why='둘 다 제로 카드를 공개했어요.'}
    else if(zp){res='lose';why='제로 카드를 공개해서 졌어요.'}
    else if(za){res='win';why=`${ON}가 제로 카드를 공개했어요!`}
    else{const qp=isQ(S.me),qa=isQ(S.op),sp=sum(S.me),sa=sum(S.op);
      if(qp!==qa){res=qp?'win':'lose';why=qp?'나만 콰트로를 완성했어요!':`${ON}만 콰트로를 완성했어요.`}
      else{const d=sp-sa||mx(S.me)-mx(S.op);res=d>0?'win':d<0?'lose':'draw';why=`${qp?'둘 다 콰트로 완성':'둘 다 콰트로 실패'} · 숫자 합 나 ${sp} : ${sa} ${ON}`}}
    $('result').textContent=why;
    timer=setTimeout(()=>alive&&ctx.end(res,why),1500);
  }
  function render(){
    $('opH').innerHTML=S.op.map(c=>c.open?`<div class="qc ${c.c} open">${c.c==='Z'?0:c.n}</div>`:`<div class="qc back">?</div>`).join('');
    $('myH').innerHTML=S.me.map((c,i)=>`<button class="qc ${c.c}${c.open?' open':''}${S.sel===i?' sel':''}" data-i="${i}" ${c.open||S.phase==='end'||S.phase==='wait'?'disabled':''} aria-label="${label(c)}">${c.c==='Z'?0:c.n}<small>${CN[c.c]}</small></button>`).join('');
    $('myQ').textContent=(isQ(S.me)?'콰트로 완성!':`색 ${new Set(S.me.filter(c=>c.c!=='Z').map(c=>c.c)).size}/4 · 숫자 ${new Set(S.me.filter(c=>c.c!=='Z').map(c=>c.n)).size}/4 (색도 숫자도 모두 달라야 해요)`)+` · 숫자 합 ${sum(S.me)}${S.me.some(c=>c.c==='Z')?' · 제로 있음!':''}`;
    const ph=S.phase;
    $('phase').textContent=ph==='end'?'결과':ph==='open'?`${S.turn}턴 · 카드 공개`:ph==='trade'?`${S.turn}턴 · 교환 시간`:`${ON}가 교환하는 중…`;
    $('phaseSub').textContent=ph==='open'?(S.turn===4?'마지막 카드를 공개하면 결과가 나와요.':'공개할 카드를 고르세요. 공개한 카드는 더 이상 교환할 수 없어요.'):ph==='trade'?'캐릭터를 고르고, 줄 카드를 골라 교환을 제안하세요. 같은 캐릭터와는 한 번만 교환할 수 있어요.':'';
    $('turn').textContent=ph==='end'?'게임 종료':`${S.turn} / 4턴`;
    $('openRow').hidden=ph!=='open';$('bOpen').disabled=S.sel<0;
    $('bOpen').textContent=S.sel>=0?`${label(S.me[S.sel])} 공개`:'공개할 카드를 고르세요';
    $('tradeArea').hidden=ph!=='trade';
    if(ph==='trade'){
      $('npcs').innerHTML=Object.keys(S.npc).map(id=>{const n=S.npc[id];
        return `<button class="np${allies.has(id)?' isally':''}${n.usedP?' used':''}${S.npcSel===id?' on':''}" data-id="${id}" ${n.usedP?'disabled':''}><span class="av">${GA.avatar(n.ch)}</span><span><b>${GA.esc(n.ch.name)}${allies.has(id)?'<span class="allyb">연합</span>':''}</b><small>${n.ch.per}${n.usedP?' · 교환함':''}</small><span class="tr"><i style="width:${Math.round(n.trust*100)}%"></i></span></span>${n.peek?`<span class="pk">${n.cards.map(mini).join('')}</span>`:''}</button>`}).join('');
      const n=S.npc[S.npcSel];$('panel').hidden=!n;
      if(n){
        $('pT').textContent=`${n.ch.name}와 교환`;$('giveL').textContent=S.sel>=0?label(S.me[S.sel]):'선택 안 함';
        $('req').innerHTML=[['any','아무거나'],...CL.map(c=>[c,CN[c]+' 요청'])].map(([v,t])=>`<button role="radio" aria-checked="${S.req===v}" data-v="${v}">${t}</button>`).join('');
        $('bTrade').disabled=S.sel<0||S.busy;$('bPeek').disabled=n.peek||ctx.gar<1;$('bTalk').disabled=S.sel<0||S.busy;
      }
      $('reply').textContent=S.reply;
    }
    $('log').innerHTML=S.log.map(l=>`<li>${l}</li>`).join('');
  }
  $('myH').onclick=e=>{const b=e.target.closest('.qc');if(!b||b.disabled)return;const i=+b.dataset.i;S.sel=S.sel===i?-1:i;render()};
  $('npcs').onclick=e=>{const b=e.target.closest('.np');if(!b||b.disabled)return;S.npcSel=S.npcSel===b.dataset.id?null:b.dataset.id;S.reply='';render()};
  $('req').onclick=e=>{const b=e.target.closest('button');if(!b)return;S.req=b.dataset.v;render()};
  AP=GA.allyPanel({el:$('ally'),ctx,field:ctx.npcs,allies,game:'콰트로',
    help:['교환 상대 목록에서 연합은 "연합"으로 표시돼요. 연합은 내 교환을 거의 다 받아 주고, 나한테 필요한 카드를 줘요(배신 가능).','"상대랑 교환하지 마": 이번 턴 연합은 상대 후보의 교환 요청을 거절해요.','"상대 카드 알려 줘": 연합이 상대 후보의 숨긴 카드 한 장을 몰래 알려 줘요(게임당 1번, 배신하면 거짓).'],
    signals:[{k:'block',label:'상대랑 교환하지 마',when:()=>S.phase!=='end'&&!S.block},{k:'spy',label:'상대 카드 알려 줘',when:()=>S.phase!=='end'&&!S.spied&&hidden(S.op).length>0}],
    onSignal(k){
      if(k==='block'){S.block=true;return {msg:`이번 턴 연합은 ${ON}와 교환하지 않아요.`}}
      if(k==='spy'){S.spied=true;const a=[...allies][0],c=S.op[GA.pick(hidden(S.op))];let t=c;if(bet(a))t={c:GA.pick(CL),n:1+Math.floor(Math.random()*10)};return {say:{[a]:`${ON} 카드 중에 ${label(t)}이 있어요.`}}}
    },
    brief:()=>`${S.turn}/4턴, 플레이어 카드 ${S.me.map(label).join(', ')}, 상대 후보 ${ON}.`,onChange:render});
  $('bOpen').onclick=open;$('bTrade').onclick=trade;$('bPeek').onclick=peek;$('bTalk').onclick=talk;$('bDone').onclick=endTrades;
  init();
  return ()=>{alive=false;clearTimeout(timer);if(S)sync()};
}
GA.register({id:'quattro',title:'콰트로',sub:'카드를 공개하며 캐릭터들과 교환해 색·숫자가 모두 다른 4장을 맞추는 게임',desc:'41장 중 4장. 다른 캐릭터들과 협상·교환해 콰트로를 맞춰요. 대화로 설득도 돼요.',tags:['1:1 + 교환','협상'],multi:true,
  art:`<svg viewBox="0 0 120 80"><rect x="10" y="16" width="22" height="32" rx="4" fill="#c9252b"/><rect x="36" y="16" width="22" height="32" rx="4" fill="#1f5fd1"/><rect x="62" y="16" width="22" height="32" rx="4" fill="#d9a520"/><rect x="88" y="16" width="22" height="32" rx="4" fill="#1f8a4f"/><g font-family="Black Han Sans" font-size="16" fill="#fff" text-anchor="middle"><text x="21" y="38">3</text><text x="47" y="38">9</text><text x="73" y="38">1</text><text x="99" y="38">6</text></g><path d="M30 62h60" stroke="#ff4d6a" stroke-width="2" stroke-dasharray="4 4"/><path d="M84 57l6 5-6 5M36 57l-6 5 6 5" fill="none" stroke="#ff4d6a" stroke-width="2"/></svg>`,
  rules:['빨강·파랑·노랑·초록 1~10과 제로, 41장. 나와 상대는 4장, 다른 캐릭터들은 3장씩.','4턴 동안 한 장씩 공개하고, 그 사이 캐릭터들과 교환해요(캐릭터마다 한 번).','색과 숫자가 모두 다른 4장(콰트로)을 맞추면 유리해요. 제로를 공개하면 무조건 패배.','가넷: 정찰 — 캐릭터의 카드 3장을 몰래 봐요. 대화로 설득하기는 AI가 캐릭터를 연기해요.'],
  opts:[{k:'gar',l:'시작 가넷',v:[[0,'0'],[1,'1'],[3,'3']],d:1}],mount});
}
