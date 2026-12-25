/* 흑과 백 */
{
const GA=window.GA;
const css=`
.bw .opp{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
.bw .score{font-family:"Black Han Sans",sans-serif;font-size:clamp(34px,8vw,48px);line-height:1}
.bw .score small{font-family:"Noto Sans KR";font-size:14px;color:var(--dim);margin-left:4px}
.bw .rem{display:flex;gap:4px;flex-wrap:wrap;margin-top:6px}
.bw .rem i{width:16px;height:22px;border-radius:4px}
.bw .k{background:#14161b;border:1px solid #c9a24a}.bw .w{background:#f3f5f8;border:1px solid #cfd5df}
.bw .rem i.gone{opacity:.15}
.bw .arena{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:12px;margin:18px 0;padding:16px 0;border-block:1px solid var(--line)}
.bw .slot{justify-self:center;width:clamp(70px,18vw,92px);aspect-ratio:3/4;border-radius:12px;border:2px dashed var(--line);display:grid;place-items:center;font-family:"Black Han Sans",sans-serif;font-size:clamp(34px,8vw,46px)}
.bw .slot.k{border:2px solid #c9a24a;background:linear-gradient(160deg,#23262d,#0b0c0f);color:#f2c14e;box-shadow:0 0 24px rgba(242,193,78,.25)}
.bw .slot.w{border:2px solid #fff;background:linear-gradient(160deg,#fff,#dfe5ee);color:#0d1118;box-shadow:0 0 24px rgba(143,194,255,.35)}
.bw .slot.hide{color:transparent}
.bw .vs{text-align:center;font-family:"Black Han Sans",sans-serif;font-size:22px;color:var(--dim)}
.bw .vs b{display:block;font-size:clamp(22px,5vw,30px);color:var(--ink)}
.bw .vs b.win{color:var(--gold2)}.bw .vs b.lose{color:var(--gar2)}
.bw .lbl{text-align:center;font-size:13px;color:var(--dim);margin-top:6px}
.bw .dots{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin-top:6px}
.bw .dots i{width:26px;height:26px;border-radius:50%;border:1px solid var(--line);display:grid;place-items:center;font-style:normal;font-size:12px;font-weight:700}
.bw .dots i.W{background:rgba(242,193,78,.25);border-color:var(--gold)}.bw .dots i.L{background:rgba(212,33,63,.25);border-color:var(--gar2)}.bw .dots i.D{background:rgba(143,194,255,.15)}
.bw .tiles{display:grid;grid-template-columns:repeat(9,minmax(0,1fr));gap:6px;margin-top:14px}
@media(max-width:520px){.bw .tiles{grid-template-columns:repeat(5,minmax(0,1fr))}}
.bw .tile{aspect-ratio:3/4;border-radius:10px;font-family:"Black Han Sans",sans-serif;font-size:clamp(24px,6vw,32px);min-height:56px}
.bw .tile.k{background:linear-gradient(160deg,#2a2d35,#0b0c0f);color:#f2c14e;border:2px solid #c9a24a}
.bw .tile.w{background:linear-gradient(160deg,#fff,#dfe5ee);color:#0d1118;border:2px solid #fff}
.bw .tile:not(:disabled):hover{transform:translateY(-3px);box-shadow:0 0 18px rgba(143,194,255,.5)}
.bw .tile:disabled{opacity:.2;cursor:not-allowed}
.bw .tools{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;align-items:center}
`;
GA.bwCss=css;
function mount(root,ctx){
  const $=GA.$,L=ctx.L,ON=ctx.opp.name;
  if(!document.getElementById('css-bw')){const st=document.createElement('style');st.id='css-bw';st.textContent=css;document.head.appendChild(st)}
  root.innerHTML=`<div class="bw">
  <section class="table">
    <div class="opp"><div class="who"><span class="av">${GA.avatar(ctx.opp)}</span><strong>${GA.esc(ON)}</strong><span class="lvl ${ctx.opp.lv}">${L.lvl}</span></div><div class="score" id="aSc">0<small>점</small></div></div>
    <div class="rem" id="aRem"></div><div class="say" id="aSay" style="margin-top:6px"></div>
    <div class="arena"><div><div class="slot" id="aSlot"></div><div class="lbl">${GA.esc(ON)}</div></div><div class="vs" id="vs">VS<b></b></div><div><div class="slot" id="pSlot"></div><div class="lbl">나</div></div></div>
    <div class="opp"><div class="who"><span class="av">${ctx.me?GA.avatar({g:ctx.me.g,c1:ctx.me.c1,c2:ctx.me.c2}):""}</span><strong>${ctx.me?GA.esc(ctx.me.name):"나"}</strong></div><div class="score" id="pSc">0<small>점</small></div></div>
    <div class="dots" id="dots"></div>
    <div class="turn" id="turn"></div>
  </section>
  <p class="result" id="result" style="margin-top:14px"></p>
  <div class="tiles" id="mine"></div>
  <div class="tools"><button class="gbtn" id="scout"><svg class="ic"><use href="#gem"/></svg> 정찰 · 가넷 1</button><span class="note" style="margin:0" id="scoutTxt">상대가 먼저 낸 타일이 5 이상인지 알려 줘요.</span></div>
  <details class="rules"><summary>게임 규칙</summary><ul>
    <li>둘 다 0~8 타일 9개를 가져요. 짝수(0·2·4·6·8)는 흑, 홀수(1·3·5·7)는 백이에요.</li>
    <li>선이 먼저 타일을 내면 후는 그 색만 보고 타일을 내요. 큰 숫자가 1점, 같으면 무승부예요.</li>
    <li>낸 숫자는 공개되지 않고 승패만 알려 줘요. 이긴 쪽이 다음 라운드 선이 돼요.</li>
    <li>먼저 5점을 따거나, 9라운드가 끝났을 때 점수가 높은 쪽이 이겨요.</li></ul></details>
  <section style="margin-top:14px"><h3 style="margin:0 0 8px;font-size:18px">기록</h3><ul class="log" id="log"></ul></section></div>`;
  let S,timer=null,alive=true;
  const col=n=>n%2===0?'k':'w',colN=c=>c==='k'?'흑':'백';
  function init(){
    S={pt:new Set([0,1,2,3,4,5,6,7,8]),at:new Set([0,1,2,3,4,5,6,7,8]),ps:0,as:0,round:1,lead:Math.random()<.5?'p':'a',hist:[],cur:{p:null,a:null},phase:'play',log:[],scout:null,over:false,aScout:null,res:'',aGar:ctx.gar};
    S.log.unshift(`<b>시작</b> ${S.lead==='p'?'내가':ON+'가'} 선이에요.`);
    next();
  }
  function next(){
    S.cur={p:null,a:null};S.scout=null;S.aScout=null;S.phase='play';S.res='';$('aSay').textContent='';
    render();if(S.lead==='a')timer=setTimeout(()=>alive&&aiPlay(),900);
  }
  /* 컴퓨터: 내(사용자) 타일 추정 — 지금까지의 색과 승패에 맞는 경우를 뽑아 봐요 */
  function samples(N){
    const rounds=S.hist.map(h=>({c:col(h.p),a:h.a,r:h.r}));
    if(S.cur.p!==null)rounds.push({c:col(S.cur.p),a:null,r:null,lo:S.aScout});
    const out=[],used=new Array(9).fill(false),seq=[];let nodes=0;
    const order=rounds.map((_,i)=>i);
    function ok(i,n){const R=rounds[i];if(col(n)!==R.c)return false;if(R.lo!==undefined&&R.lo!==null&&((n>=5)!==R.lo))return false;if(R.r===null)return true;return Math.sign(R.a-n)===R.r}
    function dfs(k){
      if(out.length>=N||nodes++>20000)return;
      if(k===order.length){out.push(seq.slice());return}
      const i=order[k];const cand=GA.shuffle([0,1,2,3,4,5,6,7,8]);
      for(const n of cand){if(used[n]||!ok(i,n))continue;used[n]=true;seq[i]=n;dfs(k+1);used[n]=false;if(out.length>=N)return}
    }
    for(let t=0;t<6&&out.length<N;t++)dfs(0);
    return {out,cur:S.cur.p!==null?rounds.length-1:-1};
  }
  function aiPlay(){
    if(!alive||S.over)return;
    const mine=[...S.at].sort((a,b)=>a-b);let t;
    if(S.lead==='a'){
      if(!L.count)t=GA.pick(mine);
      else{const w=mine.map(n=>L.pro?(n===0||n===8?1.6:1+(4-Math.abs(4-n))*.15):1);let s=Math.random()*w.reduce((a,b)=>a+b,0);t=mine[mine.length-1];for(let i=0;i<mine.length;i++){s-=w[i];if(s<=0){t=mine[i];break}}}
    }else{
      const c=col(S.cur.p);
      if(!L.count){const hi=Math.random()<.5;t=hi?mine[mine.length-1-Math.floor(Math.random()*Math.min(3,mine.length))]:GA.pick(mine)}
      else{
        let {out,cur}=samples(L.pro?300:80);
        if(L.pro&&S.aGar>0&&out.length){const xs=out.map(s=>s[cur]);const hi=xs.filter(x=>x>=5).length/xs.length;if(hi>.25&&hi<.75){S.aGar--;S.aScout=S.cur.p>=5;$('aSay').textContent='정찰을 쓰겠습니다.';S.log.unshift(`<b>${S.round}R</b> ${ON}: 정찰 사용`);({out,cur}=samples(300))}}
        const xs=out.length?out.map(s=>s[cur]):[0,1,2,3,4,5,6,7,8].filter(n=>col(n)===c);
        const thr=L.pro?.78:.62;let best=null;
        for(const n of mine){const w=xs.filter(x=>n>x).length/xs.length;if(w>=thr){best=n;break}}
        if(best===null){const need=S.as>=4||9-S.round<5-S.as;best=need?mine[mine.length-1]:mine[0]}
        if(!L.pro&&Math.random()<.15)best=GA.pick(mine);
        t=best;
      }
    }
    S.cur.a=t;S.at.delete(t);
    if(S.lead==='a'){$('aSay').textContent=GA.pick(['제 타일은 정했습니다.','자, 받아 보시죠.','골랐어요!']);render()}
    else resolve();
  }
  function play(n){
    if(S.phase!=='play'||S.cur.p!==null||!S.pt.has(n))return;
    if(S.lead==='a'&&S.cur.a===null)return;
    S.cur.p=n;S.pt.delete(n);
    if(S.lead==='p'){render();timer=setTimeout(()=>alive&&aiPlay(),900)}else resolve();
  }
  function resolve(){
    S.phase='show';const d=Math.sign(S.cur.p-S.cur.a);
    S.hist.push({p:S.cur.p,a:S.cur.a,r:Math.sign(S.cur.a-S.cur.p)});
    if(d>0){S.ps++;S.res='win';S.lead='p'}else if(d<0){S.as++;S.res='lose';S.lead='a'}else S.res='draw';
    S.log.unshift(`<b>${S.round}R</b> 나 ${S.cur.p} vs ${ON} ${colN(col(S.cur.a))} → ${d>0?'승':d<0?'패':'무'}`);
    render();
    const left=9-S.round;
    const done=S.ps>=5||S.as>=5||S.round>=9||S.ps+left<S.as||S.as+left<S.ps;
    timer=setTimeout(()=>{
      if(!alive)return;
      if(done){S.over=true;const res=S.ps>S.as?'win':S.ps<S.as?'lose':'draw';render();ctx.end(res,`최종 점수 나 ${S.ps} : ${S.as} ${ON}`);return}
      S.round++;next();
    },1800);
  }
  function scout(){
    if(S.lead!=='a'||S.cur.a===null||S.cur.p!==null||S.scout!==null||!ctx.spend(1))return;
    S.scout=S.cur.a>=5;S.log.unshift(`<b>${S.round}R</b> 나: 정찰 사용`);render();
  }
  function render(){
    $('aSc').innerHTML=`${S.as}<small>점</small>`;$('pSc').innerHTML=`${S.ps}<small>점</small>`;
    const aK=[...S.at].filter(n=>col(n)==='k').length,aW=[...S.at].length-aK;
    $('aRem').innerHTML=`<span class="note" style="margin:0 6px 0 0">남은 타일</span>`+Array.from({length:5},(_,i)=>`<i class="k${i<aK?'':' gone'}"></i>`).join('')+Array.from({length:4},(_,i)=>`<i class="w${i<aW?'':' gone'}"></i>`).join('');
    const a=S.cur.a,p=S.cur.p,showA=S.phase==='show';
    $('aSlot').className='slot'+(a!==null?' '+col(a)+(showA?' hide':' hide'):'');$('aSlot').textContent=a!==null?'?':'';
    $('pSlot').className='slot'+(p!==null?' '+col(p):'');$('pSlot').textContent=p!==null?p:'';
    const vs=$('vs').querySelector('b');vs.textContent=S.phase==='show'?(S.res==='win'?'승리':S.res==='lose'?'패배':'무승부'):'';vs.className=S.res;
    $('dots').innerHTML=Array.from({length:9},(_,i)=>{const h=S.hist[i];if(!h)return `<i>${i+1}</i>`;const d=Math.sign(h.p-h.a);return `<i class="${d>0?'W':d<0?'L':'D'}">${d>0?'승':d<0?'패':'무'}</i>`}).join('');
    const myTurn=S.phase==='play'&&p===null&&(S.lead==='p'||a!==null)&&!S.over;
    $('turn').textContent=S.over?'게임 종료':myTurn?(S.lead==='p'?`${S.round}라운드 · 내가 선이에요. 타일을 내세요`:`${S.round}라운드 · ${ON}가 ${colN(col(a))} 타일을 냈어요`):S.phase==='show'?'결과 공개':`${ON}가 고르는 중…`;
    $('turn').className='turn'+(myTurn?' mine':'');
    $('result').textContent=S.scout!==null?`정찰 결과: ${ON}의 타일은 ${S.scout?'5 이상':'4 이하'}이에요.`:'';
    $('mine').innerHTML=[0,1,2,3,4,5,6,7,8].map(n=>`<button class="tile ${col(n)}" data-n="${n}" ${myTurn&&S.pt.has(n)?'':'disabled'} aria-label="${colN(col(n))} ${n}">${n}</button>`).join('');
    $('scout').disabled=!(myTurn&&S.lead==='a'&&S.scout===null&&ctx.gar>0);
    $('log').innerHTML=S.log.map(l=>`<li>${l}</li>`).join('');
  }
  $('mine').onclick=e=>{const b=e.target.closest('.tile');if(b)play(+b.dataset.n)};
  $('scout').onclick=scout;
  init();
  return ()=>{alive=false;clearTimeout(timer)};
}
GA.register({id:'bw',title:'흑과 백',sub:'색만 보고 상대 숫자를 추리하는 타일 대결',desc:'0~8 타일 9개. 상대가 낸 타일의 색만 보고 숫자를 추리해요.',tags:['1:1','추리'],
  art:`<svg viewBox="0 0 120 80"><rect x="22" y="14" width="34" height="48" rx="6" fill="#14161b" stroke="#c9a24a" stroke-width="2"/><text x="39" y="48" font-family="Black Han Sans" font-size="26" fill="#f2c14e" text-anchor="middle">?</text><rect x="64" y="14" width="34" height="48" rx="6" fill="#f3f5f8"/><text x="81" y="48" font-family="Black Han Sans" font-size="26" fill="#0d1118" text-anchor="middle">7</text></svg>`,
  rules:['0~8 타일 9개. 짝수는 흑, 홀수는 백이에요.','선이 낸 타일의 색만 보고 후가 타일을 내요. 큰 숫자가 1점.','숫자는 끝까지 공개되지 않아요. 먼저 5점이면 승리.','가넷: 정찰 — 상대가 먼저 낸 타일이 5 이상인지 알려 줘요.'],
  opts:[{k:'gar',l:'시작 가넷',v:[[0,'0'],[1,'1'],[3,'3']],d:1}],mount});
}
