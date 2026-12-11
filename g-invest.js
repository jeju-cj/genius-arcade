/* 투자와 기부 (전원 참가, 아케이드 규칙) */
{
const GA=window.GA,esc=GA.esc;
const INC=10;
function mount(root,ctx){
  const K=GA.mmKit(ctx),{field,ids,chOf,nm,allies,betray,later,$}=K;
  const R=ctx.set.rounds||5,n=ids.length,TH=Math.round(INC*n*.4);
  root.innerHTML=`<div class="mm iv"><section class="table">
    <div class="top"><div><span class="note" style="margin:0">투자와 기부 · <span id="rL"></span></span><div class="big" id="coins"></div><small class="note" style="margin:0">내 코인 · 순위 <b id="rank"></b></small></div><div class="note" style="margin:0;text-align:right">기금 성공 기준<br><b style="color:var(--gold2);font-size:22px">${TH}코인 이상</b></div></div>
    <p class="note" style="margin:10px 0 0">이번 라운드 수입 ${INC}코인 중 얼마를 공동 기금에 기부할까요? 나머지는 내 금고로 가요.</p>
    <div class="step" id="amt"><div class="stepv"><span id="amtV">0</span><small>기부할 코인 (최대 ${INC})</small></div><button data-d="-5">−5</button><button data-d="-1">−1</button><button data-d="1">+1</button><button data-d="5">+5</button></div>
    <div class="panel" id="allyP" ${allies.size?'':'hidden'}><h3>연합 약속</h3><p class="note" style="margin:0">연합에게 이번에 얼마씩 기부하자고 약속해요. 몰래 어길 수도 있어요.</p><div class="opts" id="pledge"></div></div>
    <div class="tools"><button class="gbtn" id="peekB">가넷 1개로 한 명의 기부 내역 보기</button></div>
    <div class="npcs" id="npcs" hidden></div>
    <div class="chips" id="peeks"></div>
    <button class="act go" id="go" style="width:100%;margin-top:12px"></button>
    <p class="result" id="result" style="margin-top:10px"></p></section>
    <div class="panel"><h3>라운드 기록</h3><table class="lead" id="hist"></table></div>
    <div class="panel"><h3>순위</h3><table class="lead" id="lead"></table></div>
    <div id="ally"></div>
    <details class="rules"><summary>게임 규칙</summary><ul>
      <li>${R}라운드 동안 매번 모두 ${INC}코인을 받아요. 그중 얼마를 공동 기금에 낼지 몰래 정해요(0~${INC}).</li>
      <li>기금 합계가 ${TH}코인 이상이면 2배로 불어나서 모두에게 똑같이 나눠요(버림). 기준에 못 미치면 기금은 사라져요.</li>
      <li><b>먹튀 몰수</b>: 그 라운드에 가장 적게 낸 사람(들)은 이번에 챙긴 코인(${INC} − 기부액)을 모두 빼앗겨요. 빼앗긴 코인은 가장 많이 낸 기부왕(들)이 나눠 가져요(버림). 모두 같으면 아무 일도 없어요.</li>
      <li>그래서 꼴찌만 피하면 챙긴 만큼 이득이고, 기부왕이 되면 몰수된 코인을 받아요. 너무 아끼면 꼴찌가 돼서 다 잃어요.</li>
      <li>개인 기부액은 비밀이에요. 라운드마다 기금 합계, 가장 많이 낸 금액과 가장 적게 낸 금액, 기부왕·먹튀 인원만 공개돼요.</li>
      <li>연합과 기부 약속을 할 수 있지만 몰래 어길 수 있어요. 가넷 1개로 한 명의 기부 내역을 볼 수 있어요.</li>
      <li>최종 코인 1위가 승리. 아케이드 규칙으로 재구성했어요.</li></ul></details>
    <section style="margin-top:14px"><h3 style="margin:0 0 8px;font-size:18px">기록</h3><ul class="log" id="log"></ul></section></div>`;
  let S,AP=null;
  const P=id=>S.pl[id];
  function init(){S={r:0,pl:{},amt:5,pledge:null,phase:'pick',hist:[],peekOpen:false,peeked:{},log:[]};for(const id of ids)S.pl[id]={coins:0,d:[]};render()}
  /* 꼴찌(몰수)만 피하면서 덜 내기 vs 기부왕 노리기 */
  function aiDon(c){
    const last=S.hist[S.hist.length-1],mn=last?last.mn:3,mx=last?last.mx:8,me=P(c.id),wasLow=last&&me.low===S.r-1;
    const r=Math.random();let d;
    switch(c.per){
      case '의리':d=7+Math.floor(r*4);break;
      case '겁쟁이':d=mn+2+Math.floor(r*3);break;
      case '계산':d=c.lv==='p'?(r<.35?mx+(mx<INC?1:0):mn+1+Math.floor(r*3)):mn+1+Math.floor(r*2);break;
      case '기회':d=r<.3?Math.min(INC,mx+1):r<.45?Math.floor(r*4):mn+1+Math.floor(Math.random()*3);break;
      default:d=mn-1+Math.floor(r*6);
    }
    if(c.lv==='b')d+=Math.round((Math.random()-.5)*4);
    if(wasLow)d+=3;
    return Math.max(0,Math.min(INC,d));
  }
  function go(){
    if(S.phase!=='pick')return;
    const don={me:S.amt},bt=[];
    for(const c of field){let d=aiDon(c);if(allies.has(c.id)&&S.pledge!==null){if(betray(c.id,1.3)){bt.push(c.id);d=Math.min(d,Math.floor(S.pledge/3))}else d=S.pledge}don[c.id]=d}
    const fund=ids.reduce((a,id)=>a+don[id],0),ok=fund>=TH,share=ok?Math.floor(fund*2/n):0;
    const mx=Math.max(...Object.values(don)),mn=Math.min(...Object.values(don));
    const tops=ids.filter(id=>don[id]===mx),lows=ids.filter(id=>don[id]===mn);
    let pool=0;
    for(const id of ids){const p=P(id),kept=INC-don[id];p.d.push(don[id]);
      if(mx!==mn&&lows.includes(id)){pool+=kept;p.low=S.r;p.coins+=share}else p.coins+=kept+share}
    const prize=mx!==mn?Math.floor(pool/tops.length):0;if(prize)tops.forEach(id=>P(id).coins+=prize);
    for(const b of bt){GA.setTrust(b,K.trust(b)-.05)}
    const h={fund,ok,share,mx,mn,pool,prize,tops:mx!==mn?tops.length:0,lows:mx!==mn?lows.length:0,myTop:mx!==mn&&tops.includes('me'),myLow:mx!==mn&&lows.includes('me'),bt:bt.length};
    S.hist.push(h);
    S.log.unshift(`<b>${S.r+1}R</b> 기금 ${fund} ${ok?`→ 성공, 1인 ${share}코인`:'→ 기준 미달, 사라짐'}${h.tops?` · 최고 ${mx} / 최저 ${mn} · 기부왕 ${h.tops}명(+${prize}) · 먹튀 ${h.lows}명 몰수`:' · 모두 같은 금액'}${h.myTop?' · 내가 기부왕!':''}${h.myLow?' · 내가 먹튀, 챙긴 코인 몰수…':''}`);
    if(bt.length)S.log.unshift(`<b>${S.r+1}R</b> 연합 중 누군가 약속보다 적게 낸 것 같아요… (기금 합계로 추정)`);
    S.phase='show';render();
    later(()=>{S.r++;S.pledge=null;S.rep=false;if(S.r>=R){S.phase='end';render();K.finish(K.rankBy(id=>P(id).coins),`${P('me').coins}코인`,id=>`${P(id).coins}코인`)}else{S.phase='pick';render()}},2400);
  }
  function render(){
    const me=P('me'),pk=S.phase==='pick',rank=K.rankBy(id=>P(id).coins);
    $('rL').textContent=`${Math.min(S.r+1,R)} / ${R}라운드`;$('coins').textContent=`${me.coins}코인`;$('rank').textContent=`${rank.indexOf('me')+1} / ${n}`;
    S.amt=Math.max(0,Math.min(INC,S.amt));$('amtV').textContent=S.amt;
    $('amt').querySelectorAll('button').forEach(b=>b.disabled=!pk);
    $('allyP').hidden=!allies.size;$('pledge').innerHTML=[0,5,8,10].map(v=>`<button class="opt" data-v="${v}" aria-pressed="${S.pledge===v}" ${pk?'':'disabled'}><b>${v}코인씩</b><small>연합 ${allies.size}명</small></button>`).join('');
    $('peekB').disabled=S.phase==='end'||ctx.gar<1||!S.hist.length;
    $('npcs').hidden=!S.peekOpen;$('npcs').innerHTML=K.npcGrid(null,false,c=>S.peeked[c.id]?'확인함':c.per);
    $('peeks').innerHTML=Object.keys(S.peeked).map(id=>`<span class="chip">${nm(id)}<small>${P(id).d.join(' · ')||'-'}</small></span>`).join('');
    $('go').disabled=!pk;$('go').textContent=pk?`${S.amt}코인 기부하고 ${INC-S.amt}코인 챙기기`:S.phase==='show'?'다음 라운드 준비 중…':'게임 끝';
    const h=S.hist[S.hist.length-1];
    $('result').textContent=S.phase==='pick'?'':h?`기금 ${h.fund} ${h.ok?`성공 · 1인 ${h.share}코인`:'미달'}${h.myTop?` · 기부왕! +${h.prize}`:''}${h.myLow?` · 먹튀 몰수 −${INC-P('me').d[P('me').d.length-1]}`:''}`:'';
    $('hist').innerHTML=`<tbody>${S.hist.map((x,i)=>`<tr class="${x.ok?'':'bad'}"><td>${i+1}R</td><td class="r">기금 ${x.fund}</td><td class="r">${x.ok?`+${x.share}`:'실패'}</td><td class="r">내 기부 ${me.d[i]}</td><td class="r">${x.tops?`최고 ${x.mx} · 최저 ${x.mn}`:'모두 같음'}</td></tr>`).join('')||'<tr><td>아직 기록이 없어요.</td></tr>'}</tbody>`;
    $('lead').innerHTML=K.table(rank.map((id,i)=>({id,n:i+1,cells:[S.phase==='end'?`총 기부 ${P(id).d.reduce((a,b)=>a+b,0)}`:'',`${P(id).coins}코인`]})));
    $('log').innerHTML=S.log.map(l=>`<li>${l}</li>`).join('')||'<li>첫 라운드예요.</li>';
  }
  $('amt').onclick=e=>{const b=e.target.closest('button[data-d]');if(!b||S.phase!=='pick')return;S.amt+=+b.dataset.d;render()};
  $('pledge').onclick=e=>{const b=e.target.closest('.opt');if(!b||S.phase!=='pick')return;const v=+b.dataset.v;S.pledge=S.pledge===v?null:v;render()};
  $('peekB').onclick=()=>{S.peekOpen=!S.peekOpen;render()};
  $('npcs').onclick=e=>{const b=e.target.closest('.np');if(!b||S.peeked[b.dataset.id]||!ctx.spend(1))return;S.peeked[b.dataset.id]=true;S.peekOpen=false;S.log.unshift(`가넷 1개로 ${nm(b.dataset.id)}의 기부 내역을 봤어요.`);render()};
  $('go').onclick=go;
  AP=K.panel({game:'투자와 기부',
    help:['연합 약속: 위에서 금액을 고르면 연합이 그만큼 내요(배신하면 몰래 적게 내요).','"얼마 냈어?": 지난 라운드에 연합이 낸 금액을 들어요. 배신한 연합은 부풀려 말해요(라운드마다 1번).'],
    signals:[{k:'rep',label:'지난번에 얼마 냈어?',when:()=>S.phase==='pick'&&S.hist.length&&!S.rep}],
    onSignal(k){if(k==='rep'){S.rep=true;const say={};for(const a of allies){const d=P(a).d[P(a).d.length-1];const lie=d<5&&betray(a,2);say[a]=`지난번엔 ${lie?Math.min(10,d+4+Math.floor(Math.random()*3)):d}코인 냈어요.`}return {say}}},
    brief:()=>`${S.r+1}/${R}라운드, 지난 기금 ${S.hist.length?S.hist[S.hist.length-1].fund:'없음'}, 성공 기준 ${TH}.`,onChange:render});
  init();
  return K.stop;
}
GA.register({id:'invest',title:'투자와 기부',sub:'함께 낼까, 혼자 챙길까. 공동 기금 딜레마',desc:'적게 내고 많이 챙기고 싶지만, 꼴찌로 적게 내면 챙긴 코인을 몰수당해요. 꼴찌만 피할지, 기부왕을 노릴지의 눈치 싸움.',tags:['전원 참가','딜레마','배신'],multi:true,field:true,
  art:`<svg viewBox="0 0 120 80"><rect x="40" y="30" width="40" height="36" rx="6" fill="#f2c14e"/><rect x="52" y="24" width="16" height="6" rx="2" fill="#081020"/><circle cx="24" cy="30" r="9" fill="#e0a92e"/><circle cx="96" cy="30" r="9" fill="#e0a92e"/><path d="M33 32l10 4M87 32l-10 4" stroke="#fff" stroke-width="3"/></svg>`,
  rules:['매 라운드 모두 10코인을 받아 일부를 공동 기금에 몰래 기부해요.','기금이 기준 이상이면 2배로 불어나 모두에게 똑같이 나눠요. 미달이면 사라져요.','가장 적게 낸 사람은 챙긴 코인을 몰수당하고, 그 코인은 가장 많이 낸 사람이 가져가요.','연합 기부 약속(배신 가능)과 가넷 내역 엿보기가 있어요. 최종 코인 1위가 승리.'],
  opts:[{k:'rounds',l:'라운드',v:[[4,'4라운드'],[5,'5라운드'],[6,'6라운드']],d:5}],mount});
}
