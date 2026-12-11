/* 폭풍의 주식시장 (전원 참가) */
{
const GA=window.GA,esc=GA.esc;
const css=`
.sk .top{display:flex;justify-content:space-between;align-items:flex-end;gap:10px;flex-wrap:wrap}
.sk .big{font-family:"Black Han Sans",sans-serif;font-size:clamp(30px,7vw,44px);line-height:1;color:var(--gold2)}
.sk .board{display:grid;gap:8px;margin-top:12px}
.sk .st{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr) auto;gap:10px;align-items:center;border:1px solid var(--line);border-radius:16px;padding:10px 12px;background:var(--panel)}
.sk .st b{font-size:16px;display:flex;align-items:center;gap:6px}
.sk .st b i{width:10px;height:10px;border-radius:3px;display:inline-block}
.sk .st small{display:block;color:var(--dim);font-size:12px}
.sk .px{font-family:"Black Han Sans",sans-serif;font-size:26px;line-height:1}
.sk .up{color:#ff5c6c}.sk .dn{color:#5b9bff}
.sk .spark{width:100%;height:34px}
.sk .tr{grid-column:1/-1;display:flex;gap:6px;flex-wrap:wrap;align-items:center}
.sk .tr button{min-height:40px;border-radius:10px;border:1px solid var(--line);background:rgba(150,175,220,.08);font-weight:700;padding:0 12px;font-size:14px}
.sk .tr button.buy{border-color:rgba(255,92,108,.5)}.sk .tr button.sell{border-color:rgba(91,155,255,.5)}
.sk .tr button:disabled{opacity:.3}
.sk .tr .hold{margin-left:auto;font-size:13px;color:var(--dim)}
.sk .info{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
.sk .ic2{font-size:13px;font-weight:700;border-radius:999px;padding:3px 10px;border:1px solid var(--line);background:var(--panel)}
.sk .ic2 small{font-weight:500;color:var(--dim);margin-left:4px}
.sk .ic2.lie{text-decoration:line-through;opacity:.6}
.sk .exp{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;margin-top:8px}
.sk .exp div{text-align:center;border:1px dashed var(--line);border-radius:12px;padding:6px 4px;font-size:12px;color:var(--dim)}
.sk .exp b{display:block;font-family:"Black Han Sans",sans-serif;font-size:20px;color:var(--ink)}
.sk .npcs{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;margin-top:8px}
.sk .np{display:grid;grid-template-columns:36px minmax(0,1fr);gap:8px;align-items:center;text-align:left;border:1px solid var(--line);border-radius:14px;background:var(--panel);padding:8px}
.sk .np .av{width:36px;height:36px}.sk .np b{font-size:14px;display:block}.sk .np small{font-size:12px;color:var(--dim)}
.sk .np.on{border-color:var(--gar2);background:rgba(212,33,63,.14)}.sk .np:disabled{opacity:.4}
.sk .ask{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}.sk .ask .act{flex:1;min-height:46px}
.sk .lead{width:100%;border-collapse:collapse;font-size:14px}.sk .lead td{padding:6px 4px;border-bottom:1px solid var(--line)}.sk .lead td.r{text-align:right;font-variant-numeric:tabular-nums}
.sk .lead tr.me td{background:rgba(242,193,78,.08)}.sk .lead .av{width:26px;height:26px;display:inline-block;vertical-align:middle;margin-right:6px}
.sk .panel{margin-top:14px;border:1px solid var(--line);border-radius:18px;padding:14px;background:linear-gradient(180deg,rgba(150,175,220,.08),rgba(150,175,220,.02))}
.sk .panel h3{margin:0 0 4px;font-size:18px}
.sk .move{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;margin-top:8px}
.sk .move div{text-align:center;border-radius:12px;padding:8px 4px;background:var(--panel);border:1px solid var(--line)}
.sk .move b{display:block;font-family:"Black Han Sans",sans-serif;font-size:22px}
`;
const STK=[{k:'R',n:'가넷전자',c:'#ff4d6a'},{k:'B',n:'블랙건설',c:'#8fa3c4'},{k:'G',n:'지니바이오',c:'#4fd08a'},{k:'Y',n:'폭풍해운',c:'#f2c14e'}];
const VALS=[-4,-3,-2,-2,-1,-1,1,1,2,2,3,4];
const LIE={'의리':.03,'겁쟁이':.1,'계산':.12,'기회':.3,'변덕':.25};
const BASE={'의리':.85,'겁쟁이':.7,'계산':.6,'기회':.55,'변덕':.5};
const sgn=v=>v>0?`+${v}`:`${v}`;
function mount(root,ctx){
  const $=GA.$,T=ctx.set.turns||5,meId='me';
  if(!document.getElementById('css-sk')){const st=document.createElement('style');st.id='css-sk';st.textContent=css;document.head.appendChild(st)}
  const field=(ctx.field||ctx.npcs).slice();
  const ids=[meId,...field.map(c=>c.id)];
  const chOf=id=>field.find(c=>c.id===id);
  const nm=id=>id===meId?(ctx.me?ctx.me.name:'나'):chOf(id).name;
  const av=id=>id===meId?(ctx.me?GA.avatar({g:ctx.me.g,c1:ctx.me.c1,c2:ctx.me.c2}):''):GA.avatar(chOf(id));
  /* 연합: 정보를 자동으로 공유 */
  const myAllies=new Set((ctx.allies||[]).filter(id=>chOf(id)));
  const pairs={};
  if(ctx.npcAllies)for(const [a,b] of Object.entries(ctx.npcAllies)){if(chOf(a)&&chOf(b))pairs[a]=b}
  else{const sh=GA.shuffle(field.map(c=>c.id));for(let i=0;i+1<sh.length;i+=2)if(Math.random()<.5){pairs[sh[i]]=sh[i+1];pairs[sh[i+1]]=sh[i]}}
  root.innerHTML=`<div class="sk">
    <section class="table"><div class="top"><div><span class="note" style="margin:0">폭풍의 주식시장 · <span id="turnL"></span></span><div class="big" id="worth"></div><small class="note" style="margin:0">내 총자산 (현금 + 주식)</small></div><div class="note" style="margin:0;text-align:right">현금 <b id="cash" style="color:var(--ink)"></b><br>순위 <b id="rank" style="color:var(--ink)"></b></div></div>
    <div class="board" id="board"></div></section>
    <div class="panel"><h3>내 정보 카드</h3><p class="note" style="margin:0">이번 턴 각 주식의 등락은 모든 참가자가 받은 정보 카드의 합이에요. 내가 아는 카드로 예상해 보세요.</p>
      <div class="info" id="info"></div><div class="exp" id="exp"></div></div>
    <div class="panel" id="mkt"><h3>정보 거래</h3><p class="note" style="margin:0">캐릭터와 정보를 바꾸거나 가넷으로 사요. 턴마다 캐릭터당 한 번이에요. 거짓 정보를 줄 수도 있어요.${myAllies.size?' 연합은 매 턴 정보를 자동으로 공유해요.':''}</p>
      <div class="npcs" id="npcs"></div><div id="askBox"></div></div>
    <p class="result" id="result" style="margin-top:14px"></p>
    <button class="act go" id="close" style="width:100%;margin-top:6px">장 마감</button>
    <div class="panel"><h3>자산 순위</h3><table class="lead" id="lead"></table></div>
    <div id="ally"></div>
    <details class="rules"><summary>게임 규칙</summary><ul>
      <li>주식 4종목이 모두 20원에서 시작하고, 참가자는 현금 100원으로 시작해요. 시장은 ${T}턴 열려요.</li>
      <li>매 턴 모두 정보 카드 2장을 받아요. "가넷전자 +3"처럼 한 종목의 등락 값이 적혀 있어요. 그 턴에 종목의 가격은 모든 참가자의 카드 값을 더한 만큼 움직여요(최저 1원).</li>
      <li>장 마감 전에 사고팔아요. 모든 참가자의 거래가 끝난 뒤 가격이 움직여요.</li>
      <li>정보는 연합끼리 자동으로 공유되고, 캐릭터와 교환하거나 가넷으로 살 수 있어요. 신뢰가 낮거나 기회주의적인 캐릭터는 거짓 정보를 줄 수 있어요.</li>
      <li>마지막 턴이 끝나면 총자산 순위가 나와요. 1위면 승리예요.</li>
      <li>방송 '폭풍의 주식시장'의 정보전 구조를 참고한 아케이드 규칙이에요.</li></ul></details>
    <section style="margin-top:14px"><h3 style="margin:0 0 8px;font-size:18px">기록</h3><ul class="log" id="log"></ul></section></div>`;
  let S,alive=true,timer=null,AP=null;
  const P=id=>S.pl[id];
  function init(){
    S={turn:1,price:{R:20,B:20,G:20,Y:20},hist:{R:[20],B:[20],G:[20],Y:[20]},pl:{},log:[],sel:null,last:null,done:false};
    for(const id of ids)S.pl[id]={cash:100,sh:{R:0,B:0,G:0,Y:0},cards:[],known:[],asked:{}};
    deal();render();
  }
  function deal(){
    for(const id of ids){const p=P(id);p.cards=[0,1].map(()=>({s:GA.pick(STK).k,v:GA.pick(VALS)}));p.known=p.cards.map(c=>({...c,from:id,lie:false}));p.asked={}}
    /* 연합끼리 공유 */
    for(const id of ids){
      const friends=id===meId?[...myAllies]:[...(pairs[id]?[pairs[id]]:[]),...(myAllies.has(id)?[meId]:[])];
      for(const f of friends){for(const c of P(f).cards)P(id).known.push({...c,from:f,lie:false})}
    }
    S.extra=false;
    for(const a of myAllies)AP&&AP.ping(a,`${S.turn}턴 제 카드: ${P(a).cards.map(c=>STK.find(s=>s.k===c.s).n+' '+sgn(c.v)).join(', ')}`);
  }
  const worth=id=>{const p=P(id);return p.cash+STK.reduce((a,s)=>a+p.sh[s.k]*S.price[s.k],0)};
  const expOf=id=>{const e={R:0,B:0,G:0,Y:0};for(const c of P(id).known)e[c.s]+=c.v;return e};
  function trust(id){return GA.getTrust(id,{'의리':.6,'겁쟁이':.5,'계산':.5,'기회':.45,'변덕':.5}[chOf(id).per])}
  function giveCard(from,to,paid){
    const c=chOf(from),lieP=(myAllies.has(from)?.3:1)*LIE[c.per]*(paid?.6:1)*(trust(from)<.35?2:1);
    const real=GA.pick(P(from).cards),lie=Math.random()<lieP;
    const card={s:real.s,v:lie?-real.v:real.v,from,lie};
    P(to).known.push(card);return card;
  }
  function ask(kind){
    const id=S.sel;if(!id||P(meId).asked[id]||S.done)return;
    const c=chOf(id),me=P(meId);
    if(kind==='buy'){if(!ctx.spend(1))return;me.asked[id]=true;const card=giveCard(id,meId,true);S.log.unshift(`<b>${S.turn}턴</b> ${esc(c.name)}에게 가넷 1개로 정보를 샀어요: ${STK.find(s=>s.k===card.s).n} ${sgn(card.v)}`);S.reply=`${c.name}: "${GA.pick(['좋아요, 이거 드릴게요.','거래 성립.','쉿, 비밀이에요.'])}"`;GA.setTrust(id,trust(id)+.03)}
    if(kind==='swap'){
      me.asked[id]=true;
      const pr=BASE[c.per]*(.4+trust(id))+(myAllies.has(id)?.3:0)+(ctx.me&&ctx.me.style==='schemer'?.12:0);
      if(Math.random()<pr){const mine=GA.pick(me.cards);P(id).known.push({...mine,from:meId,lie:false});const card=giveCard(id,meId,false);S.log.unshift(`<b>${S.turn}턴</b> ${esc(c.name)}와 정보 교환: ${STK.find(s=>s.k===card.s).n} ${sgn(card.v)}`);S.reply=`${c.name}: "${GA.pick(['서로 하나씩이죠.','좋아요, 바꿔요.','믿어 볼게요.'])}"`;GA.setTrust(id,trust(id)+.03)}
      else{S.reply=`${c.name}: "${GA.pick(['정보는 안 팔아요.','이번엔 혼자 갈래요.','글쎄요, 손해 같은데요.'])}"`;S.log.unshift(`<b>${S.turn}턴</b> ${esc(c.name)}가 정보 교환을 거절했어요.`)}
    }
    render();
  }
  function trade(k,n){
    if(S.done)return;const p=P(meId),pr=S.price[k];
    if(n>0){const q=Math.min(n,Math.floor(p.cash/pr));if(q<1)return;p.cash-=q*pr;p.sh[k]+=q}
    else{const q=Math.min(-n,p.sh[k]);if(q<1)return;p.cash+=q*pr;p.sh[k]-=q}
    render();
  }
  function aiTrade(id){
    const c=chOf(id),p=P(id),lv=c.lv,e=expOf(id);
    if(lv==='b')for(const s of STK)e[s.k]+=Math.round((Math.random()-.5)*6);
    for(const s of STK)if(e[s.k]<0&&p.sh[s.k]){p.cash+=p.sh[s.k]*S.price[s.k];p.sh[s.k]=0}
    const best=STK.slice().sort((a,b)=>e[b.k]-e[a.k])[0];
    if(e[best.k]>0){
      for(const s of STK)if(s.k!==best.k&&p.sh[s.k]&&e[s.k]<e[best.k]-1&&lv!=='b'){p.cash+=p.sh[s.k]*S.price[s.k];p.sh[s.k]=0}
      const frac=lv==='p'?1:lv==='a'?.75:.5,q=Math.floor(p.cash*frac/S.price[best.k]);p.cash-=q*S.price[best.k];p.sh[best.k]+=q;
    }
    /* 프로는 몰래 정보를 사서 모아요 */
    if(lv==='p'){const others=field.filter(x=>x.id!==id);for(let i=0;i<2;i++){const f=GA.pick(others).id;const r=GA.pick(P(f).cards);P(id).known.push({...r,from:f})}}
  }
  function close(){
    if(S.done)return;S.done=true;render();
    for(const c of field)aiTrade(c.id);
    const mv={R:0,B:0,G:0,Y:0};for(const id of ids)for(const cd of P(id).cards)mv[cd.s]+=cd.v;
    for(const s of STK){S.price[s.k]=Math.max(1,S.price[s.k]+mv[s.k]);S.hist[s.k].push(S.price[s.k])}
    S.last=mv;
    S.log.unshift(`<b>${S.turn}턴 마감</b> ${STK.map(s=>`${s.n} ${sgn(mv[s.k])}`).join(' · ')}`);
    const lies=P(meId).known.filter(k=>k.lie);
    render();
    timer=setTimeout(()=>{
      if(!alive)return;
      if(S.turn>=T){
        for(const id of ids){const p=P(id);for(const s of STK){p.cash+=p.sh[s.k]*S.price[s.k];p.sh[s.k]=0}}
        const rank=ids.slice().sort((a,b)=>worth(b)-worth(a)),pos=rank.indexOf(meId)+1;
        const res=pos===1?'win':pos<=3?'draw':'lose';
        $('result').textContent=`장 종료! 총자산 ${worth(meId)}원으로 ${ids.length}명 중 ${pos}위.`;
        timer=setTimeout(()=>alive&&ctx.end(res,`총자산 ${worth(meId)}원 · ${ids.length}명 중 ${pos}위`,{ranking:rank,scores:Object.fromEntries(rank.map(id=>[id,`${worth(id)}원`]))}),1400);return;
      }
      S.turn++;S.done=false;deal();S.reply='';render();
    },1600);
  }
  function spark(k){
    const h=S.hist[k],mx=Math.max(...h),mn=Math.min(...h),W=100,H=30;
    const pts=h.map((v,i)=>`${h.length<2?W:i/(h.length-1)*W},${H-(mx===mn?H/2:(v-mn)/(mx-mn)*H)}`).join(' ');
    return `<svg class="spark" viewBox="-2 -2 104 34" preserveAspectRatio="none"><polyline points="${pts}" fill="none" stroke="${STK.find(s=>s.k===k).c}" stroke-width="2.5" vector-effect="non-scaling-stroke"/></svg>`;
  }
  function render(){
    const me=P(meId),rank=ids.slice().sort((a,b)=>worth(b)-worth(a));
    $('turnL').textContent=`${S.turn} / ${T}턴`;$('worth').textContent=`${worth(meId)}원`;$('cash').textContent=`${me.cash}원`;$('rank').textContent=`${rank.indexOf(meId)+1} / ${ids.length}위`;
    $('board').innerHTML=STK.map(s=>{const h=S.hist[s.k],d=h.length>1?h[h.length-1]-h[h.length-2]:0;
      return `<div class="st"><span><b><i style="background:${s.c}"></i>${s.n}</b><small>지난 턴 <span class="${d>0?'up':d<0?'dn':''}">${d?sgn(d):'-'}</span></small></span>${spark(s.k)}<span class="px ${d>0?'up':d<0?'dn':''}">${S.price[s.k]}</span>
        <div class="tr"><button class="buy" data-k="${s.k}" data-n="1" ${S.done||me.cash<S.price[s.k]?'disabled':''}>1주 사기</button><button class="buy" data-k="${s.k}" data-n="999" ${S.done||me.cash<S.price[s.k]?'disabled':''}>최대 사기</button><button class="sell" data-k="${s.k}" data-n="-1" ${S.done||!me.sh[s.k]?'disabled':''}>1주 팔기</button><button class="sell" data-k="${s.k}" data-n="-999" ${S.done||!me.sh[s.k]?'disabled':''}>전부 팔기</button><span class="hold">보유 ${me.sh[s.k]}주</span></div></div>`}).join('');
    const rev=S.done&&S.last;
    $('info').innerHTML=me.known.map(c=>`<span class="ic2${rev&&c.lie?' lie':''}" style="border-color:${STK.find(s=>s.k===c.s).c}">${STK.find(s=>s.k===c.s).n} ${sgn(c.v)}<small>${c.from===meId?'내 카드':esc(nm(c.from))+(myAllies.has(c.from)?' (연합)':'')}${rev&&c.lie?' · 거짓!':''}</small></span>`).join('');
    const e=expOf(meId);
    $('exp').innerHTML=S.done&&S.last?STK.map(s=>`<div>${s.n}<b class="${S.last[s.k]>0?'up':S.last[s.k]<0?'dn':''}">${sgn(S.last[s.k])}</b>실제 등락</div>`).join(''):STK.map(s=>`<div>${s.n}<b class="${e[s.k]>0?'up':e[s.k]<0?'dn':''}">${sgn(e[s.k])}</b>아는 정보 합</div>`).join('');
    $('npcs').innerHTML=field.map(c=>`<button class="np${S.sel===c.id?' on':''}${myAllies.has(c.id)?' isally':''}" data-id="${c.id}" ${me.asked[c.id]||S.done?'disabled':''}><span class="av">${GA.avatar(c)}</span><span><b>${esc(c.name)}${myAllies.has(c.id)?'<span class="allyb">연합</span>':''}</b><small>${c.per}${me.asked[c.id]?' · 거래함':''}</small></span></button>`).join('');
    const sc=S.sel&&chOf(S.sel);
    $('askBox').innerHTML=sc&&!me.asked[S.sel]&&!S.done?`<div class="ask"><button class="act" id="aSwap">정보 1장씩 교환</button><button class="act go" id="aBuy" ${ctx.gar<1?'disabled':''}>가넷 1개로 정보 사기</button></div>`:'';
    $('askBox').insertAdjacentHTML('beforeend',S.reply?`<p class="note">${esc(S.reply)}</p>`:'');
    const aS=$('aSwap');if(aS)aS.onclick=()=>ask('swap');const aB=$('aBuy');if(aB)aB.onclick=()=>ask('buy');
    $('close').disabled=S.done;$('close').textContent=S.done?'가격이 움직이는 중…':S.turn>=T?'마지막 장 마감':`${S.turn}턴 장 마감`;
    $('lead').innerHTML=`<tbody>${rank.map((id,i)=>`<tr class="${id===meId?'me':''}"><td class="r" style="width:2em">${i+1}</td><td><span class="av">${av(id)}</span>${esc(nm(id))}${myAllies.has(id)?'<span class="allyb">연합</span>':''}</td><td class="r">${worth(id)}원</td></tr>`).join('')}</tbody>`;
    $('log').innerHTML=S.log.map(l=>`<li>${l}</li>`).join('')||'<li>장이 열렸어요.</li>';
  }
  $('board').onclick=e=>{const b=e.target.closest('button[data-k]');if(b)trade(b.dataset.k,+b.dataset.n)};
  $('npcs').onclick=e=>{const b=e.target.closest('.np');if(!b||b.disabled)return;S.sel=S.sel===b.dataset.id?null:b.dataset.id;S.reply='';render()};
  $('close').onclick=close;
  AP=GA.allyPanel({el:$('ally'),ctx,field,allies:myAllies,game:'폭풍의 주식시장',
    help:['연합은 매 턴 정보 카드 2장을 자동으로 공유하고, 무전으로도 알려 줘요.','"비밀 정보 더 줘": 연합이 다른 참가자에게서 몰래 알아낸 카드를 한 장씩 더 줘요(턴마다 1번, 배신하면 거짓).','연합과의 정보 교환은 거절당할 확률이 낮고, 거짓말도 덜 해요.'],
    signals:[{k:'extra',label:'비밀 정보 더 줘',when:()=>!S.done&&!S.extra}],
    onSignal(k){if(k==='extra'){S.extra=true;const say={};for(const a of myAllies){const src=GA.pick(ids.filter(x=>x!==meId&&x!==a)),real=GA.pick(P(src).cards),lie=Math.random()<LIE[chOf(a).per]*.8;const card={s:real.s,v:lie?-real.v:real.v,from:a,lie};P(meId).known.push(card);say[a]=`${chOf(src).name}한테 들었는데 ${STK.find(s=>s.k===card.s).n} ${sgn(card.v)}래요.`}render();return {say}}},
    brief:()=>`${S.turn}/${T}턴, 주가 ${STK.map(s=>s.n+S.price[s.k]).join(' ')}.`,
    onChange(){for(const a of myAllies)if(!P(meId).known.some(c=>c.from===a))for(const c of P(a).cards)P(meId).known.push({...c,from:a,lie:false});render()}});
  init();
  return ()=>{alive=false;clearTimeout(timer)};
}
GA.register({id:'stock',title:'폭풍의 주식시장',sub:'흩어진 정보를 모아 주가를 예측하는 전원 참가 정보전',desc:'12명이 같은 시장에서 거래해요. 정보를 교환하고 연합으로 공유해 총자산 1위를 노려요.',tags:['전원 참가','정보전','연합'],multi:true,field:true,
  art:`<svg viewBox="0 0 120 80"><path d="M6 64h108" stroke="#8fc2ff" stroke-opacity=".4"/><polyline points="8,56 26,44 40,50 58,26 74,34 92,14 112,20" fill="none" stroke="#ff4d6a" stroke-width="3"/><polyline points="8,40 28,48 46,36 64,52 84,46 112,58" fill="none" stroke="#5b9bff" stroke-width="2.5"/><circle cx="92" cy="14" r="4" fill="#f2c14e"/></svg>`,
  rules:['주식 4종목, 현금 100원, 5턴. 매 턴 모두 정보 카드 2장("가넷전자 +3")을 받아요.','종목 가격은 모든 참가자 카드 값의 합만큼 움직여요. 장 마감 전에 사고팔아요.','정보는 연합끼리 공유하고, 캐릭터와 교환하거나 가넷으로 사요. 거짓 정보를 줄 수도 있어요.','총자산 1위면 승리, 2~3위면 무승부. 방송 게임을 참고한 아케이드 규칙이에요.'],
  opts:[{k:'turns',l:'턴 수',v:[[4,'4턴'],[5,'5턴'],[6,'6턴']],d:5},{k:'gar',l:'시작 가넷',v:[[0,'0'],[1,'1'],[3,'3']],d:1}],mount});
}
