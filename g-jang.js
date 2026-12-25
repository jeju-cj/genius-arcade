/* 십이장기 */
{
const GA=window.GA;
const css=`
.jg .bar{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.jg .handrow{display:flex;gap:6px;min-height:52px;align-items:center;flex-wrap:wrap;margin:8px 0}
.jg .handrow .lab{font-size:13px;color:var(--dim);margin-right:4px}
.jg .board{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;width:100%;max-width:330px;margin:6px auto;padding:8px;border-radius:18px;background:linear-gradient(180deg,#1a2233,#0b0f17);border:1px solid var(--line);box-shadow:0 0 30px rgba(143,194,255,.15)}
.jg .cell{position:relative;aspect-ratio:1;border-radius:12px;background:rgba(150,175,220,.06);border:1px solid rgba(160,190,240,.14);display:grid;place-items:center;padding:0}
.jg .cell.home-a{background:rgba(143,194,255,.1)}.jg .cell.home-p{background:rgba(242,193,78,.08)}
.jg .cell.sel{outline:3px solid var(--glow)}.jg .cell.last{box-shadow:inset 0 0 0 2px rgba(255,77,106,.6)}
.jg .cell.tgt::after{content:"";position:absolute;width:26%;height:26%;border-radius:50%;background:rgba(143,194,255,.55);box-shadow:0 0 12px var(--glow)}
.jg .cell.tgt.cap::after{width:86%;height:86%;background:transparent;border:3px solid rgba(255,77,106,.8);box-shadow:0 0 14px rgba(255,77,106,.6)}
.jg .pc{position:relative;width:84%;height:84%;border-radius:14px;display:grid;place-items:center;font-family:"Black Han Sans",sans-serif;font-size:clamp(24px,7vw,32px)}
.jg .pc.p{background:linear-gradient(160deg,#fff4d0,#f2c14e);color:#3a2604;box-shadow:0 4px 0 #9c6b12,0 6px 12px rgba(0,0,0,.5)}
.jg .pc.a{background:linear-gradient(160deg,#cfe3ff,#5b8fd8);color:#08182e;box-shadow:0 -4px 0 #24508f,0 -6px 12px rgba(0,0,0,.5);transform:rotate(180deg)}
.jg .pc.K{font-size:clamp(28px,8vw,36px)}
.jg .pc i{position:absolute;width:6px;height:6px;border-radius:50%;background:currentColor;opacity:.7}
.jg .hp{width:46px;height:46px;border-radius:10px;font-family:"Black Han Sans",sans-serif;font-size:22px;display:grid;place-items:center;border:0;padding:0}
.jg .hp.p{background:linear-gradient(160deg,#fff4d0,#f2c14e);color:#3a2604}
.jg .hp.a{background:linear-gradient(160deg,#cfe3ff,#5b8fd8);color:#08182e}
.jg .hp.sel{outline:3px solid var(--glow)}
.jg .tools{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;align-items:center}
`;
const NAME={K:'왕',R:'장',B:'상',P:'자',Q:'후'};
const VAL={K:0,R:5,B:4,P:1.2,Q:6};
const DIRS={K:[[-1,-1],[0,-1],[1,-1],[-1,0],[1,0],[-1,1],[0,1],[1,1]],R:[[0,-1],[-1,0],[1,0],[0,1]],B:[[-1,-1],[1,-1],[-1,1],[1,1]],P:[[0,-1]],Q:[[0,-1],[-1,-1],[1,-1],[-1,0],[1,0],[0,1]]};
const idx=(x,y)=>y*3+x,X=i=>i%3,Y=i=>(i/3)|0;
const opp=s=>s==='p'?'a':'p';
const home=s=>s==='p'?3:0;/* s의 진영(맨 아랫줄/윗줄) */
function dirs(t,s){const d=DIRS[t];return s==='p'?d:d.map(([x,y])=>[x,-y])}
function initial(){
  const b=new Array(12).fill(null);
  b[idx(0,3)]={t:'R',s:'p'};b[idx(1,3)]={t:'K',s:'p'};b[idx(2,3)]={t:'B',s:'p'};b[idx(1,2)]={t:'P',s:'p'};
  b[idx(0,0)]={t:'B',s:'a'};b[idx(1,0)]={t:'K',s:'a'};b[idx(2,0)]={t:'R',s:'a'};b[idx(1,1)]={t:'P',s:'a'};
  return {b,h:{p:{R:0,B:0,P:0},a:{R:0,B:0,P:0}},turn:'p',win:null,ply:0};
}
const clone=g=>({b:g.b.map(c=>c&&{...c}),h:{p:{...g.h.p},a:{...g.h.a}},turn:g.turn,win:g.win,ply:g.ply});
function moves(g){
  const s=g.turn,out=[];
  for(let i=0;i<12;i++){const c=g.b[i];if(!c||c.s!==s)continue;
    for(const [dx,dy] of dirs(c.t,s)){const x=X(i)+dx,y=Y(i)+dy;if(x<0||x>2||y<0||y>3)continue;const j=idx(x,y);const d=g.b[j];if(d&&d.s===s)continue;out.push({f:i,to:j,cap:!!d})}}
  for(const t of ['R','B','P']){if(!g.h[s][t])continue;
    for(let j=0;j<12;j++){if(g.b[j]||Y(j)===home(opp(s)))continue;out.push({f:-1,t,to:j,cap:false})}}
  return out;
}
function play(g,m){
  const n=clone(g),s=g.turn;
  if(m.f<0){n.h[s][m.t]--;n.b[m.to]={t:m.t,s}}
  else{const c=n.b[m.f],d=n.b[m.to];
    if(d){if(d.t==='K')n.win=s;else n.h[s][d.t==='Q'?'P':d.t]++}
    n.b[m.to]=c;n.b[m.f]=null;
    if(c.t==='P'&&Y(m.to)===home(opp(s)))c.t='Q';}
  if(!n.win){const o=opp(s);const ki=n.b.findIndex(c=>c&&c.t==='K'&&c.s===o);if(ki>=0&&Y(ki)===home(s))n.win=o}
  /* 상대 진영에 들어간 내 왕은, 상대 차례가 끝날 때까지 살아남으면 승리 — 위에서 처리됨 */
  n.turn=opp(s);n.ply++;if(!n.win&&n.ply>=150)n.win='draw';
  return n;
}
function evalFor(g,s){
  if(g.win)return g.win===s?10000:g.win==='draw'?0:-10000;
  let v=0;
  for(let i=0;i<12;i++){const c=g.b[i];if(!c)continue;let w=VAL[c.t];
    if(c.t==='K'){const adv=c.s==='p'?3-Y(i):Y(i);w+=adv*.25}
    if(c.t==='P'){const adv=c.s==='p'?3-Y(i):Y(i);w+=adv*.15}
    v+=c.s===s?w:-w}
  for(const t of ['R','B','P']){v+=(g.h[s][t]-g.h[opp(s)][t])*VAL[t]*.9}
  return v;
}
function search(g,depth,alpha,beta,deadline,ctr){
  if(g.win||depth===0)return {v:evalFor(g,g.turn)};
  if(++ctr.n%2048===0&&performance.now()>deadline)ctr.stop=true;
  if(ctr.stop)return {v:0};
  let ms=moves(g);if(!ms.length)return {v:-10000};ms.sort((a,b)=>(b.cap-a.cap)||(a.f<0)-(b.f<0));
  let best=-Infinity,bm=ms[0];
  for(const m of ms){
    const n=play(g,m);
    let v=n.win?(n.win===g.turn?10000+depth:n.win==='draw'?0:-10000-depth):-search(n,depth-1,-beta,-alpha,deadline,ctr).v;
    if(ctr.stop)break;
    if(v>best){best=v;bm=m}
    if(v>alpha)alpha=v;if(alpha>=beta)break;
  }
  return {v:best,m:bm};
}
function aiMove(g,L){
  const ms=moves(g);if(!ms.length)return null;
  if(L.depth===1&&Math.random()<.35)return GA.pick(ms);
  const limit=L.depth>=5?1400:L.depth>=3?450:120,deadline=performance.now()+limit;
  let best=search(g,1,-Infinity,Infinity,Infinity,{n:0}).m;
  for(let d=2;d<=L.depth+1;d++){const ctr={n:0};const r=search(g,d,-Infinity,Infinity,deadline,ctr);if(ctr.stop)break;best=r.m;if(Math.abs(r.v)>=9000)break}
  return best;
}
GA.jang={css,NAME,dirs,initial,moves,play,X,Y,idx};
function mount(root,ctx){
  const $=GA.$,L=ctx.L,ON=ctx.opp.name;
  if(!document.getElementById('css-jg')){const st=document.createElement('style');st.id='css-jg';st.textContent=css;document.head.appendChild(st)}
  root.innerHTML=`<div class="jg"><section class="table">
    <div class="bar"><div class="who"><span class="av">${GA.avatar(ctx.opp)}</span><strong>${GA.esc(ON)}</strong><span class="lvl ${ctx.opp.lv}">${L.lvl}</span></div><div class="say" id="aSay"></div></div>
    <div class="handrow" id="aHand"></div>
    <div class="board" id="board"></div>
    <div class="handrow" id="pHand"></div>
    <div class="turn" id="turn"></div></section>
    <p class="result" id="result" style="margin-top:14px"></p>
    <div class="tools"><button class="gbtn" id="undo"><svg class="ic"><use href="#gem"/></svg> 무르기 · 가넷 1</button><span class="note" style="margin:0">내 마지막 수와 상대 응수를 되돌려요.</span></div>
    <details class="rules"><summary>게임 규칙</summary><ul>
      <li>3×4 판에서 왕·장·상·자 4개씩으로 둬요. 아래쪽 금색이 나예요.</li>
      <li>왕은 8방향, 장은 앞뒤좌우, 상은 대각선, 자는 앞으로 한 칸. 자가 맨 끝 줄에 닿으면 후(대각선 뒤 빼고 6방향)가 돼요.</li>
      <li>잡은 말은 내 말이 되고, 내 차례에 상대 진영(맨 끝 줄)을 뺀 빈칸에 놓을 수 있어요. 후를 잡으면 자로 돌아와요.</li>
      <li>상대 왕을 잡거나, 내 왕이 상대 진영에 들어가 한 턴을 버티면 승리예요.</li></ul></details>
    <section style="margin-top:14px"><h3 style="margin:0 0 8px;font-size:18px">기보</h3><ul class="log" id="log"></ul></section></div>`;
  let G,hist,sel=null,last=null,timer=null,alive=true,logs=[];
  const sq=i=>`${'ABC'[X(i)]}${4-Y(i)}`;
  function init(){G=initial();hist=[];sel=null;last=null;logs=[];render()}
  function legalFrom(from){return moves(G).filter(m=>from.f>=0?m.f===from.f:(m.f<0&&m.t===from.t))}
  function doMove(m,who){
    const c=m.f>=0?G.b[m.f]:{t:m.t},cap=G.b[m.to];
    logs.unshift(`<b>${G.ply+1}</b> ${who==='p'?'나':GA.esc(ON)}: ${NAME[c.t]} ${m.f>=0?sq(m.f)+'→':'놓기 '}${sq(m.to)}${cap?` (${NAME[cap.t]} 잡음)`:''}`);
    G=play(G,m);last=m.to;sel=null;render();
    if(G.win){const res=G.win==='draw'?'draw':G.win==='p'?'win':'lose';$('aSay').textContent=G.win==='a'?GA.pick(L.talk.win):G.win==='p'?GA.pick(L.talk.lose):'';timer=setTimeout(()=>alive&&ctx.end(res,res==='draw'?'150수 제한으로 무승부':res==='win'?'상대 왕을 무너뜨렸어요.':'왕을 지키지 못했어요.'),1000);return}
    if(G.turn==='a')timer=setTimeout(()=>{if(!alive)return;$('turn').textContent=`${ON}가 수를 읽는 중…`;timer=setTimeout(()=>{if(!alive)return;const mv=aiMove(G,L);if(!mv){G.win='p';render();ctx.end('win','상대가 둘 수 있는 수가 없어요.');return}doMove(mv,'a')},60)},400);
  }
  function click(i){
    if(G.turn!=='p'||G.win)return;
    const c=G.b[i];
    if(sel){const m=legalFrom(sel).find(m=>m.to===i);if(m){hist.push(G);doMove(m,'p');return}}
    if(c&&c.s==='p'){sel={f:i};render();return}
    sel=null;render();
  }
  function handClick(t){if(G.turn!=='p'||G.win)return;sel=sel&&sel.f<0&&sel.t===t?null:{f:-1,t};render()}
  function undo(){if(G.turn!=='p'||G.win||!hist.length)return;if(!ctx.spend(1))return;G=hist.pop();sel=null;last=null;logs.unshift('<b>무르기</b> 가넷 1개를 써서 한 수 되돌렸어요.');render()}
  function render(){
    const tg=sel?legalFrom(sel):[];
    $('board').innerHTML=G.b.map((c,i)=>{
      const cls=['cell',Y(i)===0?'home-a':Y(i)===3?'home-p':'',sel&&sel.f===i?'sel':'',last===i?'last':''];
      const t=tg.find(m=>m.to===i);if(t)cls.push('tgt',t.cap?'cap':'');
      const dots=c?dirs(c.t,'p').map(([dx,dy])=>`<i style="left:${50+dx*38}%;top:${50+dy*38}%;transform:translate(-50%,-50%)"></i>`).join(''):'';
      return `<button class="${cls.join(' ')}" data-i="${i}" aria-label="${sq(i)}${c?' '+(c.s==='p'?'내 ':'상대 ')+NAME[c.t]:''}">${c?`<span class="pc ${c.s} ${c.t}">${NAME[c.t]}${dots}</span>`:''}</button>`}).join('');
    const hand=(s)=>['R','B','P'].flatMap(t=>Array(G.h[s][t]).fill(t)).map(t=>`<button class="hp ${s}${s==='p'&&sel&&sel.f<0&&sel.t===t?' sel':''}" data-t="${t}" ${s==='a'?'disabled':''}>${NAME[t]}</button>`).join('');
    $('aHand').innerHTML=`<span class="lab">${GA.esc(ON)}의 포로</span>`+hand('a');
    $('pHand').innerHTML=`<span class="lab">내 포로</span>`+hand('p');
    $('turn').textContent=G.win?'게임 종료':G.turn==='p'?(sel?'옮길 칸을 고르세요':'내 차례예요 — 말이나 포로를 고르세요'):`${ON}의 차례`;
    $('turn').className='turn'+(G.turn==='p'&&!G.win?' mine':'');
    $('undo').disabled=!(G.turn==='p'&&!G.win&&hist.length&&ctx.gar>0);
    $('log').innerHTML=logs.map(l=>`<li>${l}</li>`).join('')||'<li>내가 먼저 둬요.</li>';
  }
  $('board').onclick=e=>{const b=e.target.closest('.cell');if(b)click(+b.dataset.i)};
  $('pHand').onclick=e=>{const b=e.target.closest('.hp');if(b)handClick(b.dataset.t)};
  $('undo').onclick=undo;
  init();
  return ()=>{alive=false;clearTimeout(timer)};
}
GA.register({id:'jang',title:'십이장기',sub:'3×4 판 위의 작은 장기, 잡은 말을 다시 쓰는 두뇌 대결',desc:'왕·장·상·자 4개씩. 잡은 말을 내 편으로 다시 놓을 수 있어요.',tags:['1:1','보드'],
  art:`<svg viewBox="0 0 120 80"><g fill="none" stroke="#8fc2ff" stroke-opacity=".5"><rect x="35" y="4" width="50" height="72" rx="4"/><path d="M51.7 4v72M68.3 4v72M35 22h50M35 40h50M35 58h50"/></g><rect x="53" y="59" width="14" height="14" rx="3" fill="#f2c14e"/><text x="60" y="70" font-family="Black Han Sans" font-size="10" fill="#3a2604" text-anchor="middle">왕</text><rect x="53" y="7" width="14" height="14" rx="3" fill="#5b8fd8"/><text x="60" y="18" font-family="Black Han Sans" font-size="10" fill="#08182e" text-anchor="middle">왕</text></svg>`,
  rules:['3×4 판, 왕·장·상·자 4개씩. 자가 끝 줄에 닿으면 후로 승격.','잡은 말은 내 차례에 빈칸에 놓을 수 있어요(상대 진영 제외).','상대 왕을 잡거나, 내 왕이 상대 진영에서 한 턴을 버티면 승리.','가넷: 무르기 — 내 마지막 수를 되돌려요.'],
  opts:[{k:'gar',l:'시작 가넷',v:[[0,'0'],[1,'1'],[3,'3']],d:1}],mount});
}
