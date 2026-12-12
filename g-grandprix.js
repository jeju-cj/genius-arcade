/* 그랑프리 */
{
const GA=window.GA,$=GA.$,esc=GA.esc;
const css=`
.gp h2{font-size:clamp(26px,5vw,36px);margin:0;line-height:1.1}
.gp .sub{color:var(--dim);margin:6px 0 16px}
.gp .rhead{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;flex-wrap:wrap}
.gp .rhead .big{font-family:"Black Han Sans",sans-serif;font-size:clamp(36px,8vw,52px);line-height:1;color:var(--gold2);text-shadow:0 0 20px rgba(242,193,78,.4)}
.gp .phase{display:flex;gap:6px;flex-wrap:wrap;margin:10px 0 14px}
.gp .phase span{font-size:12px;font-weight:700;border:1px solid var(--line);border-radius:999px;padding:2px 10px;color:var(--dim)}
.gp .phase span.on{border-color:var(--gar2);color:#fff;background:rgba(212,33,63,.25)}
.gp .stand{width:100%;border-collapse:collapse;font-size:14px}
.gp .stand td{padding:7px 4px;border-bottom:1px solid var(--line);vertical-align:middle}
.gp .stand td.r{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}
.gp .stand .nm{display:flex;align-items:center;gap:8px}.gp .stand .av{width:32px;height:32px;flex:none}
.gp .stand tr.me td{background:rgba(242,193,78,.08)}
.gp .stand tr.out td{opacity:.35;text-decoration:line-through}
.gp .stand tr.danger td:first-child{box-shadow:inset 3px 0 0 var(--gar2)}
.gp .tag{font-size:11px;font-weight:700;border-radius:999px;padding:0 7px;border:1px solid var(--line);color:var(--dim);white-space:nowrap}
.gp .tag.ally{border-color:var(--gold);color:var(--gold2)}.gp .tag.debt{border-color:var(--gar2);color:var(--gar2)}
.gp .gem{display:inline-flex;align-items:center;gap:3px;font-weight:700}
.gp .panel{margin-top:16px;border:1px solid var(--line);border-radius:20px;padding:clamp(14px,3vw,20px);background:linear-gradient(180deg,rgba(150,175,220,.08),rgba(150,175,220,.02))}
.gp .panel h3{margin:0 0 6px;font-size:20px}
.gp .npcs{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;margin-top:10px}
.gp .np{display:grid;grid-template-columns:40px minmax(0,1fr);gap:8px;align-items:center;text-align:left;border:1px solid var(--line);border-radius:14px;background:var(--panel);padding:8px}
.gp .np .av{width:40px;height:40px}.gp .np b{font-size:14px;display:block}.gp .np small{font-size:12px;color:var(--dim)}
.gp .np.on{border-color:var(--gar2);background:rgba(212,33,63,.14)}
.gp .np .tr{height:5px;border-radius:3px;background:var(--line);margin-top:4px;overflow:hidden}.gp .np .tr i{display:block;height:100%;background:linear-gradient(90deg,var(--gar2),var(--gold))}
.gp .acts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:10px}
.gp textarea{width:100%;min-height:64px;border-radius:12px;border:1px solid var(--line);background:#0b0f17;color:var(--ink);font:16px "Noto Sans KR";padding:10px;margin-top:8px}
.gp .reply{margin:10px 0 0;padding:10px 12px;border-radius:12px;background:var(--panel);border:1px solid var(--line)}.gp .reply:empty{display:none}
.gp .shop{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:10px}
.gp .shop button{text-align:left;border-radius:14px;border:1px solid rgba(255,77,106,.5);background:rgba(212,33,63,.1);padding:12px;display:grid;gap:2px}
.gp .shop button b{font-size:15px}.gp .shop button small{font-size:12px;color:var(--dim)}
.gp .shop button:disabled{opacity:.35}
.gp .chooser{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}
.gp .chooser button{border-radius:10px;border:1px solid var(--line);background:var(--panel);min-height:40px;padding:0 10px;font-weight:700;display:inline-flex;align-items:center;gap:6px}
.gp .chooser button .av{width:24px;height:24px}
.gp .chooser button[aria-checked=true]{border-color:var(--gar2);background:rgba(212,33,63,.22)}
.gp .roul{height:120px;border-radius:18px;border:2px solid var(--gold);display:grid;place-items:center;background:radial-gradient(circle,#1d1508,#06080c);margin:14px 0;overflow:hidden}
.gp .roul b{font-family:"Black Han Sans",sans-serif;font-weight:400;font-size:clamp(30px,7vw,42px);color:var(--gold2);text-shadow:0 0 16px rgba(242,193,78,.6)}
.gp .roul.hit{border-color:var(--gar2);box-shadow:0 0 34px rgba(255,77,106,.6)}
.gp .pairs{display:grid;gap:8px;margin-top:10px}
.gp .pr{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);gap:8px;align-items:center;border:1px solid var(--line);border-radius:14px;padding:8px 10px;background:var(--panel);font-size:14px}
.gp .pr.mine{border-color:var(--gold);background:rgba(242,193,78,.08)}
.gp .pr .s{display:flex;align-items:center;gap:6px}.gp .pr .s:last-child{justify-content:flex-end;text-align:right}
.gp .pr .av{width:30px;height:30px;flex:none}
.gp .pr .v{font-family:"Black Han Sans",sans-serif;color:var(--dim)}
.gp .pr .w{color:var(--gold2);font-weight:700}.gp .pr .l{opacity:.5}
.gp .pr small{display:block;font-size:11px;color:var(--gar2)}
.gp .news{list-style:none;margin:10px 0 0;padding:0;display:grid;gap:6px}
.gp .news li{border-left:3px solid var(--gar2);padding:6px 10px;background:rgba(212,33,63,.06);border-radius:0 10px 10px 0;font-size:14px}
.gp .news li.good{border-color:var(--gold)}
.gp .elim{text-align:center;padding:18px;border-radius:18px;border:1px solid var(--gar2);background:rgba(212,33,63,.1);margin-top:14px}
.gp .elim .av{width:84px;height:84px;margin:0 auto 6px;display:block}
.gp .elim b{font-family:"Black Han Sans",sans-serif;font-weight:400;font-size:28px;display:block}
.gp .series{display:flex;justify-content:center;gap:10px;margin:10px 0}
.gp .series i{width:34px;height:34px;border-radius:50%;border:1px solid var(--line);display:grid;place-items:center;font-style:normal;font-weight:700;font-size:13px}
.gp .series i.W{background:rgba(242,193,78,.3);border-color:var(--gold)}.gp .series i.L{background:rgba(212,33,63,.3);border-color:var(--gar2)}
.gp .podium{display:grid;grid-template-columns:1fr 1.2fr 1fr;gap:8px;align-items:end;margin:16px 0}
.gp .podium div{text-align:center;border-radius:16px 16px 0 0;padding:10px 6px;background:var(--panel);border:1px solid var(--line)}
.gp .podium .av{width:56px;height:56px;display:block;margin:0 auto 4px}
.gp .podium .p1{min-height:170px;border-color:var(--gold);background:linear-gradient(180deg,rgba(242,193,78,.25),rgba(242,193,78,.04))}
.gp .podium .p2{min-height:130px}.gp .podium .p3{min-height:110px}
.gp .tok{font-size:11px;font-weight:700;border-radius:999px;padding:0 7px;border:1px solid #9ff0e0;color:#9ff0e0;white-space:nowrap}
.gp .cand{font-size:11px;font-weight:700;border-radius:999px;padding:0 7px;border:1px solid var(--gar2);color:#fff;background:rgba(212,33,63,.35);white-space:nowrap}
.gp .dm{text-align:center;padding:16px;border-radius:18px;border:1px solid var(--gar2);background:linear-gradient(180deg,rgba(212,33,63,.16),rgba(212,33,63,.04));margin-top:12px}
.gp .dm .vs{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:10px;margin:8px 0}
.gp .dm .vs .av{width:72px;height:72px;margin:0 auto 4px;display:block}
.gp .dm .vs b{font-family:"Black Han Sans",sans-serif;font-weight:400;font-size:20px;display:block}
.gp .dm .vs .x{font-family:"Black Han Sans",sans-serif;font-size:28px;color:var(--gar2)}
.gp .podium b{display:block;font-family:"Black Han Sans",sans-serif;font-weight:400;font-size:24px}
.gp .bar{display:flex;gap:10px;flex-wrap:wrap;margin-top:16px}.gp .bar .act{flex:1}
`;
const DMG=['poker','holdem','bw','jang','gyeol','quattro','openpass'];
const MAIN=['stock','openpass','gyeol','auction','horse','minus','formula','fish','traitor','invest','howmuch'];
const MAINT={stock:'폭풍의 주식시장',openpass:'오픈, 패스 (전원)',gyeol:'결! 합! (전원)',auction:'블라인드 경매',horse:'사기 경마',minus:'마이너스 경매',formula:'수식 경매',fish:'생선가게',traitor:'충신과 역적',invest:'투자와 기부',howmuch:'하우머치'};
const MAINREW=(i,n)=>i===0?5:i===1?3:i===2?2:i<n/2?1:0;
const SETS={poker:{chips:20,rounds:5,mode:'item',deck:'10x2'},holdem:{chips:15,rounds:5,mode:'item'},bw:{},jang:{},gyeol:{rounds:3},quattro:{},openpass:{},stock:{turns:5},auction:{lots:8}};
const MSETS={stock:{turns:5},openpass:{},gyeol:{rounds:2},auction:{},horse:{},minus:{},formula:{},fish:{rounds:5},traitor:{},invest:{rounds:5},howmuch:{lots:8}};
const STR={b:1,a:1.6,p:2.4,me:1.6};
const BASE={'의리':.85,'겁쟁이':.7,'계산':.6,'기회':.55,'변덕':.5};
const BETRAY={'의리':.04,'겁쟁이':.15,'계산':.1,'기회':.3,'변덕':.25};
const TRUST0={'의리':.6,'겁쟁이':.5,'계산':.5,'기회':.45,'변덕':.5};
const TICKET=2;
let G=null,ui={sel:null,reply:'',busy:false,pick:null};
const ch=id=>id==='me'?null:GA.CHARS.find(c=>c.id===id);
const me=()=>GA.me();
const nm=id=>id==='me'?me().name:ch(id).name;
const av=id=>id==='me'?GA.avatar({g:me().g,c1:me().c1,c2:me().c2}):GA.avatar(ch(id));
const P=id=>G.ps.find(p=>p.id===id);
const alive=()=>G.ps.filter(p=>p.alive);
const trust=id=>GA.getTrust(id,TRUST0[ch(id).per]);
const setT=(id,v)=>GA.setTrust(id,Math.max(0,Math.min(1,v)));
const str=id=>id==='me'?STR.me:STR[ch(id).lv];
const news=(t,good)=>{G.news.unshift({t,good:!!good});G.log.unshift(`<b>R${G.round}</b> ${t}`)};
function save(){me().gp=JSON.parse(JSON.stringify(G));GA.persist()}
function css1(){if(!document.getElementById('css-gp')){const st=document.createElement('style');st.id='css-gp';st.textContent=css;document.head.appendChild(st)}}
const root=()=>$('gpview');
function sorted(){return alive().slice().sort((a,b)=>b.gar-a.gar||b.w-a.w)}
function rankOf(id){return sorted().findIndex(p=>p.id===id)+1}
GA.gp={open(){css1();GA.show('gpview');G=me().gp&&me().gp.v===2&&me().gp.phase!=='done'?me().gp:null;G?draw():intro()}};
/* 시작 */
function intro(){
  const best=me().gpBest;
  root().innerHTML=`<div class="gp"><h2>그랑프리</h2><p class="sub">12명이 출전하는 서바이벌이에요. 매 라운드 전원이 메인매치를 하고, 꼴찌는 탈락 후보가 되어 데스매치를 치러요. 데스매치에서 지면 탈락이에요.</p>
  <ul class="note" style="padding-left:20px;margin:0 0 12px">
    <li><b>메인매치</b>는 전원 참가 게임 11개 중 하나예요. 1위는 가넷 +5와 <b>생명의 징표 2개</b>를 받아요. 하나는 내가 쓰고, 하나는 남에게 넘기거나 다음 라운드용으로 보관해요.</li>
    <li>꼴찌는 <b>탈락 후보</b>가 되어, 징표가 없는 사람 중 한 명을 지목해 <b>데스매치</b>(1:1 게임 7개 중 하나)를 해요.</li>
    <li>쉬는 시간에는 연합, 가넷 주기·빌리기, AI 대화로 협상하고, 가넷 ${TICKET}개로 메인매치·데스매치 선택권을 살 수 있어요.</li>
    <li><b>가넷 벌기</b>: 데스매치 승자는 탈락자의 가넷을 모두 가져가요. 관전 베팅, 징표 팔기, 가넷 은행 이자, 연속 생존 보너스로도 벌 수 있어요.</li>
    <li>4명이 남으면 4강과 결승을 3판 2선승으로 치러요.</li></ul>
  <div class="npcs">${['me',...GA.CHARS.map(c=>c.id)].map(id=>`<div class="np"><span class="av">${av(id)}</span><span><b>${esc(nm(id))}</b><small>${id==='me'?'나':GA.LV[ch(id).lv].lvl+' · '+ch(id).per}</small></span></div>`).join('')}</div>
  ${best?`<p class="note">내 최고 성적: ${esc(best)}</p>`:''}
  <div class="bar"><button class="act" id="gpBack">아케이드로</button><button class="act" id="gpRule">규칙 자세히</button><button class="act go" id="gpGo">그랑프리 시작</button></div></div>`;
  $('gpBack').onclick=()=>GA.hub();$('gpRule').onclick=()=>GA.guide('gp');$('gpGo').onclick=begin;
}
function begin(){
  const ids=['me',...GA.CHARS.map(c=>c.id)];
  G={v:2,round:1,phase:'rest',ps:ids.map(id=>({id,gar:3,w:0,l:0,mw:0,alive:true,out:0,ally:false,debt:0,debtTo:null,due:0,nAlly:null,tok:false})),
     main:null,mainRank:null,dm:null,buy:{main:null,dm:null},talked:{},news:[],log:[],out:[],series:null,final:null,result:null};
  const npc=GA.shuffle(GA.CHARS.map(c=>c.id));for(let i=0;i+1<npc.length;i+=2)if(Math.random()<.6){P(npc[i]).nAlly=npc[i+1];P(npc[i+1]).nAlly=npc[i]}
  news('그랑프리가 시작됐어요. 12명 모두 가넷 3개.',true);save();draw();
}
/* 공용 화면 */
const STEPS=[['rest','쉬는 시간'],['main','메인매치'],['mainres','결과·지목'],['dm','데스매치'],['dmres','탈락']];
function phases(){return `<div class="phase">${STEPS.map(([k,t])=>`<span class="${G.phase===k?'on':''}">${t}</span>`).join('')}</div>`}
function standings(){
  const s=G.ps.slice().sort((a,b)=>(b.alive-a.alive)||b.gar-a.gar||b.w-a.w);
  return `<table class="stand"><tbody>${s.map((p,i)=>`<tr class="${p.id==='me'?'me':''}${p.alive?'':' out'}${G.dm&&G.dm.cand===p.id&&p.alive?' danger':''}"><td class="r" style="width:2em">${p.alive?i+1:'-'}</td><td><span class="nm"><span class="av">${av(p.id)}</span><span>${esc(nm(p.id))} ${p.id!=='me'?`<span class="lvl ${ch(p.id).lv}">${GA.LV[ch(p.id).lv].lvl}</span>`:''} ${p.tok&&p.alive?'<span class="tok">징표</span>':''}${p.keep&&p.alive?`<span class="tok">징표 보관${+p.keep>1?' ×'+(+p.keep):''}</span>`:''}${G.dm&&G.dm.cand===p.id&&p.alive?'<span class="cand">후보</span>':''}${p.ally?'<span class="tag ally">연합</span>':''}${p.id==='me'&&p.debt?`<span class="tag debt">빚 ${p.debt}</span>`:''}${p.bank?`<span class="tag">은행 ${p.bank.amt}</span>`:''}${!p.alive?`<span class="tag">R${p.out} 탈락</span>`:''}</span></span></td><td class="r">메인 ${p.mw}승</td><td class="r"><span class="gem"><svg class="ic"><use href="#gem"/></svg>${p.gar}</span></td></tr>`).join('')}</tbody></table>`;
}
function head(){
  const n=alive().length;
  return `<div class="rhead"><div><span class="note" style="margin:0">그랑프리</span><div class="big">${G.series?(G.final?'결승':'4강'):`ROUND ${G.round}`}</div></div><div class="note" style="margin:0;text-align:right">남은 인원 <b style="color:var(--ink)">${n}명</b><br>내 가넷 <b style="color:var(--gar2)">${P('me').gar}</b> · ${P('me').alive?rankOf('me')+'위':'탈락'}</div></div>`;
}
const newsList=k=>G.news.length?`<ul class="news">${G.news.slice(0,k).map(n=>`<li class="${n.good?'good':''}">${n.t}</li>`).join('')}</ul>`:'';
function draw(){
  if(!G)return intro();
  if(G.phase==='done')return finale();
  if(G.series)return seriesView();
  let body='';
  if(G.phase==='rest')body=restView();
  else if(G.phase==='main')body=mainView();
  else if(G.phase==='mainres')body=mainResView();
  else if(G.phase==='dm')body=dmView();
  else if(G.phase==='dmres')body=dmResView();
  root().innerHTML=`<div class="gp">${head()}${phases()}${body}
    <div class="panel"><h3>순위</h3>${standings()}</div>
    <div class="panel"><h3>그랑프리 기록</h3><ul class="log">${G.log.slice(0,40).map(l=>`<li>${l}</li>`).join('')}</ul></div>
    <div class="bar"><button class="act" id="gpGuide">그랑프리 규칙</button><button class="act" id="gpOut">저장하고 아케이드로</button></div></div>`;
  $('gpOut').onclick=()=>{save();GA.hub()};$('gpGuide').onclick=()=>{save();GA.guide('gp')};
  bind();
}
/* 쉬는 시간 */
function restView(){
  const npcs=alive().filter(p=>p.id!=='me'),s=ui.sel&&P(ui.sel),m=P('me');
  return `<div class="panel"><h3>쉬는 시간</h3><p class="note" style="margin:0">캐릭터를 골라 협상하세요. 연합은 데스매치에서 서로 지목하지 않고, 메인매치에서 정보 공유·양보로 서로를 돕는 약속이에요.</p>
    ${newsList(5)}
    <div class="npcs">${npcs.map(p=>{const c=ch(p.id),t=trust(p.id);return `<button class="np${ui.sel===p.id?' on':''}" data-id="${p.id}"><span class="av">${GA.avatar(c)}</span><span><b>${esc(c.name)} ${p.ally?'<span class="tag ally">연합</span>':''}${m.debtTo===p.id?`<span class="tag debt">빚 ${m.debt}</span>`:''}</b><small>${c.per} · 가넷 ${p.gar}${G.talked[p.id]?' · 대화함':''}</small><span class="tr"><i style="width:${Math.round(t*100)}%"></i></span></span></button>`}).join('')}</div>
    ${s?`<div class="panel" style="margin-top:12px"><h3>${esc(ch(s.id).name)}와 협상</h3><p class="note" style="margin:0">신뢰 ${Math.round(trust(s.id)*100)} · ${ch(s.id).bio}</p>
      <div class="acts">
        <button class="act" data-a="ally" ${s.ally?'disabled':''}>연합 제안</button>
        <button class="act" data-a="break" ${s.ally?'':'disabled'}>연합 깨기</button>
        <button class="act" data-a="give" ${m.gar<1?'disabled':''}>가넷 1개 주기</button>
        <button class="act" data-a="loan" ${m.debt?'disabled':''}>가넷 1개 빌리기</button>
        ${m.debtTo===s.id?`<button class="act go" data-a="repay" ${m.gar<m.debt?'disabled':''} style="grid-column:1/-1">빌린 가넷 ${m.debt}개 갚기</button>`:''}
      </div>
      <details style="margin-top:10px"><summary style="cursor:pointer;font-weight:700;min-height:40px;display:flex;align-items:center">대화로 협상하기 (AI)</summary>
        <textarea id="gpMsg" maxlength="200" placeholder="예: 이번 메인매치 정보 같이 나누자. 데스매치 가게 되면 너는 절대 지목 안 할게."></textarea>
        <button class="act" id="gpTalk" style="width:100%;margin-top:8px" ${ui.busy?'disabled':''}>말 걸기</button></details>
      <p class="reply" id="gpReply" aria-live="polite"></p></div>`:''}
    <h3 style="margin:18px 0 0;font-size:18px">가넷 은행</h3>
    <p class="note" style="margin:4px 0 0">맡기면 다음 쉬는 시간에 이자를 붙여 돌려받아요(3개당 +1, 최소 +1). 맡긴 가넷은 이번 라운드 경기에서 쓸 수 없고, 데스매치에서 지면 이긴 사람이 가져가요.</p>
    ${m.bank?`<p class="note" style="margin:6px 0 0;color:var(--gold2)">맡긴 가넷 ${m.bank.amt}개 · 다음 쉬는 시간에 ${m.bank.amt+m.bank.int}개로 돌려받아요.</p>`:m.gar<1?'<p class="note" style="margin:6px 0 0">맡길 가넷이 없어요.</p>':`<div id="bank" style="margin-top:8px">
      <input type="range" id="bankR" min="1" max="${m.gar}" step="1" value="${Math.min(m.gar,Math.max(1,ui.bankN||Math.ceil(m.gar/2)))}" aria-label="맡길 가넷 수" style="width:100%;accent-color:var(--gold)">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:6px"><span id="bankV" style="font-weight:700;font-size:14px;flex:1;min-width:0"></span><button class="act go" id="bankGo" style="min-height:44px;padding:0 16px;white-space:nowrap;flex-shrink:0;width:auto">맡기기</button></div></div>`}
    <h3 style="margin:18px 0 0;font-size:18px">권한 구매 (가넷 ${TICKET}개)</h3>
    <div class="shop">
      <button id="bMain" ${G.buy.main||m.gar<TICKET?'disabled':''}><b>메인매치 선택권</b><small>${G.buy.main?`선택: ${MAINT[G.buy.main]}`:'이번 라운드 메인매치를 직접 골라요'}</small></button>
      <button id="bDm" ${G.buy.dm||m.gar<TICKET?'disabled':''}><b>데스매치 선택권</b><small>${G.buy.dm?`선택: ${GA.games[G.buy.dm].title}`:'이번 라운드 데스매치에 나가게 되면 게임을 직접 골라요'}</small></button>
    </div>
    ${ui.pick==='main'?`<div class="chooser" id="cM">${MAIN.map(k=>`<button data-k="${k}">${MAINT[k]}</button>`).join('')}</div>`:''}
    ${ui.pick==='dm'?`<div class="chooser" id="cD">${DMG.map(k=>`<button data-k="${k}">${GA.games[k].title}</button>`).join('')}</div>`:''}
    <button class="act go" id="restEnd" style="width:100%;margin-top:16px">쉬는 시간 끝내기</button></div>`;
}
const bankInt=n=>Math.max(1,Math.floor(n/3));
function deposit(n){const m=P('me');if(m.bank||m.gar<n)return;m.gar-=n;m.bank={amt:n,int:bankInt(n)};news(`가넷 ${n}개를 은행에 맡겼어요.`);save();rerest()}
function act(a){
  const id=ui.sel,p=P(id),c=ch(id),m=P('me');let say='';
  if(a==='ally'){
    const pr=BASE[c.per]*(.35+trust(id))+(rankOf(id)>alive().length/2?.15:0)+(me().style==='schemer'?.12:0)-(p.nAlly&&P(p.nAlly).alive?.15:0);
    if(Math.random()<pr){p.ally=true;setT(id,trust(id)+.05);say=GA.pick(['좋아요, 같이 가요.','연합 성립. 배신하면 알죠?','든든하네요!']);news(`${c.name}와 연합을 맺었어요.`,true)}
    else{setT(id,trust(id)-.02);say=GA.pick(['아직은 혼자 갈래요.','글쎄요… 생각해 볼게요.','다른 약속이 있어서요.'])}
  }
  if(a==='break'){p.ally=false;betray(id,'연합을 먼저 깼어요');say='…그렇게 나오시겠다?'}
  if(a==='give'){if(!m.gar)return;m.gar--;p.gar++;setT(id,trust(id)+.1);say=GA.pick(['고마워요, 기억할게요.','이 빚은 꼭 갚을게요.']);news(`${c.name}에게 가넷 1개를 줬어요.`,true)}
  if(a==='loan'){
    const pr=trust(id)*(c.per==='기회'?.6:c.per==='의리'?1.1:.85)+(p.ally?.2:0);
    if(p.gar>2&&Math.random()<pr){p.gar--;m.gar++;m.debt=1;m.debtTo=id;m.due=G.round+1;say='빌려 드릴게요. 다음 쉬는 시간까지 갚으세요.';news(`${c.name}에게 가넷 1개를 빌렸어요. 다음 쉬는 시간까지 갚아야 해요.`)}
    else say=GA.pick(['저도 빠듯해요.','빌려줄 만큼 믿지는 않아요.'])
  }
  if(a==='repay'){if(m.gar<m.debt)return;m.gar-=m.debt;p.gar+=m.debt;m.debt=0;m.debtTo=null;setT(id,trust(id)+.08);say='약속 지켜 줘서 고마워요.';news(`${c.name}에게 빚을 갚았어요.`,true)}
  ui.reply=`${c.name}: "${say}"`;save();rerest();
}
function betray(id,why){
  setT(id,trust(id)-.4);for(const p of alive())if(p.id!=='me'&&p.id!==id)setT(p.id,trust(p.id)-.06);
  news(`배신! ${ch(id).name}에게 ${why}. 소문이 퍼져 모두의 신뢰가 조금 떨어졌어요.`);
}
async function talk(){
  const id=ui.sel,p=P(id),c=ch(id),msg=($('gpMsg').value||'').trim().slice(0,200);if(!msg||ui.busy)return;
  $('gpMsg').value='';
  ui.busy=true;ui.reply=`${c.name}가 생각하는 중…`;$('gpReply').textContent=ui.reply;$('gpTalk').disabled=true;
  const prompt=`두뇌 서바이벌 '그랑프리'의 참가자 "${c.name}"를 연기해. 성격: ${c.per}. ${c.bio}\n`+
    `라운드 ${G.round}, 남은 인원 ${alive().length}명. 매 라운드 전원이 메인매치를 하고 꼴찌는 데스매치 상대를 지목해 1:1로 붙어, 지면 탈락해.\n`+
    `너의 가넷 ${p.gar}개, 플레이어 "${me().name}"의 가넷 ${P('me').gar}개. 플레이어에 대한 신뢰 ${trust(id).toFixed(2)}(0~1). 지금 플레이어와 ${p.ally?'연합 중':'연합 아님'}.${p.nAlly&&P(p.nAlly).alive?` 너는 ${ch(p.nAlly).name}와 몰래 손잡고 있어.`:''}\n`+
    `플레이어의 말: """${msg}"""\n`+
    `성격과 상황에 맞게 한국어 대사 1~2문장으로 답하고 결정해. 연합은 데스매치에서 서로 지목하지 않고 메인매치에서 정보를 나누고 양보하는 약속이야. 가넷을 빌려주면 플레이어가 다음 쉬는 시간까지 갚아야 해. JSON만 출력: {"reply":"대사","alliance":false,"lend":0,"trust":0.0} (lend는 빌려줄 가넷 0~2, trust는 -0.3~0.3 변화량)`;
  try{
    const r=await GA.ask(prompt);
    setT(id,trust(id)+Math.max(-.3,Math.min(.3,+r.trust||0)));
    let extra='';
    if(r.alliance&&!p.ally){p.ally=true;extra+=' · 연합 성립';news(`${c.name}와 대화 끝에 연합을 맺었어요.`,true)}
    const lend=Math.max(0,Math.min(2,parseInt(r.lend)||0,p.gar-1));
    if(lend&&!P('me').debt){p.gar-=lend;P('me').gar+=lend;P('me').debt=lend;P('me').debtTo=id;P('me').due=G.round+1;extra+=` · 가넷 ${lend}개를 빌려줬어요`;news(`${c.name}에게 가넷 ${lend}개를 빌렸어요.`)}
    ui.reply=`${c.name}: "${String(r.reply||'').slice(0,160)}"${extra}`;G.talked[id]=true;
  }catch(e){ui.reply=GA.askErr(e)}
  ui.busy=false;save();rerest();
}
function rerest(){const keep=ui.reply,y=scrollY;draw();ui.reply=keep;const el=$('gpReply');if(el)el.textContent=keep;scrollTo(0,y)}
function endRest(){
  const m=P('me');
  if(m.debt&&m.due<=G.round){const id=m.debtTo;news(`${ch(id).name}에게 빌린 가넷을 갚지 않았어요.`);betray(id,'빌린 가넷을 갚지 않았어요');P(id).ally=false;m.debt=0;m.debtTo=null}
  for(const p of alive()){
    if(p.id==='me')continue;const c=ch(p.id);
    if(p.ally&&trust(p.id)<.3&&Math.random()<.5){p.ally=false;news(`${c.name}가 신뢰가 바닥나 연합을 깼어요.`)}
    if(!p.ally&&trust(p.id)>.75&&Math.random()<.25&&BASE[c.per]>.6){p.ally=true;news(`${c.name}가 먼저 연합을 제안해 손잡았어요.`,true)}
  }
  for(const p of G.ps){const k=+p.keep||0;p.tok=!!(k&&p.alive);if(p.tok)news(`${nm(p.id)}가 보관해 둔 생명의 징표를 꺼냈어요.${k>1?` (남은 보관 ${k-1}개)`:''}`,p.id==='me');p.keep=p.tok?k-1:0}
  G.talked={};ui={sel:null,reply:'',busy:false,pick:null};G.main=null;G.mainRank=null;G.dm=null;
  G.phase='main';save();draw();
}
/* 메인매치 */
function roulette(list,label,pick,done){
  const box=$('roul'),b=box.querySelector('b');let i=0;const steps=GA.motionOK()?20:0;
  const go=()=>{if(i>=steps){b.textContent=label(pick);box.classList.add('hit');setTimeout(done,900);return}b.textContent=label(list[(i*3+Math.floor(Math.random()*list.length))%list.length]);i++;setTimeout(go,40+i*i*1.2)};go();
}
function mainView(){
  if(!G.main)return `<div class="panel"><h3>이번 라운드 메인매치</h3><div class="roul" id="roul"><b>?</b></div><button class="act go" id="spinM" style="width:100%">${G.buy.main?'선택한 메인매치 공개':'메인매치 추첨'}</button></div>`;
  return `<div class="panel"><h3>메인매치 · ${MAINT[G.main]}</h3><p class="note">남은 ${alive().length}명이 모두 참가해요. ${alive().filter(p=>p.ally).length?`연합 ${alive().filter(p=>p.ally).length}명이 나를 도와요(정보 공유·양보).`:'연합이 없으면 혼자 싸워야 해요.'}</p>
    <p class="note">순위는 이번 메인매치 점수로 정해요(가넷 수와 무관). 보상: 1위 가넷 +5와 생명의 징표 2개(1개 양도 가능) · 2위 +3 · 3위 +2 · 상위 절반 +1 · <b style="color:var(--gar2)">꼴찌는 탈락 후보</b></p>
    <button class="act go" id="playM" style="width:100%;margin-top:10px">메인매치 시작</button></div>`;
}
function spinMain(){$('spinM').disabled=true;const pick=G.buy.main||GA.pick(MAIN);roulette(MAIN,k=>MAINT[k],pick,()=>{G.main=pick;news(`이번 메인매치는 ${MAINT[pick]}이에요.`,true);G.buy.main=null;save();draw()})}
function playMain(){
  G.phase='main';save();
  const field=alive().filter(p=>p.id!=='me').map(p=>ch(p.id)),allies=alive().filter(p=>p.ally).map(p=>p.id),npcAllies={};
  for(const p of alive())if(p.id!=='me'&&p.nAlly&&P(p.nAlly)&&P(p.nAlly).alive)npcAllies[p.id]=p.nAlly;
  GA.runGame({game:G.main,opp:field[0],field,allies,npcAllies,sets:{...MSETS[G.main]},gar:P('me').gar,label:'그랑프리로',
    onEnd(res,garLeft,extra){P('me').gar=Math.max(0,garLeft);GA.show('gpview');mainDone((extra&&extra.ranking)||simMain(),extra&&extra.scores)}});
}
function simMain(){return alive().map(p=>({id:p.id,s:str(p.id)*(.5+Math.random())})).sort((a,b)=>b.s-a.s).map(x=>x.id)}
function mainDone(rank,scores){
  rank=rank.filter(id=>P(id)&&P(id).alive);const n=rank.length;G.mainRank=rank;G.mainScores=scores||null;
  rank.forEach((id,i)=>{P(id).gar+=MAINREW(i,n)});
  /* 탈락 후보: 징표가 없는 사람 중 가장 낮은 순위. 징표가 있으면 꼴찌여도 살아남아요 */
  const saved=[];let ci=n-1;while(ci>0&&P(rank[ci]).tok){saved.push(rank[ci]);ci--}
  const w=P(rank[0]),had=w.tok;w.tok=true;w.mw++;
  /* 이미 보관한 징표를 쓰고 있었다면 새로 받은 2개가 모두 여분 */
  const spare=had?2:1;
  const cand=rank[ci];
  for(const id of saved)news(`${nm(id)}는 꼴찌였지만 생명의 징표로 탈락 후보를 피했어요.`,id==='me');
  for(const id of rank){const p=P(id);if(id===cand){p.streak=0;continue}p.streak=(p.streak||0)+1;if(p.streak%3===0){p.gar++;if(id==='me')news(`꼴찌를 ${p.streak}라운드 연속 피해서 생존 보너스 가넷 +1!`,true)}}
  G.dm={cand,opp:null,game:null,res:null,why:''};
  news(`메인매치 1위 ${nm(rank[0])} (생명의 징표 2개${had?', 이미 징표가 있어 2개 모두 여분':''}) · ${saved.length?'징표가 없는 사람 중 최하위':'꼴찌'} ${nm(cand)}가 탈락 후보가 됐어요.`,rank[0]==='me');
  G.gift=rank[0]==='me'?spare:null;G.offer=null;
  if(rank[0]!=='me')for(let k=0;k<spare;k++)if(!G.offer)npcGift(rank[0]);
  if(!G.gift&&!G.offer&&cand!=='me')npcPick();
  G.phase='mainres';save();draw();
}
/* 두 번째 징표: 양도하거나 다음 라운드용으로 보관 */
const giftable=()=>alive().filter(p=>!p.tok&&p.id!==G.dm.cand);
function giveTok(from,to){
  if(to===from){P(from).keep=(+P(from).keep||0)+1;news(`${nm(from)}가 여분 징표를 다음 라운드용으로 보관했어요.`,from==='me');return}
  P(to).tok=true;news(`${nm(from)}가 ${nm(to)}에게 생명의 징표를 넘겼어요.`,to==='me'||from==='me');
  if(from==='me'){setT(to,trust(to)+.15)}
}
function npcGift(w){
  const p=P(w),opts=giftable().map(x=>x.id);
  let to=null;
  if(p.nAlly&&opts.includes(p.nAlly))to=p.nAlly;
  else if(p.ally&&opts.includes('me')&&Math.random()<.4+trust(w)*.6)to='me';
  else if(!p.ally&&opts.includes('me')&&trust(w)>.7&&Math.random()<.3)to='me';
  if(!to&&opts.includes('me')&&P('me').gar>=2&&Math.random()<.5){G.offer={from:w,price:2};return}
  giveTok(w,to||w);
}
const tokPrice=id=>Math.min(3,1+(str(id)<=1?1:0)+(rankOf(id)>alive().length*.6?1:0));
function myGift(to,sell){
  if(!(G.gift>0))return;
  if(sell){const pr=tokPrice(to),p=P(to);if(p.gar<pr)return;p.gar-=pr;P('me').gar+=pr;news(`${nm(to)}에게 생명의 징표를 가넷 ${pr}개에 팔았어요.`,true);P(to).tok=true;setT(to,trust(to)+.05)}
  else giveTok('me',to);
  G.gift--;if(G.gift>0){save();draw();return}
  G.gift=null;if(G.dm.cand!=='me')npcPick();save();draw();
}
function answerOffer(buy){
  const o=G.offer;if(!o)return;G.offer=null;
  if(buy&&P('me').gar>=o.price){P('me').gar-=o.price;P(o.from).gar+=o.price;P('me').tok=true;news(`${nm(o.from)}에게서 생명의 징표를 가넷 ${o.price}개에 샀어요.`,true)}
  else{P(o.from).keep=(+P(o.from).keep||0)+1;news(`${nm(o.from)}가 여분 징표를 보관했어요.`)}
  if(G.dm.cand!=='me')npcPick();save();draw();
}
/* 데스매치 지목 */
function npcPick(){
  const c=G.dm.cand,cp=P(c),opts=alive().filter(p=>p.id!==c&&!p.tok&&p.id!==cp.nAlly).map(p=>p.id);
  let pool=opts.length?opts:alive().filter(p=>p.id!==c&&!p.tok).map(p=>p.id);
  if(!pool.length)pool=alive().filter(p=>p.id!==c).map(p=>p.id);
  const w=pool.map(id=>{let x=1/str(id);if(id==='me'){if(cp.ally){x*=Math.random()<BETRAY[ch(c).per]?3:0}else if(trust(c)<.4)x*=2.2}return x});
  let r=Math.random()*w.reduce((a,b)=>a+b,0),pick=pool[pool.length-1];for(let i=0;i<pool.length;i++){r-=w[i];if(r<=0){pick=pool[i];break}}
  if(pick==='me'&&cp.ally){cp.ally=false;news(`배신! 연합이던 ${nm(c)}가 나를 데스매치 상대로 지목했어요.`)}
  G.dm.opp=pick;G.dm.why=`${nm(c)}의 지목`;
  news(`${nm(c)}가 ${nm(pick)}를 데스매치 상대로 지목했어요.`,pick!=='me');
}
function myPick(id){
  if(G.dm.opp)return;const p=P(id);
  if(p.ally){p.ally=false;betray(id,'연합인데 데스매치 상대로 지목했어요')}
  G.dm.opp=id;G.dm.why='내 지목';news(`내가 ${nm(id)}를 데스매치 상대로 지목했어요.`);save();draw();
}
function mainResView(){
  const n=G.mainRank.length,D=G.dm;
  const rows=`<table class="stand"><tbody>${G.mainRank.map((id,i)=>`<tr class="${id==='me'?'me':''}${id===G.dm.cand?' danger':''}"><td class="r" style="width:2em">${i+1}</td><td><span class="nm"><span class="av">${av(id)}</span>${esc(nm(id))}${i===0?' <span class="tok">징표 ×2</span>':''}${id===G.dm.cand?' <span class="cand">후보</span>':(i===n-1?' <span class="tok">징표로 생존</span>':'')}</span></td><td class="r">${G.mainScores&&G.mainScores[id]?esc(G.mainScores[id]):''}</td><td class="r">가넷 +${MAINREW(i,n)}</td></tr>`).join('')}</tbody></table><p class="note" style="margin:6px 0 0">순위와 탈락 후보는 이번 메인매치 점수로만 정해져요. 가진 가넷 수와는 상관없어요. 점수가 같으면 게임마다 정한 보조 기준(남은 코인 등)으로, 그래도 같으면 추첨으로 가려요.</p>`;
  let pick='';
  if(G.gift>0){
    pick=`<div class="dm" style="border-color:#9ff0e0;background:rgba(159,240,224,.08)"><b style="font-family:'Black Han Sans';font-size:24px">여분 징표 ${G.gift}개를 정하세요</b><p class="note">1위 보상으로 생명의 징표 2개를 받았어요. 이번 라운드는 이미 징표 하나로 보호받고 있어서, 나머지는 여분이에요. 여분 징표마다 누군가에게 넘겨 지켜 주거나, 팔거나, 다음 라운드용으로 보관할 수 있어요(보관은 여러 개 쌓여서 라운드마다 하나씩 써요). 보관한 징표는 다음 라운드에 꼴찌를 해도 탈락 후보를 막아 줘요. 탈락 후보에게는 줄 수 없어요.</p>
      <div class="chooser" id="cG" style="justify-content:center"><button data-id="me">보관 (다음 라운드 내 보호)</button>${giftable().filter(p=>p.id!=='me').map(p=>`<button data-id="${p.id}"><span class="av">${av(p.id)}</span>${esc(nm(p.id))}${p.ally?' (연합)':''} 주기</button>`).join('')}</div>
      <p class="note" style="margin:10px 0 4px">또는 팔기: 위험한 캐릭터일수록 비싸게 사요.</p>
      <div class="chooser" id="cS" style="justify-content:center">${giftable().filter(p=>p.id!=='me'&&p.gar>=tokPrice(p.id)).map(p=>`<button data-id="${p.id}"><span class="av">${av(p.id)}</span>${esc(nm(p.id))}에게 가넷 ${tokPrice(p.id)}개에 팔기</button>`).join('')||'<span class="note">살 수 있는 사람이 없어요.</span>'}</div></div>`;
  }else if(G.offer){
    pick=`<div class="dm" style="border-color:#9ff0e0;background:rgba(159,240,224,.08)"><b style="font-family:'Black Han Sans';font-size:22px">${esc(nm(G.offer.from))}가 징표를 팔겠대요</b><p class="note">가넷 ${G.offer.price}개를 주면 이번 라운드 데스매치 지목에서 보호받아요.</p>
      <div class="chooser" id="cO" style="justify-content:center"><button data-b="1" ${P('me').gar<G.offer.price?'disabled':''}>가넷 ${G.offer.price}개에 사기</button><button data-b="0">거절</button></div></div>`;
  }else if(D.cand==='me'&&!D.opp){
    const opts=alive().filter(p=>p.id!=='me'&&!p.tok);
    pick=`<div class="dm"><b style="font-family:'Black Han Sans';font-size:24px">내가 탈락 후보예요</b><p class="note">생명의 징표가 없는 사람 중 데스매치 상대를 지목하세요. 연합을 지목하면 배신이에요.</p>
      <div class="chooser" id="cP" style="justify-content:center">${opts.map(p=>`<button data-id="${p.id}"><span class="av">${av(p.id)}</span>${esc(nm(p.id))} · ${GA.LV[ch(p.id).lv].lvl}${p.ally?' (연합)':''}</button>`).join('')}</div></div>`;
  }else if(D.opp){
    const mine=D.cand==='me'||D.opp==='me';
    pick=`<div class="dm"><span class="note">데스매치 · ${esc(D.why)}</span><div class="vs"><div><span class="av">${av(D.cand)}</span><b>${esc(nm(D.cand))}</b><span class="cand">후보</span></div><span class="x">VS</span><div><span class="av">${av(D.opp)}</span><b>${esc(nm(D.opp))}</b></div></div>
      <button class="act go" id="toDm" style="width:100%">${mine?'데스매치로':'데스매치 결과 보기'}</button></div>`;
  }
  return `<div class="panel"><h3>${MAINT[G.main]} 결과</h3>${rows}${newsList(3)}${pick}</div>`;
}
/* 데스매치 */
function dmView(){
  const D=G.dm,mine=D.cand==='me'||D.opp==='me';
  if(!D.game)return `<div class="panel"><h3>데스매치 게임</h3><div class="dm"><div class="vs"><div><span class="av">${av(D.cand)}</span><b>${esc(nm(D.cand))}</b></div><span class="x">VS</span><div><span class="av">${av(D.opp)}</span><b>${esc(nm(D.opp))}</b></div></div></div><div class="roul" id="roul"><b>?</b></div><button class="act go" id="spinD" style="width:100%">${mine&&G.buy.dm?'선택한 데스매치 공개':'데스매치 추첨'}</button></div>`;
  return `<div class="panel"><h3>데스매치 · ${GA.games[D.game].title}</h3><div class="dm"><div class="vs"><div><span class="av">${av(D.cand)}</span><b>${esc(nm(D.cand))}</b></div><span class="x">VS</span><div><span class="av">${av(D.opp)}</span><b>${esc(nm(D.opp))}</b></div></div><p class="note">지는 쪽이 탈락해요.${mine?' 무승부면 다른 게임으로 다시 붙어요.':''}</p></div>
    ${mine?'':betBox()}
    <button class="act go" id="playD" style="width:100%;margin-top:10px">${mine?'데스매치 시작':'결과 보기'}</button></div>`;
}
/* 관전 베팅: 내가 안 나가는 데스매치의 승자 맞히기 */
const odds=(on,other)=>str(on)<str(other)?3:2;
function betBox(){
  const D=G.dm,m=P('me');
  if(D.bet)return `<p class="note" style="text-align:center">관전 베팅: ${esc(nm(D.bet.on))}에게 가넷 ${D.bet.amt}개 (맞히면 ×${D.bet.mult})</p>`;
  const side=(on,other)=>[1,2].map(n=>`<button data-on="${on}" data-n="${n}" ${m.gar<n?'disabled':''}><span class="av">${av(on)}</span>${esc(nm(on))} · 가넷 ${n} (×${odds(on,other)})</button>`).join('');
  return `<div class="panel" style="margin-top:10px"><h3>관전 베팅</h3><p class="note" style="margin:0">이길 쪽에 가넷을 걸어요. 맞히면 2배, 레벨이 낮은 쪽이 이기면 3배로 돌려받아요. 안 걸어도 돼요.</p><div class="chooser" id="cB">${side(D.cand,D.opp)}${side(D.opp,D.cand)}</div></div>`;
}
function placeBet(on,n){const D=G.dm,m=P('me');if(D.bet||m.gar<n)return;const other=on===D.cand?D.opp:D.cand;m.gar-=n;D.bet={on,amt:n,mult:odds(on,other)};news(`관전 베팅: ${nm(on)}에게 가넷 ${n}개.`);save();draw()}
function spinDm(){
  $('spinD').disabled=true;const D=G.dm,mine=D.cand==='me'||D.opp==='me';
  const pick=mine&&G.buy.dm?G.buy.dm:GA.pick(DMG);
  roulette(DMG,k=>GA.games[k].title,pick,()=>{D.game=pick;if(mine)G.buy.dm=null;news(`데스매치 게임은 ${GA.games[pick].title}이에요.`,true);save();draw()});
}
function sim(a,b){const sa=str(a)*(.75+Math.random()*.5),sb=str(b)*(.75+Math.random()*.5);return Math.random()<sa*sa/(sa*sa+sb*sb)?a:b}
function playDm(){
  const D=G.dm,mine=D.cand==='me'||D.opp==='me';
  if(!mine){D.res=sim(D.cand,D.opp);return dmDone()}
  const opp=D.cand==='me'?D.opp:D.cand;save();
  GA.runGame({game:D.game,opp:ch(opp),sets:{...SETS[D.game]},gar:P('me').gar,label:'그랑프리로',
    onEnd(res,garLeft){
      P('me').gar=Math.max(0,garLeft);GA.show('gpview');
      if(res==='draw'){D.game=null;news('데스매치 무승부! 다른 게임으로 다시 붙어요.');G.phase='dm';save();return draw()}
      D.res=res==='win'?'me':opp;dmDone();
    }});
}
function dmDone(){
  const D=G.dm,loser=D.res===D.cand?D.opp:D.cand,o=P(loser);
  o.alive=false;o.out=G.round;G.out.unshift(loser);o.ally=false;P(D.res).w++;o.l++;
  const loot=o.gar+(o.bank?o.bank.amt:0);o.gar=0;o.bank=null;if(loot){P(D.res).gar+=loot;news(`${nm(D.res)}가 ${nm(loser)}의 가넷 ${loot}개를 모두 가져갔어요.`,D.res==='me')}
  if(D.bet){const b=D.bet;if(b.on===D.res){const won=b.amt*b.mult;P('me').gar+=won;news(`관전 베팅 적중! 가넷 ${won}개를 받았어요.`,true)}else news(`관전 베팅이 빗나가 가넷 ${b.amt}개를 잃었어요.`)}
  if(P('me').debtTo===loser){P('me').debt=0;P('me').debtTo=null;news(`${nm(loser)}가 탈락해 빌린 가넷은 갚지 않아도 돼요.`,true)}
  news(`데스매치 승자 ${nm(D.res)}. ${nm(loser)} 탈락.`,loser!=='me');
  G.phase='dmres';save();draw();
}
function dmResView(){
  const D=G.dm,loser=D.res===D.cand?D.opp:D.cand;
  return `<div class="panel"><h3>데스매치 결과 · ${GA.games[D.game].title}</h3>
    <div class="elim"><span class="av">${av(loser)}</span><b>${esc(nm(loser))} 탈락</b><p class="note">${esc(nm(D.res))}가 살아남았어요.</p></div>${newsList(3)}
    <button class="act go" id="next" style="width:100%;margin-top:14px">${loser==='me'?'결과 보기':alive().length<=4?'4강 시작':'다음 라운드'}</button></div>`;
}
function nextRound(){
  if(!P('me').alive)return simulateRest();
  G.news=[];G.round++;G.dm=null;
  const m=P('me');if(m.bank){const t=m.bank.amt+m.bank.int;m.gar+=t;news(`가넷 은행에서 ${m.bank.amt}개와 이자 ${m.bank.int}개, 모두 ${t}개를 돌려받았어요.`,true);m.bank=null}
  if(alive().length<=4)return startSeries();
  G.phase='rest';save();draw();
}
/* 4강·결승 */
function startSeries(){
  for(const p of G.ps)p.tok=false;
  const s=sorted();
  G.series={stage:'semi',matches:[{a:s[0].id,b:s[3].id},{a:s[1].id,b:s[2].id}].map(m=>({...m,wins:{[m.a]:0,[m.b]:0},games:GA.shuffle(DMG.slice()).slice(0,3),idx:0,hist:[],winner:null}))};
  news(`4강 대진: ${nm(s[0].id)} vs ${nm(s[3].id)}, ${nm(s[1].id)} vs ${nm(s[2].id)} (가넷 순위)`,true);
  G.phase='series';save();draw();
}
function seriesView(){
  const S=G.series;
  const box=m=>`<div class="panel"><h3>${S.stage==='semi'?'4강':'결승'} · ${esc(nm(m.a))} vs ${esc(nm(m.b))}</h3>
    <div class="pr${m.a==='me'||m.b==='me'?' mine':''}"><span class="s"><span class="av">${av(m.a)}</span>${esc(nm(m.a))}</span><span class="v" style="font-size:24px;color:var(--ink)">${m.wins[m.a]} : ${m.wins[m.b]}</span><span class="s">${esc(nm(m.b))}<span class="av">${av(m.b)}</span></span></div>
    <div class="series">${[0,1,2].map(i=>{const h=m.hist[i];return `<i class="${h?(h===m.a?'W':'L'):''}">${i+1}</i>`}).join('')}</div>
    <p class="note" style="text-align:center;margin:0">${m.games.map((g,i)=>`${i+1}경기 ${GA.games[g].title}`).join(' · ')}</p>
    ${m.winner?`<p class="note" style="text-align:center;color:var(--gold2)">${esc(nm(m.winner))} 진출!</p>`:(m.a==='me'||m.b==='me')?`<button class="act go" data-play="${S.matches.indexOf(m)}" style="width:100%;margin-top:10px">${m.idx+1}경기 ${GA.games[m.games[m.idx]].title} 시작</button>`:''}</div>`;
  for(const m of S.matches)if(!m.winner&&m.a!=='me'&&m.b!=='me'){while(!m.winner)rec(m,sim(m.a,m.b))}
  for(const m of S.matches)if(m.winner&&!m.told){m.told=true;news(`${S.stage==='semi'?'4강':'결승'}: ${nm(m.winner)} 승리 (${m.wins[m.a]}:${m.wins[m.b]})`,m.winner==='me');save()}
  const allDone=S.matches.every(m=>m.winner);
  root().innerHTML=`<div class="gp">${head()}${S.matches.map(box).join('')}
    ${allDone?`<button class="act go" id="sNext" style="width:100%;margin-top:14px">${S.stage==='semi'?'결승으로':'시상식'}</button>`:''}
    <div class="panel"><h3>순위</h3>${standings()}</div>
    <div class="panel"><h3>그랑프리 기록</h3><ul class="log">${G.log.slice(0,40).map(l=>`<li>${l}</li>`).join('')}</ul></div>
    <div class="bar"><button class="act" id="gpOut">저장하고 아케이드로</button></div></div>`;
  $('gpOut').onclick=()=>{save();GA.hub()};
  root().querySelectorAll('[data-play]').forEach(b=>b.onclick=()=>playSeries(+b.dataset.play));
  const sn=$('sNext');if(sn)sn.onclick=advanceSeries;
}
function rec(m,w){m.hist.push(w);m.wins[w]++;m.idx++;if(m.wins[w]>=2||m.idx>=3)m.winner=m.wins[m.a]>=m.wins[m.b]?m.a:m.b}
function playSeries(i){
  const m=G.series.matches[i],opp=m.a==='me'?m.b:m.a,g=m.games[m.idx];save();
  GA.runGame({game:g,opp:ch(opp),sets:{...SETS[g]},gar:P('me').gar,label:'그랑프리로',
    onEnd(res,garLeft){
      P('me').gar=Math.max(0,garLeft);
      if(res==='draw'){m.games.splice(m.idx,1,GA.pick(DMG));news('무승부라 다른 게임으로 다시 붙어요.')}else rec(m,res==='win'?'me':opp);
      save();GA.show('gpview');seriesView();
    }});
}
function advanceSeries(){
  const S=G.series;
  if(S.stage==='semi'){
    const losers=S.matches.map(m=>m.winner===m.a?m.b:m.a);losers.forEach(id=>{const p=P(id);p.alive=false;p.out=G.round});G.semiLosers=losers;
    const [x,y]=S.matches.map(m=>m.winner);
    G.series={stage:'final',matches:[{a:x,b:y,wins:{[x]:0,[y]:0},games:GA.shuffle(DMG.slice()).slice(0,3),idx:0,hist:[],winner:null}]};
    G.final=true;news(`결승: ${nm(x)} vs ${nm(y)}`,true);save();draw();return;
  }
  const m=S.matches[0],champ=m.winner,second=champ===m.a?m.b:m.a;
  G.result=[champ,second,...(G.semiLosers||[]).sort((a,b)=>P(b).gar-P(a).gar),...G.out];G.phase='done';P(second).alive=false;
  reward();save();finale();
}
/* 탈락 후 결과까지 */
function simulateRest(){
  let guard=0;
  while(alive().length>4&&guard++<20){
    G.round++;for(const p of G.ps){const k=+p.keep||0;p.tok=!!(k&&p.alive);p.keep=p.tok?k-1:0}
    const rank=simMain(),n=rank.length;rank.forEach((id,i)=>{P(id).gar+=MAINREW(i,n)});P(rank[0]).tok=true;P(rank[0]).mw++;
    let ci=n-1;while(ci>0&&P(rank[ci]).tok)ci--;
    G.dm={cand:rank[ci],opp:null};npcGift(rank[0]);npcPick();const w=sim(G.dm.cand,G.dm.opp),lo=w===G.dm.cand?G.dm.opp:G.dm.cand;
    P(lo).alive=false;P(lo).out=G.round;G.out.unshift(lo);P(w).gar+=P(lo).gar;P(lo).gar=0;news(`메인 1위 ${nm(rank[0])} · 데스매치 ${nm(G.dm.cand)} vs ${nm(G.dm.opp)} → ${nm(lo)} 탈락`);
  }
  const s=sorted();
  const semi=[[s[0].id,s[3].id],[s[1].id,s[2].id]].map(([a,b])=>{const m={a,b,wins:{[a]:0,[b]:0},idx:0,hist:[],winner:null};while(!m.winner)rec(m,sim(a,b));return m});
  const fm={a:semi[0].winner,b:semi[1].winner,wins:{},idx:0,hist:[],winner:null};fm.wins[fm.a]=0;fm.wins[fm.b]=0;while(!fm.winner)rec(fm,sim(fm.a,fm.b));
  const losers=semi.map(m=>m.winner===m.a?m.b:m.a),champ=fm.winner,second=champ===fm.a?fm.b:fm.a;
  G.result=[champ,second,...losers,...G.out];G.phase='done';G.series=null;news(`우승: ${nm(champ)}`,true);reward();save();finale();
}
function reward(){
  const pos=G.result.indexOf('me')+1;
  const fame=pos===1?50:pos===2?30:pos<=4?20:pos===5?12:pos<=7?9:pos<=9?6:3;
  const label=pos===1?'우승':pos===2?'준우승':pos<=4?'4강':`${pos}위`;
  const m=me();m.fame+=fame;m.gpPlays=(m.gpPlays||0)+1;
  if(pos<(m.gpBestPos||99)){m.gpBestPos=pos;m.gpBest=label}
  if(pos===1)m.gpWins=(m.gpWins||0)+1;
  m.hist.unshift({t:new Date().toLocaleDateString('ko-KR'),game:'그랑프리',opp:`12명 중 ${label}`,res:pos===1?'win':pos<=4?'draw':'lose',fame});
  G.reward={pos,fame,label};
}
function finale(){
  const r=G.result,rw=G.reward||{pos:r.indexOf('me')+1,fame:0,label:''};
  const pod=(id,cls,n)=>`<div class="${cls}"><span class="av">${av(id)}</span><b>${n}</b>${esc(nm(id))}</div>`;
  root().innerHTML=`<div class="gp"><h2>그랑프리 종료</h2><p class="sub">${rw.pos===1?'우승! 당신이 이번 그랑프리의 지니어스예요.':`최종 ${rw.label}`} · 명성 +${rw.fame}</p>
    <div class="podium">${pod(r[1],'p2','2')}${pod(r[0],'p1','1')}${pod(r[2],'p3','3')}</div>
    <div class="panel"><h3>최종 순위</h3><table class="stand"><tbody>${r.map((id,i)=>`<tr class="${id==='me'?'me':''}"><td class="r" style="width:2em">${i+1}</td><td><span class="nm"><span class="av">${av(id)}</span>${esc(nm(id))}</span></td><td class="r">메인 ${P(id).mw}승</td><td class="r"><span class="gem"><svg class="ic"><use href="#gem"/></svg>${P(id).gar}</span></td></tr>`).join('')}</tbody></table></div>
    <div class="panel"><h3>그랑프리 기록</h3><ul class="log">${G.log.slice(0,40).map(l=>`<li>${l}</li>`).join('')}</ul></div>
    <div class="bar"><button class="act" id="gpOut">아케이드로</button><button class="act go" id="gpAgain">새 그랑프리</button></div></div>`;
  $('gpOut').onclick=()=>{me().gp=null;GA.persist();GA.hub()};
  $('gpAgain').onclick=()=>{me().gp=null;GA.persist();intro()};
}
/* 이벤트 */
function bind(){
  const R=root(),on=(id,f)=>{const e=$(id);if(e)e.onclick=f};
  R.querySelectorAll('.np[data-id]').forEach(b=>b.onclick=()=>{ui.sel=ui.sel===b.dataset.id?null:b.dataset.id;ui.reply='';rerest()});
  R.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>act(b.dataset.a));
  on('gpTalk',talk);
  on('bMain',()=>{ui.pick=ui.pick==='main'?null:'main';rerest()});
  on('bDm',()=>{ui.pick=ui.pick==='dm'?null:'dm';rerest()});
  const cM=$('cM');if(cM)cM.onclick=e=>{const b=e.target.closest('button');if(!b||P('me').gar<TICKET)return;P('me').gar-=TICKET;G.buy.main=b.dataset.k;ui.pick=null;news(`메인매치 선택권으로 ${MAINT[b.dataset.k]}을 골랐어요.`);save();rerest()};
  const cD=$('cD');if(cD)cD.onclick=e=>{const b=e.target.closest('button');if(!b||P('me').gar<TICKET)return;P('me').gar-=TICKET;G.buy.dm=b.dataset.k;ui.pick=null;news(`데스매치 선택권으로 ${GA.games[b.dataset.k].title}을 골랐어요. 이번 라운드 데스매치에 나가면 적용돼요.`);save();rerest()};
  on('restEnd',endRest);on('spinM',spinMain);on('playM',playMain);
  const cS=$('cS');if(cS)cS.onclick=e=>{const b=e.target.closest('button');if(b)myGift(b.dataset.id,true)};
  const cO=$('cO');if(cO)cO.onclick=e=>{const b=e.target.closest('button');if(b)answerOffer(b.dataset.b==='1')};
  const cB=$('cB');if(cB)cB.onclick=e=>{const b=e.target.closest('button');if(b&&!b.disabled)placeBet(b.dataset.on,+b.dataset.n)};
  const bkR=$('bankR');if(bkR){const upd=()=>{const n=+bkR.value;ui.bankN=n;$('bankV').textContent=`${n}개 맡기기 → 다음 쉬는 시간에 ${n+bankInt(n)}개 (이자 +${bankInt(n)}) · 남는 가넷 ${P('me').gar-n}개`};bkR.oninput=upd;upd();$('bankGo').onclick=()=>deposit(+bkR.value)}
  const cG=$('cG');if(cG)cG.onclick=e=>{const b=e.target.closest('button');if(b)myGift(b.dataset.id)};
  const cP=$('cP');if(cP)cP.onclick=e=>{const b=e.target.closest('button');if(b)myPick(b.dataset.id)};
  on('toDm',()=>{G.phase='dm';save();draw()});on('spinD',spinDm);on('playD',playDm);on('next',nextRound);
  const rp=$('gpReply');if(rp)rp.textContent=ui.reply;
}
}
