/* 충신과 역적 (전원 참가, 아케이드 규칙) */
{
const GA=window.GA,esc=GA.esc;
const css=`
.tr2 .role{display:inline-block;font-family:"Black Han Sans",sans-serif;font-size:22px;padding:4px 14px;border-radius:999px;border:1px solid var(--line)}
.tr2 .role.loyal{color:#8fc2ff;border-color:#5b9bff;background:rgba(91,155,255,.14)}.tr2 .role.traitor{color:#ff8a9c;border-color:var(--gar2);background:rgba(212,33,63,.18)}
.tr2 .ms{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;margin-top:12px}
.tr2 .ms div{text-align:center;border-radius:14px;border:1px solid var(--line);padding:8px 2px;background:var(--panel);font-size:12px;color:var(--dim)}
.tr2 .ms div b{display:block;font-family:"Black Han Sans",sans-serif;font-size:20px;color:var(--ink)}
.tr2 .ms div.ok{border-color:#5b9bff;background:rgba(91,155,255,.16)}.tr2 .ms div.ng{border-color:var(--gar2);background:rgba(212,33,63,.2)}.tr2 .ms div.now{border-color:var(--gold)}
.tr2 .np .sus{display:block;height:4px;border-radius:2px;background:linear-gradient(90deg,#ff5c77 var(--s),rgba(150,175,220,.15) var(--s));margin-top:3px}
.tr2 .np.team{border-color:var(--gold);background:rgba(242,193,78,.12)}
.tr2 .row2{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}.tr2 .row2 .act{min-height:54px}
`;
const CANNED={y:['저요? 말도 안 돼요. 저는 끝까지 충신이에요.','의심하는 건 자유지만, 실패한 팀을 다시 보세요.','제가 역적이면 벌써 티가 났겠죠.'],n:['저는 충신이에요. 믿어 주세요.','실패한 팀에 누가 있었는지 보세요.','저를 팀에 넣어 주면 증명할게요.']};
function mount(root,ctx){
  const K=GA.mmKit(ctx),{field,ids,chOf,nm,av,allies,betray,later,$}=K;
  if(!document.getElementById('css-tr2')){const st=document.createElement('style');st.id='css-tr2';st.textContent=css;document.head.appendChild(st)}
  const n=ids.length,T=n>=7?3:n>=5?2:1;
  const SIZES=n>=8?[3,4,4,5,5]:n>=7?[2,3,3,4,4]:n>=6?[2,3,4,3,4]:n>=5?[2,3,2,3,3]:[2,2,2,2,2];
  root.innerHTML=`<div class="mm tr2"><section class="table">
    <div class="top"><div><span class="note" style="margin:0">충신과 역적 · <span id="mL"></span></span><div style="margin-top:6px"><span class="role" id="role"></span></div><small class="note" id="roleN" style="margin:4px 0 0;display:block"></small></div><div class="note" style="margin:0;text-align:right">성공 <b id="sc" style="color:#8fc2ff;font-size:22px"></b> · 실패 <b id="fc" style="color:#ff8a9c;font-size:22px"></b><br>먼저 3번이면 끝</div></div>
    <div class="ms" id="ms"></div>
    <p class="result" id="tStage" style="margin-top:12px"></p>
    <div class="npcs" id="grid"></div>
    <div class="row2" id="play" hidden><button class="act" id="pOk">임무 성공 카드</button><button class="act" id="pNg">임무 실패 카드</button></div>
    <button class="act go" id="go" style="width:100%;margin-top:12px"></button></section>
    <div class="panel"><h3>조사</h3><p class="note" style="margin:0">아래에서 조사할 사람을 고른 뒤 심문하거나, 가넷 1개로 정체를 몰래 확인해요.</p>
      <div class="chips" id="tgt"></div>
      <div class="tools"><button class="gbtn" id="ask">선택한 사람 심문하기</button><button class="gbtn" id="spy">가넷 1개로 정체 확인</button></div>
      <div class="chips" id="known"></div><div class="say" id="say" hidden></div></div>
    <div id="ally"></div>
    <details class="rules"><summary>게임 규칙</summary><ul>
      <li>${n}명 중 ${T}명이 몰래 역적이에요. 역적끼리는 서로를 알아요. 내 정체는 맨 위에 보여요.</li>
      <li>임무 5번. 매번 왕(차례대로 바뀜)이 임무 팀 ${SIZES.join('·')}명을 골라요.</li>
      <li>팀원은 몰래 성공 또는 실패 카드를 내요. 충신은 성공만 낼 수 있어요. 실패 카드가 1장이라도 나오면 임무 실패. 실패 카드 수는 공개돼요.</li>
      <li>임무 3번 성공하면 충신 승리, 3번 실패하면 역적 승리. 이긴 편은 모두 6점.</li>
      <li>끝나면 모두 역적 ${T}명을 지목해요. 충신은 맞힌 역적 1명당 2점, 역적은 많이 지목받지 않고 살아남으면 3점.</li>
      <li>연합은 처음에 자기 정체를 말해 줘요(역적이면 거짓말할 수 있어요). 아케이드 규칙으로 재구성했어요.</li></ul></details>
    <section style="margin-top:14px"><h3 style="margin:0 0 8px;font-size:18px">기록</h3><ul class="log" id="log"></ul></section></div>`;
  let S,AP=null;
  const isT=id=>S.tr.has(id),susp=id=>S.su[id];
  function init(){
    const sh=GA.shuffle(ids.slice());
    S={tr:new Set(sh.slice(0,T)),su:{},m:0,ok:0,ng:0,res:[],lead:Math.floor(Math.random()*n),team:[],phase:'team',sel:null,asked:false,known:{},say:'',vote:new Set(),log:[],pts:{}};
    for(const id of ids){S.su[id]=.2+Math.random()*.1;S.pts[id]=0}
    if(isT('me'))for(const id of S.tr)if(id!=='me')S.known[id]='역적 동료';
    for(const a of allies){if(!isT(a))S.known[a]=S.known[a]||'"저는 충신이에요" (연합)';else if(chOf(a).per==='의리'&&Math.random()<.6)S.known[a]='"사실 저 역적이에요" (연합 고백)';else if(!S.known[a])S.known[a]='"저는 충신이에요" (연합)'}
    startMission();
  }
  const leader=()=>ids[S.lead%n];
  function aiTeam(L){
    const k=SIZES[S.m],noise=chOf(L).lv==='p'?.08:chOf(L).lv==='a'?.2:.5;
    const others=ids.filter(id=>id!==L).map(id=>({id,s:susp(id)+Math.random()*noise}));
    let team=[L];
    if(S.teamMe&&allies.has(L)&&k>=2&&!(isT(L)&&!isT('me')&&Math.random()<.5)&&!betray(L))team.push('me');
    if(isT(L)){const mates=others.filter(o=>isT(o.id));if(k>=3&&mates.length&&Math.random()<.5)team.push(GA.pick(mates).id);others.forEach(o=>{if(isT(o.id))o.s+=.3})}
    others.sort((a,b)=>a.s-b.s);for(const o of others){if(team.length>=k)break;if(!team.includes(o.id))team.push(o.id)}
    if(team.includes('me')&&S.teamMe&&allies.has(L))AP&&AP.ping(L,'약속대로 임무 팀에 넣었어요.');
    return team;
  }
  function startMission(){
    S.asked=false;S.team=[];S.cards=null;S.intel=false;
    if(leader()==='me'){S.phase='team';S.team=['me']}
    else{S.team=aiTeam(leader());S.phase='shown';S.log.unshift(`<b>임무 ${S.m+1}</b> 왕 ${nm(leader())}가 ${S.team.map(nm).join(', ')}를 골랐어요.`)}
    render();
  }
  function launch(){
    if(S.phase==='team'){if(S.team.length!==SIZES[S.m])return;S.log.unshift(`<b>임무 ${S.m+1}</b> 내가 왕. ${S.team.map(nm).join(', ')}를 골랐어요.`)}
    if(S.team.includes('me')){S.phase='play';render();return}
    resolve(null);
  }
  function resolve(myCard){
    let f=0;
    for(const id of S.team){
      if(id==='me'){if(myCard==='ng')f++;continue}
      if(!isT(id))continue;
      const base=chOf(id).lv==='b'?.9:.75,early=S.m===0?.55:1,dup=S.team.filter(isT).length>1?.7:1;
      if(Math.random()<base*early*dup||S.ng===2)f++;
    }
    const ok=f===0;S.res.push(ok?'ok':'ng');ok?S.ok++:S.ng++;
    for(const id of S.team)S.su[id]=Math.max(0,S.su[id]+(ok?-.15:f/S.team.length*1.1));
    if(!ok&&leader()!=='me')S.su[leader()]+=.1*f;
    S.log.unshift(`<b>임무 ${S.m+1}</b> ${ok?'성공!':`실패 · 실패 카드 ${f}장`}`);
    S.phase='after';S.lastF=f;render();
    later(()=>{S.m++;S.lead++;if(S.ok>=3||S.ng>=3){S.phase='vote';S.vote=new Set();render()}else startMission()},2400);
  }
  function finalVote(){
    if(S.vote.size!==T)return;
    const votes={};for(const id of ids)votes[id]=0;
    const myV=[...S.vote];myV.forEach(v=>votes[v]++);
    const nv={};
    for(const c of field){
      const noise=c.lv==='p'?.08:c.lv==='a'?.2:.45;
      const pool=ids.filter(id=>id!==c.id&&!(isT(c.id)&&isT(id))).map(id=>({id,s:susp(id)+Math.random()*noise})).sort((a,b)=>b.s-a.s).slice(0,T).map(x=>x.id);
      if(S.follow&&allies.has(c.id)&&!(isT(c.id)&&myV.some(isT))&&!betray(c.id))pool.splice(0,pool.length,...myV);
      nv[c.id]=pool;pool.forEach(v=>votes[v]++);
    }
    const caught=ids.slice().sort((a,b)=>votes[b]-votes[a]||Math.random()-.5).slice(0,T);
    const loyalWin=S.ok>=3;
    for(const id of ids){
      if(isT(id)!==loyalWin)S.pts[id]+=6;
      if(isT(id)){if(!caught.includes(id))S.pts[id]+=3}
      else{const v=id==='me'?myV:nv[id];S.pts[id]+=2*v.filter(isT).length}
    }
    S.caught=caught;S.votes=votes;S.phase='end';
    S.log.unshift(`<b>결과</b> ${loyalWin?'충신':'역적'} 승리 · 역적은 ${[...S.tr].map(nm).join(', ')} · 가장 많이 지목된 ${caught.map(nm).join(', ')}`);
    render();
    K.finish(K.rankBy(id=>S.pts[id]),`${S.pts.me}점 (${isT('me')?'역적':'충신'})`,id=>`${S.pts[id]}점${isT(id)?' · 역적':''}`);
  }
  async function interrogate(){
    const id=S.sel;if(!id||S.asking||S.phase==='end'||S.phase==='vote')return;
    S.asking=true;const c=chOf(id);S.say=`${c.name}에게 묻는 중…`;render();
    const hist=S.res.map((r,i)=>`임무${i+1} ${r==='ok'?'성공':'실패'}`).join(', ')||'아직 임무 없음';
    try{
      const j=await GA.ask(`너는 마피아식 추리 게임 "충신과 역적"의 캐릭터 "${c.name}"(성격: ${c.per})이다. 너의 비밀 정체는 ${isT(id)?'역적(들키면 안 되니 그럴듯하게 거짓말할 것)':'충신'}이다. 진행: ${hist}. 의심도가 ${susp(id)>.5?'높다':'낮다'}. 플레이어가 "당신 역적이죠?"라고 심문한다. 캐릭터 말투로 한국어 1~2문장, 40자 이내로 답하라. JSON만: {"say":"..."}`);
      const t=String(j.say||j.reply||'').slice(0,80)||GA.pick(susp(id)>.5?CANNED.y:CANNED.n);S.say=`${c.name}: "${t}"`;
    }catch(e){S.say=`${c.name}: "${GA.pick(susp(id)>.5?CANNED.y:CANNED.n)}"`}
    S.asking=false;S.log.unshift(`<b>심문</b> ${esc(S.say)}`);render();
  }
  function spy(){const id=S.sel;if(!id||S.known[id]&&!S.known[id].startsWith('"')||S.phase==='end'||!ctx.spend(1))return;S.known[id]=isT(id)?'확인: 역적':'확인: 충신';S.log.unshift(`<b>조사</b> 가넷 1개로 ${nm(id)}의 정체를 확인했어요.`);render()}
  function render(){
    const me=isT('me');
    $('mL').textContent=S.phase==='vote'||S.phase==='end'?'최종 지목':`임무 ${S.m+1} / 5 · 왕 ${nm(leader())}`;
    $('role').textContent=me?'역적':'충신';$('role').className='role '+(me?'traitor':'loyal');
    $('roleN').textContent=me?`임무를 3번 실패시키세요. 동료: ${[...S.tr].filter(x=>x!=='me').map(id=>chOf(id).name).join(', ')}`:'임무를 3번 성공시키고 역적을 찾아내세요.';
    $('sc').textContent=S.ok;$('fc').textContent=S.ng;
    $('ms').innerHTML=SIZES.map((k,i)=>`<div class="${S.res[i]||(i===S.m&&S.phase!=='end'&&S.phase!=='vote'?'now':'')}"><b>${S.res[i]==='ok'?'성공':S.res[i]==='ng'?'실패':k+'명'}</b>임무 ${i+1}</div>`).join('');
    const msg={team:`내가 왕이에요. 임무 팀 ${SIZES[S.m]}명을 골라 주세요 (지금 ${S.team.length}명).`,shown:S.team.includes('me')?'나도 임무 팀에 뽑혔어요.':'이번엔 임무 팀이 아니에요. 결과를 지켜봐요.',play:me?'몰래 카드를 내세요. 너무 일찍 실패를 내면 의심받아요.':'충신은 성공 카드만 낼 수 있어요.',after:S.lastF?`임무 실패! 실패 카드 ${S.lastF}장.`:'임무 성공!',vote:`역적이라고 생각하는 ${T}명을 지목하세요 (지금 ${S.vote.size}명).`,end:`${S.ok>=3?'충신':'역적'} 승리 · 내 점수 ${S.pts.me}점`}[S.phase];
    $('tStage').textContent=msg;
    const pickMode=S.phase==='team'||S.phase==='vote',chosen=S.phase==='vote'?S.vote:new Set(S.team);
    const list=S.phase==='team'?ids:ids.filter(id=>id!=='me');
    $('grid').innerHTML=list.map(id=>{const k=S.known[id];const reveal=S.phase==='end'&&isT(id);return `<button class="np${allies.has(id)?' isally':''}${chosen.has(id)?' team':''}${S.sel===id&&!pickMode?' on':''}" data-id="${id}"><span class="av">${av(id)}</span><span><b>${nm(id)}${allies.has(id)?'<span class="allyb">연합</span>':''}${reveal?' · 역적':''}${S.phase==='end'?` · ${S.pts[id]}점`:''}</b><small>${k?esc(k):id==='me'?'나':chOf(id).per}</small><i class="sus" style="--s:${Math.min(100,Math.round(susp(id)*70))}%"></i></span></button>`}).join('');
    $('play').hidden=S.phase!=='play';$('pNg').disabled=!me;
    $('go').hidden=S.phase==='play';
    $('go').disabled=S.phase==='after'||S.phase==='end'||(S.phase==='team'&&S.team.length!==SIZES[S.m])||(S.phase==='vote'&&S.vote.size!==T);
    $('go').textContent={team:'이 팀으로 출발',shown:'임무 진행',after:'다음 임무 준비 중…',vote:'지목 확정',end:'게임 끝'}[S.phase]||'';
    const canAsk=S.phase!=='end'&&S.phase!=='vote';
    $('tgt').innerHTML=ids.filter(id=>id!=='me').map(id=>`<button class="chip" data-t="${id}" style="${S.sel===id?'border-color:var(--gar2);background:rgba(212,33,63,.2)':''}" ${canAsk?'':'disabled'}>${nm(id)}${S.known[id]&&S.known[id].startsWith('확인')?' ✓':''}</button>`).join('');
    $('ask').disabled=!canAsk||S.asking||!S.sel;$('ask').textContent=S.sel?`${chOf(S.sel).name} 심문하기`:'사람을 골라 심문하기';
    $('spy').disabled=!canAsk||!S.sel||ctx.gar<1||(S.known[S.sel]&&S.known[S.sel].startsWith('확인'));
    $('known').innerHTML=Object.entries(S.known).map(([id,t])=>`<span class="chip">${nm(id)}<small>${esc(t)}</small></span>`).join('');
    $('say').hidden=!S.say;$('say').textContent=S.say;
    $('log').innerHTML=S.log.map(l=>`<li>${l}</li>`).join('')||'<li>왕국에 역적이 숨어 있어요.</li>';
  }
  $('grid').onclick=e=>{
    const b=e.target.closest('.np');if(!b)return;const id=b.dataset.id;
    if(S.phase==='team'){const i=S.team.indexOf(id);if(i>=0)S.team.splice(i,1);else if(S.team.length<SIZES[S.m])S.team.push(id)}
    else if(S.phase==='vote'){if(S.vote.has(id))S.vote.delete(id);else if(S.vote.size<T)S.vote.add(id)}
    else if(id!=='me')S.sel=S.sel===id?null:id;
    render();
  };
  $('go').onclick=()=>{if(S.phase==='team'||S.phase==='shown')launch();else if(S.phase==='vote')finalVote()};
  $('pOk').onclick=()=>{if(S.phase==='play')resolve('ok')};
  $('pNg').onclick=()=>{if(S.phase==='play'&&isT('me'))resolve('ng')};
  $('tgt').onclick=e=>{const b=e.target.closest('button[data-t]');if(!b||b.disabled)return;S.sel=S.sel===b.dataset.t?null:b.dataset.t;render()};
  $('ask').onclick=interrogate;$('spy').onclick=spy;
  AP=K.panel({game:'충신과 역적',
    help:['연합은 처음에 자기 정체를 말해 줘요(역적이면 거짓말할 수 있어요).','"나를 팀에 넣어 줘": 연합이 왕이 되면 나를 임무 팀에 넣어요.','"의심 가는 사람?": 연합이 가장 의심하는 사람을 알려 줘요(임무마다 1번).','"같이 지목하자": 마지막 지목에서 연합이 내 지목을 그대로 따라요. 지목할 사람을 다 고른 뒤에 보내세요.'],
    signals:[{k:'team',label:'나를 팀에 넣어 줘',when:()=>!S.teamMe&&S.phase!=='vote'&&S.phase!=='end'},{k:'intel',label:'의심 가는 사람?',when:()=>!S.intel&&S.phase!=='vote'&&S.phase!=='end'},{k:'vote',label:'같이 지목하자',when:()=>S.phase==='vote'&&S.vote.size===T&&!S.follow}],
    onSignal(k){
      if(k==='team'){S.teamMe=true;return {}}
      if(k==='intel'){S.intel=true;const say={};for(const a of allies){const pool=ids.filter(id=>id!==a&&id!=='me'&&!(isT(a)&&isT(id))).sort((x,y)=>susp(y)-susp(x));const t=pool[0];say[a]=t?`저는 ${chOf(t).name}가 제일 수상해요.`:'아직 모르겠어요.'}return {say}}
      if(k==='vote'){S.follow=true;return {msg:'연합이 내 지목을 따르기로 했어요. 이제 "지목 확정"을 누르세요.'}}
    },
    brief:a=>`임무 ${S.m+1}/5, 성공 ${S.ok} 실패 ${S.ng}. 너의 정체는 ${isT(a)?'역적(플레이어에게 숨길 수 있음)':'충신'}. 플레이어 정체는 너도 모름.`,onChange:render});
  init();
  return K.stop;
}
GA.register({id:'traitor',title:'충신과 역적',sub:'숨은 역적을 찾아내는 정체 추리 게임',desc:'12명 중 3명이 역적. 임무 팀을 꾸리고 실패 카드의 주인을 추리해요. 심문은 AI가 캐릭터로 답해요.',tags:['전원 참가','정체 추리','심문'],multi:true,field:true,
  art:`<svg viewBox="0 0 120 80"><path d="M44 18l8 10 8-14 8 14 8-10v20H44z" fill="#f2c14e"/><circle cx="40" cy="56" r="10" fill="#5b9bff"/><circle cx="60" cy="56" r="10" fill="#5b9bff"/><circle cx="80" cy="56" r="10" fill="#d4213f"/><path d="M76 50l8 12M84 50l-8 12" stroke="#fff" stroke-width="3"/></svg>`,
  rules:['몇 명이 몰래 역적이에요. 역적끼리는 서로 알아요.','왕이 임무 팀을 고르고, 팀원은 성공/실패 카드를 몰래 내요. 실패가 1장이라도 있으면 실패.','3번 성공하면 충신, 3번 실패하면 역적 승리. 끝나면 역적을 지목해 추가 점수.','심문(AI)과 가넷 정체 확인을 쓸 수 있어요. 점수 1위가 승리.'],
  opts:[],mount});
}
