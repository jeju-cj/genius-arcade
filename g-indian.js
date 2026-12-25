/* 인디언 포커 / 인디언 홀덤 */
{
const GA=window.GA;
const css=`
.ip .seat{display:grid;grid-template-columns:auto minmax(0,1fr);gap:clamp(12px,3vw,22px);align-items:center}
.ip .chips{display:flex;align-items:center;gap:8px;margin-top:6px;flex-wrap:wrap}
.ip .chips .num{font-size:clamp(28px,6vw,36px);line-height:1;color:var(--gold2)}.ip .chips>.ic{width:22px;height:22px}
.ip .stake{font-size:12px;font-weight:700;color:#fff;background:linear-gradient(180deg,var(--gar2),var(--gar));border-radius:999px;padding:2px 9px;box-shadow:0 0 10px rgba(255,77,106,.6)}
.ip .pile{display:flex;align-items:flex-end;gap:3px;flex-wrap:wrap;min-height:44px;margin-top:6px}
.ip .pot .pile{margin:0 0 0 6px;min-height:40px}
.ip .tower{display:flex;flex-direction:column-reverse;padding-top:4px}
.ip .tower i{display:block;width:22px;height:8px;margin-top:-4px;border-radius:50%;background:radial-gradient(ellipse at 50% 40%,#fff6cf 0 18%,#f2c14e 20% 56%,#fff0b8 58% 63%,#c48c1c 65%);box-shadow:0 1px 0 #7a5208,0 2px 3px rgba(0,0,0,.45)}
.ip .tower i:last-child{animation:ipop .35s ease-out}
@keyframes ipop{from{transform:translateY(-6px);opacity:0}to{transform:none;opacity:1}}
.ip .pile .more{font-size:12px;color:var(--dim);align-self:center}
.ip .bet{display:inline-block;margin-top:6px;font-size:14px;color:var(--dim);border:1px solid var(--line);border-radius:999px;padding:2px 12px}.ip .bet b{color:var(--ink)}
.ip .ahand{display:flex;gap:6px;align-items:center;margin-top:6px;font-size:13px;color:var(--dim)}
.ip .ahand i{width:22px;height:30px;border-radius:5px;border:1px solid rgba(143,194,255,.5);background:#0e1522;display:grid;place-items:center;font-style:normal;font-family:"Black Han Sans",sans-serif;color:var(--glow)}
.ip .ahand i.empty{border-style:dashed;opacity:.35}
.ip .cardbox{position:relative;perspective:800px;width:clamp(88px,22vw,120px);aspect-ratio:5/7}
.ip .card{position:relative;width:100%;height:100%;transform-style:preserve-3d;transition:transform .6s cubic-bezier(.3,.7,.3,1)}
.ip .card.up{transform:rotateY(180deg)}
.ip .face{position:absolute;inset:0;border-radius:12px;backface-visibility:hidden;-webkit-backface-visibility:hidden;display:grid;place-items:center}
.ip .front{background:linear-gradient(160deg,#fff,var(--card));color:var(--cardInk);transform:rotateY(180deg);box-shadow:0 0 0 1px rgba(255,255,255,.4),0 0 30px rgba(143,194,255,.35),0 14px 30px rgba(0,0,0,.6)}
.ip .front .num{font-size:clamp(48px,12vw,68px);line-height:1}.ip .front.hi .num{color:var(--gar)}
.ip .front i{position:absolute;font-style:normal;font-family:"Black Han Sans",sans-serif;font-size:15px;top:7px;left:10px}
.ip .front i+i{top:auto;left:auto;bottom:7px;right:10px;transform:rotate(180deg)}
.ip .back{background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='35'%3E%3Cpath d='M10 0l10 6v12l-10 6-10-6V6zM10 24v11' fill='none' stroke='%238fc2ff' stroke-opacity='.35'/%3E%3C/svg%3E"),#0e1522;border:1px solid rgba(143,194,255,.5);box-shadow:0 14px 30px rgba(0,0,0,.6),inset 0 0 20px rgba(143,194,255,.2)}
.ip .back .num{font-size:clamp(42px,10vw,56px);color:var(--glow);text-shadow:0 0 14px var(--glow)}
.ip .bonus{position:absolute;top:-10px;right:-10px;z-index:2;background:linear-gradient(180deg,var(--gar2),var(--gar));color:#fff;font-family:"Black Han Sans",sans-serif;font-size:18px;border-radius:999px;padding:2px 10px}
.ip .mid{position:relative;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin:16px 0;padding:12px 0;border-block:1px solid var(--line)}
.ip .pot small{display:block;color:var(--dim);font-size:14px}
.ip .pot .row1{display:flex;align-items:center;gap:10px}
.ip .pot .num{font-size:clamp(40px,9vw,54px);line-height:1;color:var(--gold2);text-shadow:0 0 18px rgba(242,193,78,.5)}
.ip .pot .row1>.ic{width:28px;height:28px}
.ip .meta{text-align:right;color:var(--dim);font-size:14px;line-height:1.7}.ip .meta b{color:var(--ink)}
.ip .comm{display:flex;gap:8px;align-items:center;justify-content:center;width:100%;order:3}
.ip .comm .cc{width:46px;height:64px;border-radius:8px;background:linear-gradient(160deg,#fff,var(--card));color:var(--cardInk);display:grid;place-items:center;font-family:"Black Han Sans",sans-serif;font-size:30px;box-shadow:0 0 18px rgba(242,193,78,.35)}
.ip .comm small{color:var(--dim);font-size:13px}
.ip .hl{font-size:13px;color:#ffd2da;margin-top:4px}
.ip .hint{margin:8px 0 0;text-align:center;font-size:15px;color:#ffd2da}.ip .hint:empty{display:none}
.ip .ctl .raise{grid-column:1/-1;display:grid;grid-template-columns:56px minmax(0,1fr) 56px;gap:10px}
.ip .step{min-height:52px;border-radius:14px;border:1px solid var(--line);background:var(--panel);font-size:24px}
.ip .step:disabled{opacity:.3}
.ip .next{width:100%}
.ip .prompt{margin:0 0 12px;padding:14px 16px;border-radius:14px;border:1px solid var(--gar2);background:rgba(212,33,63,.12)}
.ip .prompt p{margin:0 0 10px;font-weight:500}
.ip .items{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:12px}
@media(max-width:520px){.ip .items{grid-template-columns:repeat(2,minmax(0,1fr))}.ip .items .side{grid-column:1/-1}}
.ip .items h3{grid-column:1/-1;margin:4px 0 0;font-size:16px;color:var(--dim)}
.ip .it{text-align:left;border-radius:12px;border:1px solid var(--line);background:var(--panel);padding:10px 12px;min-height:64px;display:grid;gap:2px;align-content:start}
.ip .it b{font-size:15px}.ip .it small{font-size:12px;color:var(--dim);line-height:1.35}
.ip .it:disabled{opacity:.35;cursor:not-allowed}
.ip .it.passive{border-style:dashed}.ip .it.empty{border-style:dashed;color:var(--dim);place-content:center;text-align:center;font-size:14px}
.ip .it.side{border-color:rgba(255,77,106,.5);background:rgba(212,33,63,.1)}
.ip .shop{border:1px solid rgba(242,193,78,.45);border-radius:20px;padding:clamp(14px,3vw,22px);background:linear-gradient(180deg,rgba(242,193,78,.08),rgba(212,33,63,.06))}
.ip .shop h3{margin:0;font-size:clamp(20px,4vw,26px)}
.ip .shop .sub{color:var(--dim);margin:4px 0 12px;font-size:15px}
.ip .reelwrap{position:relative;height:88px;border-radius:16px;border:2px solid var(--gold);background:radial-gradient(circle,#1d1508,#06080c);display:grid;place-items:center;overflow:hidden}
.ip .reelwrap.hit{border-color:var(--gar2);box-shadow:0 0 30px rgba(255,77,106,.6)}
.ip .reel{font-family:"Black Han Sans",sans-serif;font-size:clamp(26px,6vw,36px);color:var(--gold2);text-shadow:0 0 14px rgba(242,193,78,.6)}
.ip .drawmsg{min-height:24px;margin:10px 0;font-weight:500;color:#ffd2da}
.ip .hand{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px}
.ip .hand div{border:1px solid var(--line);border-radius:12px;padding:10px 12px;background:var(--panel)}
.ip .hand div.empty{border-style:dashed;color:var(--dim);text-align:center}
.ip .hand b{display:block}.ip .hand small{color:var(--dim);font-size:12px}
.ip .wallet{display:flex;gap:16px;flex-wrap:wrap;margin-bottom:12px;font-weight:700}.ip .wallet span{display:inline-flex;align-items:center;gap:6px}
@media(max-width:600px){.ip .cd{left:44%;transform:scale(.88)}}
`;
GA.ipCss=css;
const IT={
  chip:{n:'코인 +5',d:'코인 5개를 더 받아요'},
  plus:{n:'숫자 +2',d:'이번 라운드 내 카드 +2'},
  jury:{n:'배심원',d:'두 카드를 본 배심원의 조언'},
  copy:{n:'아이템 복사',d:'상대가 마지막으로 쓴 아이템 얻기'},
  nul:{n:'무효화',d:'상대가 아이템을 쓸 때 막을 수 있어요'}
};
const KEYS=['chip','plus','jury','copy','nul'];
const tpl=(V,TOP)=>`
<div class="ip">
<section class="table">
  <div class="seat">
    <div class="cardbox"><span class="bonus" id="aBonus" hidden></span><div class="card up" id="aCard"><div class="face back"><span class="num">?</span></div><div class="face front" id="aF"><i id="aCi"></i><span class="num" id="aCn"></span><i id="aCi2"></i></div></div></div>
    <div>
      <div class="who"><span class="av" id="aAv"></span><strong id="aName"></strong><span class="lvl" id="aLvl"></span></div>
      <div class="chips"><svg class="ic"><use href="#coin"/></svg><span class="num" id="aChips"></span><span class="garp gi"><svg class="ic"><use href="#gem"/></svg><span id="aGar"></span></span><span class="stake" id="aStake" hidden>가넷 1 걸림</span></div>
      <div class="pile" id="aPile"></div>
      <div class="bet">이번 판 베팅 <b id="aBet">0</b></div>
      <div class="hl" id="aHL"></div>
      <div class="ahand gi" id="aHand"></div>
      <div class="say" id="aSay"></div>
    </div>
  </div>
  <div class="mid">
    <div class="pot"><small>판돈</small><div class="row1"><svg class="ic"><use href="#coin"/></svg><span class="num" id="pot">0</span><div class="pile" id="potPile"></div></div><small id="carry"></small></div>
    <div class="cd" id="cd" hidden aria-live="polite"></div>
    <div class="meta"><b id="round">1</b> / <span id="total"></span> 라운드<br>남은 라운드 <b id="left"></b><br>덱에 남은 카드 <b id="deckN"></b>장</div>
    ${V==='holdem'?'<div class="comm" id="comm"></div>':''}
  </div>
  <div class="seat">
    <div class="cardbox"><span class="bonus" id="pBonus" hidden></span><div class="card" id="pCard"><div class="face back"><span class="num">?</span></div><div class="face front" id="pF"><i id="pCi"></i><span class="num" id="pCn"></span><i id="pCi2"></i></div></div></div>
    <div>
      <div class="who"><span class="av" id="pAv"></span><strong id="pName">나</strong><span style="color:var(--dim);font-size:14px">내 카드는 안 보여요</span></div>
      <div class="chips"><svg class="ic"><use href="#coin"/></svg><span class="num" id="pChips"></span><span class="garp gi"><svg class="ic"><use href="#gem"/></svg><span id="pGar"></span></span><span class="stake" id="pStake" hidden>가넷 1 걸림</span></div>
      <div class="pile" id="pPile"></div>
      <div class="bet">이번 판 베팅 <b id="pBet">0</b></div>
      <div class="hl" id="pHL"></div>
      <div class="say" id="pSay"></div>
    </div>
  </div>
  <div class="turn" id="turn"></div>
  <p class="hint" id="hint"></p>
</section>
<section class="ctl" style="margin-top:16px">
  <div class="shop" id="shop" hidden>
    <h3 id="shopT">아이템 뽑기</h3>
    <p class="sub">가넷 1개로 아이템 1개를 뽑아요. 아이템은 2개까지 가질 수 있고, 상대는 뭔지 몰라요.</p>
    <div class="wallet"><span><svg class="ic"><use href="#coin"/></svg>코인 <b id="wCoin">0</b></span><span><svg class="ic"><use href="#gem"/></svg>가넷 <b id="wGar">0</b></span></div>
    <div class="reelwrap" id="reelwrap"><span class="reel" id="reel">?</span></div>
    <p class="drawmsg" id="drawMsg"></p>
    <div class="hand" id="shopHand"></div>
    <div class="row2" style="margin-bottom:10px"><button class="act" id="bBuy">가넷 구매 · 코인 10</button><button class="act go" id="bDraw">뽑기 · 가넷 1</button></div>
    <button class="act go next" id="bStart">게임 시작</button>
    <p class="note" id="aiShop"></p>
  </div>
  <p class="result" id="result" role="status"></p>
  <div class="prompt" id="prompt" hidden></div>
  <div class="row2" id="btns">
    <button class="act" id="bFold">다이</button>
    <button class="act light" id="bCall">체크</button>
    <div class="raise"><button class="step" id="rMinus" aria-label="레이즈 줄이기">−</button><button class="act go" id="bRaise">레이즈 1</button><button class="step" id="rPlus" aria-label="레이즈 늘리기">+</button></div>
  </div>
  <div class="items" id="items" hidden></div>
  <div id="nextRow" hidden><button class="act go next" id="bNext">다음 라운드</button></div>
  <p class="note" id="note">${V==='holdem'?'스트레이트나 트리플을 들고 다이하면 코인 10개를 벌칙으로 내요.':`${TOP}을 들고 다이하면 코인 10개를 벌칙으로 내요.`} 비기면 판돈은 다음 라운드로 넘어가요.</p>
</section>
<section style="margin-top:18px"><h3 style="margin:0 0 8px;font-size:18px">라운드 기록</h3><ul class="log" id="log"></ul></section>
</div>`;

function mount(root,ctx,V){
  const $=GA.$,pick=GA.pick;
  if(!document.getElementById('css-ip')){const st=document.createElement('style');st.id='css-ip';st.textContent=css;document.head.appendChild(st)}
  const D20=V==='poker'&&ctx.set.deck==='20',TOP=D20?20:10;
  root.innerHTML=tpl(V,TOP);
  const L=ctx.L,ON=ctx.opp.name,MAXN=V==='holdem'?4:D20?1:2;
  let S,r=1,timer=null,stopCd=null,alive=true;
  $('aAv').innerHTML=GA.avatar(ctx.opp);if(ctx.me){$('pAv').innerHTML=GA.avatar({g:ctx.me.g,c1:ctx.me.c1,c2:ctx.me.c2});$('pName').textContent=ctx.me.name}$('aName').textContent=ON;$('aLvl').textContent=L.lvl;$('aLvl').className='lvl '+ctx.opp.lv;
  function newDeck(){const d=[];for(let n=1;n<=TOP;n++)for(let k=0;k<MAXN;k++)d.push(n);return GA.shuffle(d)}
  const log=t=>{S.log.unshift(t);if(S.log.length>50)S.log.pop()};
  const nm=w=>w==='p'?'나':ON;
  const stackK=w=>w==='p'?'ps':'as',betK=w=>w==='p'?'pb':'ab',other=w=>w==='p'?'a':'p';
  const toCall=w=>S[betK(other(w))]-S[betK(w)];
  const maxRaise=w=>Math.max(0,Math.min(S[stackK(w)]-toCall(w),S[stackK(other(w))]));
  const card=w=>w==='p'?S.pc:S.ac;
  const eff=w=>card(w)+S.bonus[w];
  /* 홀덤 족보 */
  const straight=s=>{if(s[0]===s[1]||s[1]===s[2])return false;const k=s.join(',');return (s[1]===s[0]+1&&s[2]===s[1]+1)||k==='1,9,10'||k==='1,2,10'};
  function hand(c){
    if(V!=='holdem')return {r:0,n:''};
    const [a,b]=S.comm;
    if(c===a&&a===b)return {r:3,n:'트리플'};
    if(straight([c,a,b].sort((x,y)=>x-y)))return {r:2,n:'스트레이트'};
    if(c===a||c===b)return {r:1,n:'더블'};
    return {r:0,n:'족보 없음'};
  }
  const cmp=(x,y)=>{const hx=hand(x),hy=hand(y);return hx.r!==hy.r?Math.sign(hx.r-hy.r):Math.sign(x-y)};
  const penalized=w=>V==='holdem'?hand(card(w)).r>=2:card(w)===TOP;
  function speak(w,kind,n,plain){$(w==='p'?'pSay':'aSay').textContent=w==='p'?plain:pick(L.talk[kind]).replace('{n}',n)}

  function init(){
    clearTimeout(timer);if(stopCd)stopCd();
    const start=ctx.set.chips;
    S={total:ctx.set.rounds,items:ctx.set.mode==='item',deck:newDeck(),used:[],comm:[0,0],ps:start,as:start,pb:0,ab:0,carry:0,pc:0,ac:0,round:0,first:'p',turn:null,acted:{p:false,a:false},phase:'idle',log:[],pRaise:0,raises:0,reveal:false,result:'',over:false,st:{faced:0,folded:0},
       hand:{p:[],a:[]},gar:{p:ctx.gar,a:ctx.gar},stake:{p:0,a:0},last:{p:null,a:null},bonus:{p:0,a:0},usedR:{p:false,a:false},jury:{p:false,a:false},pending:null,juryOff:false,midDue:false,midDone:false,drawKind:'',spinning:false,drawMsg:'',aiDraws:0};
    if(S.items)enterDraw('start');else startRound();
  }
  function enterDraw(kind){
    if(stopCd)stopCd();S.phase='draw';S.drawKind=kind;S.reveal=false;S.drawMsg='';S.result='';
    $('aSay').textContent='';$('pSay').textContent='';$('reel').textContent='?';$('reelwrap').classList.remove('hit');
    aiShop();render();
    if(kind==='mid')$('shop').scrollIntoView({behavior:GA.motionOK()?'smooth':'auto',block:'start'});
  }
  function aiShop(){
    let n=0,bought=0;
    for(let i=0;i<4&&S.hand.a.length<2;i++){
      if(S.gar.a<1){const want=L.pro?S.as>=22:L.count?S.as>=32:Math.random()<.4&&S.as>=15;if(!want)break;S.as-=10;S.gar.a++;bought++}
      if(L.count&&!L.pro&&S.gar.a===1&&S.hand.a.length===1&&Math.random()<.5)break;
      S.gar.a--;S.hand.a.push(pick(KEYS));n++;
    }
    S.aiDraws=n;if(n||bought)log(`<b>뽑기</b> ${ON}: ${bought?`가넷 ${bought}개 구매, `:''}아이템 ${n}개 뽑음`);
  }
  function buyGar(){if(S.phase!=='draw'||S.spinning||S.ps<11)return;S.ps-=10;S.gar.p++;S.drawMsg='코인 10개로 가넷 1개를 샀어요.';log('<b>뽑기</b> 나: 가넷 1개 구매');render()}
  function drawItem(){
    if(S.phase!=='draw'||S.spinning||S.gar.p<1||S.hand.p.length>=2)return;
    S.gar.p--;S.spinning=true;S.drawMsg='';const res=pick(KEYS);render();
    const el=$('reel'),wrap=$('reelwrap');wrap.classList.remove('hit');
    let i=0;const steps=GA.motionOK()?18:0;
    const go=()=>{
      if(!alive)return;
      if(i>=steps){el.textContent=IT[res].n;wrap.classList.add('hit');S.hand.p.push(res);S.spinning=false;S.drawMsg=`${IT[res].n}이(가) 나왔어요!`;log(`<b>뽑기</b> 나: ${IT[res].n}`);render();return}
      el.textContent=IT[KEYS[(i+Math.floor(Math.random()*4)+1)%5]].n;
      el.animate([{transform:'translateY(-70%)',opacity:.2},{transform:'none',opacity:1}],{duration:Math.min(120,30+i*6)});
      i++;setTimeout(go,30+i*i*1.1);
    };
    go();
  }
  function startRound(){
    if(S.over)return;
    if(S.deck.length<(V==='holdem'?4:2)){S.deck=newDeck();S.used=[];log('카드를 다 써서 덱을 새로 섞었어요.')}
    S.round++;
    if(V==='holdem'){S.comm=[S.deck.pop(),S.deck.pop()]}
    S.pc=S.deck.pop();S.ac=S.deck.pop();
    const ante=!(V==='holdem'&&S.carry>0);
    if(ante){S.ps--;S.as--;S.pb=1;S.ab=1}else{S.pb=0;S.ab=0}
    if(stopCd)stopCd();
    S.acted={p:false,a:false};S.phase='bet';S.turn=S.first;S.reveal=false;S.pRaise=0;S.raises=0;S.result='';
    S.bonus={p:0,a:0};S.usedR={p:false,a:false};S.jury={p:false,a:false};S.pending=null;S.juryOff=false;S.stake={p:0,a:0};
    $('aSay').textContent='';$('pSay').textContent='';
    r=1;render();if(ante){GA.fly($('pPile'),$('potPile'),1);GA.fly($('aPile'),$('potPile'),1)}
    if(S.turn==='a')aiTurn();
  }
  const canStake=w=>S.items&&S.phase==='bet'&&S.turn===w&&!S.pending&&!S.stake[w]&&S.gar[w]>=1;
  function stake(w){
    if(!canStake(w))return;
    S.gar[w]--;S.stake[w]=1;GA.fly($(w+'Pile'),$('potPile'),1,0,'gem');
    if(w==='a')speak('a','stake');else $('pSay').textContent='가넷 1개 걸었어요';
    log(`<b>${S.round}R</b> ${nm(w)}: 가넷 사이드 베팅`);render();
  }
  function settleG(win){
    let t='';
    for(const w of ['p','a']){
      if(!S.stake[w])continue;
      if(win===w){S.gar[w]+=2;GA.fly(null,$(w+'Pile'),2,600,'gem');t+=w==='p'?' 가넷 베팅 성공, 가넷 2개를 받았어요.':` ${ON}의 가넷 베팅 성공.`}
      else if(win===null){S.gar[w]+=1;t+=w==='p'?' 가넷은 그대로 돌려받았어요.':''}
      else t+=w==='p'?' 건 가넷 1개를 잃었어요.':` ${ON}는 건 가넷을 잃었어요.`;
    }
    S.stake={p:0,a:0};return t;
  }
  function canUse(w,k){
    if(!S.items||S.phase!=='bet'||S.turn!==w||S.pending||S.usedR[w]||k==='nul'||!S.hand[w].includes(k))return false;
    if(k==='copy'){const l=S.last[other(w)];return !!l&&l!=='copy'}
    return true;
  }
  const take=(w,k)=>{const i=S.hand[w].indexOf(k);if(i>=0)S.hand[w].splice(i,1)};
  function useItem(w,k){
    if(!canUse(w,k))return;
    const o=other(w);take(w,k);S.usedR[w]=true;
    if(w==='a')speak('a','item');else $('pSay').textContent=`${IT[k].n} 사용`;
    log(`<b>${S.round}R</b> ${nm(w)}: 아이템 ${IT[k].n}`);
    if(S.hand[o].includes('nul')){
      if(o==='a'){
        if(aiWantsNul(k)){take('a','nul');S.last.p=k;S.last.a='nul';log(`<b>${S.round}R</b> ${ON}: 무효화로 막음`);S.result=`${ON}가 숨겨 둔 무효화를 꺼냈어요! ${IT[k].n}이 막혔어요.`;if(k==='jury')S.juryOff=true;render();return}
      }else{S.pending={w,k};render();return}
    }
    apply(w,k);
    if(w==='a')timer=setTimeout(aiDecide,700);else render();
  }
  function apply(w,k){
    const o=other(w);
    if(k==='chip'){S[stackK(w)]+=5;GA.fly(null,$(w+'Pile'),5)}
    if(k==='plus')S.bonus[w]+=2;
    if(k==='jury')S.jury[w]=true;
    if(k==='copy'){const c=S.last[o];S.hand[w].push(c);log(`<b>${S.round}R</b> ${nm(w)}: ${w==='p'?IT[c].n:'아이템'} 복사`)}
    S.last[w]=k;S.result='';
  }
  function resolvePrompt(yes){
    const {w,k}=S.pending;S.pending=null;
    if(yes){take('p','nul');S.last.a=k;S.last.p='nul';log(`<b>${S.round}R</b> 나: 무효화로 막음`);S.result=`무효화로 ${ON}의 ${IT[k].n}을 막았어요.`}
    else apply(w,k);
    render();if(w==='a')timer=setTimeout(aiDecide,700);
  }
  function aiWantsNul(k){let pr=L.nul;if(k==='chip')pr*=.5;if(k==='copy')pr*=.4;if(k==='plus'&&L.pro)pr=Math.abs(S.pc-S.ac)<=2?.95:.5;return Math.random()<pr}

  /* 컴퓨터의 판단 */
  function estP(){
    if(S.jury.a){const d=V==='holdem'?cmp(eff('a'),eff('p')):Math.sign(eff('a')-eff('p'));return {p:d>0?.97:d<0?.03:.5,p10:penalized('a')?1:0}}
    const cnt={};for(let n=1;n<=TOP;n++)cnt[n]=MAXN;
    if(L.count)S.used.forEach(n=>cnt[n]--);
    cnt[S.pc]--;if(V==='holdem'){cnt[S.comm[0]]--;cnt[S.comm[1]]--}
    let tot=0,w=0,pen=0;
    for(let n=1;n<=TOP;n++){const c=Math.max(0,cnt[n]);if(!c)continue;tot+=c;
      const me=n+S.bonus.a,d=V==='holdem'?cmp(me,eff('p')):Math.sign(me-eff('p'));
      w+=d>0?c:d===0?c*.5:0;
      if(V==='holdem'?hand(n).r>=2:n===TOP)pen+=c;}
    return {p:tot?w/tot:.5,p10:tot?pen/tot:0};
  }
  function aiPickItem(){
    if(!S.items||S.usedR.a)return null;
    const {p}=estP(),c=toCall('a'),ok=k=>canUse('a',k),rnd=Math.random();
    if(!L.count){const av=KEYS.filter(ok);return av.length&&rnd<.22?pick(av):null}
    if(ok('chip')&&(S.as<=12||S.round>=S.total)&&rnd<(L.pro?.9:.7))return 'chip';
    if(ok('jury')&&c>=2&&p>.3&&p<.7&&rnd<(L.pro?.8:.55))return 'jury';
    if(ok('plus')&&p>.25&&p<.6&&rnd<(L.pro?.6:.4))return 'plus';
    if(ok('copy')&&['plus','jury','chip'].includes(S.last.p)&&rnd<.6)return 'copy';
    return null;
  }
  function aiTurn(){
    const t=$('turn');t.textContent=`${ON}가 생각하고 있어요…`;t.className='turn';
    timer=setTimeout(()=>{if(!alive)return;const k=aiPickItem();if(k)useItem('a',k);else aiDecide()},800+Math.random()*800);
  }
  function aiDecide(){
    if(!alive||S.phase!=='bet'||S.turn!=='a'||S.pending)return;
    let {p,p10}=estP();
    if(!S.jury.a){p-=Math.min(S.pRaise,8)*L.read;p+=(Math.random()-.5)*2*L.noise}
    p=Math.max(.01,Math.min(.99,p));
    if(canStake('a')&&(L.count?p>.7&&Math.random()<(L.pro?.85:.6):Math.random()<.2))stake('a');
    const c=toCall('a'),mr=S.raises>=4?0:maxRaise('a');
    const fr=S.st.faced>=3?S.st.folded/S.st.faced:.35,bl=L.pro?L.bluff*(.6+fr):L.bluff;
    const evFold=-S.ab-p10*10,evCall=p*(S.pb+S.carry)-(1-p)*S.pb;
    const roll=Math.random(),small=k=>1+Math.floor(Math.random()*Math.min(k,mr));
    if(L.pro&&penalized('p')&&S.bonus.a===0&&mr>0&&S.raises<3&&roll<.7)return act('a','raise',Math.min(mr,2+Math.floor(Math.random()*4)));
    if(c>0&&evCall<evFold){if(mr>0&&roll<bl&&!S.jury.a)return act('a','raise',small(3));return act('a','fold')}
    if(p>L.raiseT&&mr>0&&roll>(L.pro?.3:.2))return act('a','raise',Math.max(1,Math.min(mr,Math.round((p-.5)*L.aggr+Math.random()*2))));
    if(p<.4&&mr>0&&roll<bl)return act('a','raise',small(L.pro?4:3));
    act('a','call');
  }
  /* 베팅 */
  function act(w,t,amt){
    if(S.phase!=='bet'||S.turn!==w||S.pending)return;
    const o=other(w),c=toCall(w);
    if(w==='p'&&c>0){S.st.faced++;if(t==='fold')S.st.folded++}
    if(t==='fold')return fold(w);
    S[stackK(w)]-=c;S[betK(w)]+=c;
    let line;
    if(t==='raise'){
      amt=Math.max(1,Math.min(amt,maxRaise(w)));
      S[stackK(w)]-=amt;S[betK(w)]+=amt;S.acted={p:false,a:false};S.raises++;
      if(w==='p')S.pRaise+=amt;
      line=c>0?`${c}개 받고 ${amt}개 더`:`${amt}개 레이즈`;speak(w,'raise',amt,line);GA.fly($(w+'Pile'),$('potPile'),c+amt);
    }else{line=c>0?`콜 (${c}개)`:'체크';speak(w,c>0?'call':'check',c,line);GA.fly($(w+'Pile'),$('potPile'),c)}
    S.acted[w]=true;log(`<b>${S.round}R</b> ${nm(w)}: ${line}`);
    if(S.acted[o]&&S.pb===S.ab)return showdown();
    S.turn=o;render();if(o==='a')aiTurn();
  }
  const show=w=>{const b=S.bonus[w],c=card(w),h=V==='holdem'?` (${hand(eff(w)).n})`:'';return (b?`${c}+${b}=${c+b}`:`${c}`)+h};
  function fold(w){
    const o=other(w),pot=S.pb+S.ab+S.carry;
    S[stackK(o)]+=pot;let pen=0;
    if(penalized(w)){pen=Math.min(10,S[stackK(w)]);S[stackK(w)]-=pen;S[stackK(o)]+=pen}
    speak(w,'fold',0,'다이');GA.fly($('potPile'),$(o+'Pile'),pot);GA.fly($(w+'Pile'),$(o+'Pile'),pen,400);
    const why=V==='holdem'?'스트레이트·트리플을 들고':`${TOP}을 들고`;
    const pt=pen?` ${why} 다이해서 벌칙 ${pen}개도 냈어요.`:'';
    S.result=(w==='p'?`다이했어요. 내 카드는 ${show('p')}였어요. 판돈 ${pot}개는 ${ON}에게 갔어요.${pt}`:`${ON}가 다이했어요! 상대 ${show('a')}, 나 ${show('p')}. 판돈 ${pot}개를 가져왔어요.${pt}`)+settleG(o);
    log(`<b>${S.round}R</b> ${nm(w)} 다이 · 나 ${show('p')} / ${ON} ${show('a')}${pen?` · 벌칙 ${pen}`:''}`);
    S.first=w;finish();
  }
  function showdown(){
    const pot=S.pb+S.ab+S.carry,d=V==='holdem'?cmp(eff('p'),eff('a')):Math.sign(eff('p')-eff('a'));
    if(d===0){
      S.carry=pot;S.result=`비겼어요 (${show('p')}). 판돈 ${pot}개가 다음 라운드로 넘어가요.`+settleG(null);
      log(`<b>${S.round}R</b> 무승부 · 나 ${show('p')} / ${ON} ${show('a')}`);S.first=other(S.first);finish(true);return;
    }
    const w=d>0?'p':'a';S[stackK(w)]+=pot;GA.fly($('potPile'),$(w+'Pile'),pot,500);
    S.result=(w==='p'?`이겼어요! 나 ${show('p')} vs ${ON} ${show('a')}. 판돈 ${pot}개를 가져왔어요.`:`졌어요. 나 ${show('p')} vs ${ON} ${show('a')}. 판돈 ${pot}개는 ${ON}에게 갔어요.`)+settleG(w);
    log(`<b>${S.round}R</b> ${w==='p'?'승리':'패배'} · 나 ${show('p')} / ${ON} ${show('a')} · 판돈 ${pot}`);
    S.first=other(w);finish();
  }
  function finish(keep){
    if(!keep)S.carry=0;
    S.pb=0;S.ab=0;S.used.push(S.pc,S.ac);if(V==='holdem')S.used.push(...S.comm);
    S.reveal=true;S.phase='done';S.turn=null;S.pending=null;
    let res=null;
    if(S.ps<=0||S.as<=0){S.over=true;res=S.ps<=0?'lose':'win';S.result+=res==='lose'?` 코인이 모두 떨어졌어요.`:` ${ON}의 코인을 모두 가져왔어요!`}
    else if(S.round>=S.total){
      S.over=true;
      if(S.carry){const h=Math.floor(S.carry/2);S.ps+=h;S.as+=S.carry-h;S.carry=0;S.result+=' 넘어온 판돈은 반씩 돌려받았어요.'}
      const d=S.ps-S.as;res=d>0?'win':d<0?'lose':'draw';
      S.result+=` ${S.total}라운드 종료! 나 ${S.ps}개 vs ${ON} ${S.as}개.`;
      log(`<b>최종</b> 나 ${S.ps} / ${ON} ${S.as}`);
    }else if(S.items&&!S.midDone&&S.round>=Math.floor(S.total/2)){S.midDue=true;S.midDone=true;S.result+=' 다음은 중간 뽑기 시간이에요.'}
    render();
    if(S.over){const msg=S.result;timer=setTimeout(()=>alive&&ctx.end(res,`나 ${S.ps}개 · ${ON} ${S.as}개`),1600);return msg}
    stopCd=GA.countdown($('cd'),3,n=>{$('bNext').textContent=`${S.midDue?'중간 뽑기로':'다음 라운드'} (${n})`},()=>{stopCd=null;goNext()});
  }
  function goNext(){
    if(S.phase!=='done'||S.over)return;if(stopCd){stopCd();stopCd=null}
    if(S.midDue){S.midDue=false;enterDraw('mid')}else startRound();
  }
  function pile(el,n){
    const size=n>150?20:10,t=Math.ceil(n/size);let h='',left=n;
    for(let i=0;i<Math.min(t,14);i++){const k=Math.min(size,left);left-=k;h+=`<span class="tower">${'<i></i>'.repeat(k)}</span>`}
    if(left>0)h+=`<span class="more">+${left}</span>`;el.innerHTML=h;
  }
  function setCard(id,n){const t=n?String(n):'';$(id+'Cn').textContent=t;$(id+'Ci').textContent=t;$(id+'Ci2').textContent=t;$(id+'F').classList.toggle('hi',n===TOP)}
  function render(){
    const drawing=S.phase==='draw';
    $('aChips').textContent=S.as;$('pChips').textContent=S.ps;$('aBet').textContent=S.ab;$('pBet').textContent=S.pb;
    $('pot').textContent=S.pb+S.ab+S.carry;pile($('aPile'),S.as);pile($('pPile'),S.ps);pile($('potPile'),S.pb+S.ab+S.carry);
    $('carry').textContent=S.carry&&S.phase==='bet'?`지난 라운드에서 넘어온 ${S.carry}개 포함`:'';
    $('round').textContent=Math.max(1,S.round);$('total').textContent=S.total;$('left').textContent=Math.max(0,S.total-S.round);$('deckN').textContent=S.deck.length;
    document.querySelectorAll('.ip .gi').forEach(e=>e.hidden=!S.items);
    $('aGar').textContent=S.gar.a;$('pGar').textContent=S.gar.p;ctx.setGar(S.gar.p);
    $('aStake').hidden=!S.stake.a;$('pStake').hidden=!S.stake.p;
    $('aHand').innerHTML=S.items?`아이템 ${[0,1].map(i=>i<S.hand.a.length?'<i>?</i>':'<i class="empty"></i>').join('')}`:'';
    setCard('a',S.ac);setCard('p',S.reveal?S.pc:0);/* 내 카드 숫자는 공개할 때만 넣어요(뒤집히는 동안 새 카드가 비치지 않게) */
    $('aCard').classList.toggle('up',!drawing&&S.round>0);$('pCard').classList.toggle('up',S.reveal);
    for(const w of ['a','p']){const b=$(w+'Bonus');b.hidden=!S.bonus[w];b.textContent=`+${S.bonus[w]}`}
    if(V==='holdem'){
      const on=S.round>0&&!drawing;
      $('comm').innerHTML=on?`<small>공유 카드</small><span class="cc">${S.comm[0]}</span><span class="cc">${S.comm[1]}</span>`:'';
      $('aHL').textContent=on?`상대 패: ${hand(eff('a')).n}`:'';
      $('pHL').textContent=on&&S.reveal?`내 패: ${hand(eff('p')).n}`:'';
    }
    const mine=S.phase==='bet'&&S.turn==='p'&&!S.pending,t=$('turn');
    if(S.over){t.textContent='게임 종료';t.className='turn mine'}
    else if(drawing){t.textContent='아이템 뽑기 시간';t.className='turn mine'}
    else if(S.pending){t.textContent='무효화를 쓸지 골라 주세요';t.className='turn mine'}
    else if(mine){t.textContent='당신의 차례예요';t.className='turn mine'}
    else if(S.phase==='done'){t.textContent='라운드 종료';t.className='turn'}
    let hint='';
    if(S.jury.p&&S.phase==='bet'){const d=V==='holdem'?cmp(eff('p'),eff('a')):Math.sign(eff('p')-eff('a'));hint=d>0?'배심원 의견: 베팅하세요 (O)':d<0?'배심원 의견: 포기하세요 (X)':'배심원 의견: 비기는 카드예요'}
    else if(S.juryOff&&S.phase==='bet')hint='배심원이 무효화됐어요';
    $('hint').textContent=hint;
    $('shop').hidden=!drawing;
    if(drawing){
      $('shopT').textContent=S.drawKind==='start'?'게임 시작 전 아이템 뽑기':'중간 아이템 뽑기';
      $('wCoin').textContent=S.ps;$('wGar').textContent=S.gar.p;$('drawMsg').textContent=S.drawMsg;
      $('shopHand').innerHTML=[0,1].map(i=>{const k=S.hand.p[i];return k?`<div><b>${IT[k].n}</b><small>${IT[k].d}</small></div>`:'<div class="empty">빈 슬롯</div>'}).join('');
      $('bBuy').disabled=S.spinning||S.ps<11;$('bDraw').disabled=S.spinning||S.gar.p<1||S.hand.p.length>=2;
      $('bDraw').textContent=S.hand.p.length>=2?'슬롯이 가득 찼어요':'뽑기 · 가넷 1';
      $('bStart').disabled=S.spinning;$('bStart').textContent=S.drawKind==='start'?'게임 시작':'다음 라운드 시작';
      $('aiShop').textContent=`${ON}는 이번 뽑기에서 아이템 ${S.aiDraws}개를 뽑았어요. 지금 ${S.hand.a.length}개를 들고 있어요.`;
    }
    const c=toCall('p'),mr=maxRaise('p');r=Math.max(1,Math.min(r,mr||1));
    $('bFold').disabled=!mine;$('bCall').disabled=!mine;$('bCall').textContent=c>0?`콜 (+${c})`:'체크';
    $('bRaise').disabled=!mine||mr<1||S.raises>=4;$('bRaise').textContent=c>0?`${c} 받고 ${r} 레이즈`:`레이즈 ${r}`;
    $('rMinus').disabled=!mine||r<=1;$('rPlus').disabled=!mine||r>=mr;
    $('btns').hidden=S.phase!=='bet';$('nextRow').hidden=S.phase!=='done'||S.over;$('note').hidden=drawing;
    if(!stopCd)$('bNext').textContent=S.midDue?'중간 뽑기로':'다음 라운드';
    $('result').textContent=S.result;
    const pr=$('prompt');
    if(S.pending){pr.hidden=false;pr.innerHTML=`<p>${ON}가 <b>${IT[S.pending.k].n}</b>을 쓰려고 해요. 숨겨 둔 무효화로 막을까요?</p><div class="row2"><button class="act go" id="pyY">무효화</button><button class="act" id="pyN">그냥 두기</button></div>`;$('pyY').onclick=()=>resolvePrompt(true);$('pyN').onclick=()=>resolvePrompt(false)}
    else pr.hidden=true;
    const it=$('items');it.hidden=!S.items||S.phase!=='bet';
    if(S.items&&S.phase==='bet'){
      const slots=[0,1].map(i=>{const k=S.hand.p[i];if(!k)return '<div class="it empty">빈 슬롯</div>';
        const cp=k==='copy'&&S.last.a&&S.last.a!=='copy'?` (${IT[S.last.a].n})`:'';
        if(k==='nul')return `<div class="it passive"><b>${IT[k].n}</b><small>${IT[k].d}</small></div>`;
        return `<button class="it" data-k="${k}" ${canUse('p',k)?'':'disabled'}><b>${IT[k].n}${cp}</b><small>${IT[k].d}</small></button>`}).join('');
      it.innerHTML=`<h3>내 아이템${S.usedR.p?' · 이번 라운드에 이미 썼어요':''}</h3>${slots}<button class="it side" id="bStake" ${canStake('p')?'':'disabled'}><b><svg class="ic"><use href="#gem"/></svg> 가넷 걸기</b><small>${S.stake.p?'이번 라운드에 걸었어요':'이기면 2개로 돌려받아요'}</small></button>`;
    }
    $('log').innerHTML=S.log.map(l=>`<li>${l}</li>`).join('')||'<li>게임이 시작됐어요.</li>';
  }
  $('items').onclick=e=>{const b=e.target.closest('button.it');if(!b)return;if(b.id==='bStake')stake('p');else useItem('p',b.dataset.k)};
  $('bBuy').onclick=buyGar;$('bDraw').onclick=drawItem;
  $('bStart').onclick=()=>{if(S.phase==='draw'&&!S.spinning)startRound()};
  $('bFold').onclick=()=>act('p','fold');$('bCall').onclick=()=>act('p','call');$('bRaise').onclick=()=>act('p','raise',r);
  $('rMinus').onclick=()=>{r--;render()};$('rPlus').onclick=()=>{r++;render()};
  $('bNext').onclick=goNext;
  init();
  return ()=>{alive=false;clearTimeout(timer);if(stopCd)stopCd()};
}
const optsBase=(chips)=>[
  {k:'chips',l:'시작 코인',v:[[15,'15'],[20,'20'],[30,'30'],[50,'50'],[100,'100']],d:chips},
  {k:'rounds',l:'총 라운드',v:[[5,'5'],[10,'10'],[15,'15'],[20,'20']],d:10},
  {k:'mode',l:'게임 모드',v:[['plain','일반전'],['item','아이템전']],d:'item'},
  {k:'gar',l:'시작 가넷',v:[[0,'0'],[1,'1'],[3,'3']],d:1}
];
GA.register({id:'poker',title:'인디언 포커',sub:'내 카드는 모른 채 상대 카드만 보고 베팅하는 심리전',desc:'1~10 카드 두 장씩 20장. 이마에 붙인 내 카드를 모른 채 베팅해요.',tags:['1:1','심리전'],
  art:`<svg viewBox="0 0 120 80"><rect x="22" y="10" width="40" height="58" rx="6" fill="#f3f5f8" transform="rotate(-8 42 39)"/><text x="40" y="50" font-family="Black Han Sans" font-size="30" fill="#d4213f" text-anchor="middle" transform="rotate(-8 42 39)">10</text><rect x="58" y="10" width="40" height="58" rx="6" fill="#0e1522" stroke="#8fc2ff" transform="rotate(8 78 39)"/><text x="78" y="50" font-family="Black Han Sans" font-size="30" fill="#8fc2ff" text-anchor="middle" transform="rotate(8 78 39)">?</text></svg>`,
  rules:['1~10 카드 두 장씩 20장(방송 규칙). 설정에서 1~20 한 장씩으로도 바꿀 수 있어요. 내 카드는 이마에 붙여 못 보고, 상대 카드만 보여요.','체크·콜, 레이즈, 다이 중에 골라요. 숫자가 큰 쪽이 판돈을 가져가요.','가장 높은 카드(10, 1~20 구성은 20)를 들고 다이하면 코인 10개 벌칙. 비기면 판돈은 다음 라운드로.','아이템전: 가넷으로 아이템을 뽑고(최대 2개, 비공개), 가넷 사이드 베팅을 할 수 있어요.'],
  opts:[{k:'deck',l:'카드 구성',v:[['10x2','1~10 두 장씩 (방송)'],['20','1~20 한 장씩']],d:'10x2'},...optsBase(30)],mount:(r,c)=>mount(r,c,'poker')});
GA.register({id:'holdem',title:'인디언 홀덤',sub:'인디언 포커에 공유 카드 2장과 족보를 더한 게임',desc:'카드 40장, 공유 카드 2장. 더블·스트레이트·트리플 족보로 승부해요.',tags:['1:1','심리전','족보'],
  art:`<svg viewBox="0 0 120 80"><rect x="8" y="16" width="32" height="46" rx="5" fill="#f3f5f8"/><text x="24" y="48" font-family="Black Han Sans" font-size="24" fill="#0d1118" text-anchor="middle">7</text><rect x="44" y="16" width="32" height="46" rx="5" fill="#f3f5f8"/><text x="60" y="48" font-family="Black Han Sans" font-size="24" fill="#0d1118" text-anchor="middle">8</text><rect x="80" y="16" width="32" height="46" rx="5" fill="#0e1522" stroke="#8fc2ff"/><text x="96" y="48" font-family="Black Han Sans" font-size="24" fill="#8fc2ff" text-anchor="middle">?</text><path d="M8 70h104" stroke="#f2c14e" stroke-width="2"/></svg>`,
  rules:['1~10 카드 네 장씩 40장. 바닥에 공유 카드 2장이 깔려요.','족보: 트리플(공유 2장과 내 카드가 같음) · 스트레이트(세 장이 연속, 10과 1도 이어짐) > 더블(공유 카드 한 장과 같음) > 족보 없음.','같은 족보면 내 카드 숫자가 큰 쪽이 이겨요.','스트레이트나 트리플을 들고 다이하면 코인 10개 벌칙. 비기면 판돈은 다음 라운드로 넘어가고, 그 라운드는 기본 베팅이 없어요.'],
  opts:optsBase(15),mount:(r,c)=>mount(r,c,'holdem')});
}
