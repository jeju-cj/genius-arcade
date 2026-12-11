/* 연합 무전: 게임 중 연합과 소통하는 공통 패널 */
{
const GA=window.GA,esc=GA.esc;
const css=`
.al{margin-top:14px;border:1px solid rgba(159,240,224,.45);border-radius:18px;padding:14px;background:linear-gradient(180deg,rgba(159,240,224,.08),rgba(159,240,224,.02))}
.al h3{margin:0;font-size:18px;display:flex;align-items:center;gap:8px}.al h3 small{font-size:12px;color:var(--dim);font-weight:500}
.al .mem{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}
.al .mb{display:grid;grid-template-columns:30px minmax(0,1fr);gap:6px;align-items:center;border:1px solid var(--line);border-radius:12px;background:var(--panel);padding:5px 8px;text-align:left;min-width:120px}
.al .mb .av{width:30px;height:30px}.al .mb b{font-size:13px;display:block}.al .mb small{font-size:11px;color:var(--dim)}
.al .mb.on{border-color:#9ff0e0;background:rgba(159,240,224,.14)}
.al .tr{display:block;height:4px;border-radius:2px;margin-top:2px;background:linear-gradient(90deg,#9ff0e0 var(--t),rgba(150,175,220,.15) var(--t))}
.al .help{margin:8px 0 0;padding-left:18px;font-size:13px;color:var(--dim)}
.al .sig{display:flex;gap:6px;flex-wrap:wrap;margin-top:10px}
.al .sig button{border:1px solid rgba(159,240,224,.5);border-radius:999px;background:rgba(159,240,224,.08);min-height:40px;padding:0 12px;font-weight:700;font-size:13px}
.al .sig button:disabled{opacity:.35}
.al .feed{list-style:none;margin:10px 0 0;padding:0;display:grid;gap:6px;max-height:220px;overflow:auto}
.al .feed li{display:grid;grid-template-columns:24px minmax(0,1fr);gap:6px;align-items:start;font-size:13px}
.al .feed li .av{width:24px;height:24px}.al .feed li.me{opacity:.85}.al .feed li.sys span{color:var(--dim)}
.al .feed li p{margin:0;padding:6px 10px;border-radius:12px;background:var(--panel);border:1px solid var(--line)}
.al .chat{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px;margin-top:10px}
.al .chat input{min-height:42px;border-radius:12px;border:1px solid var(--line);background:var(--panel);color:var(--ink);padding:0 10px;font:inherit;font-size:14px}
.al .chat button{min-height:42px;border-radius:12px;border:1px solid #9ff0e0;background:rgba(159,240,224,.16);font-weight:700;padding:0 12px}
.al .rec{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}
.al .rec button{display:inline-flex;align-items:center;gap:6px;border:1px dashed var(--line);border-radius:999px;background:transparent;min-height:36px;padding:0 10px 0 4px;font-size:13px;font-weight:700}
.al .rec button .av{width:26px;height:26px}.al .rec button:disabled{opacity:.35}
`;
const BASE={'의리':.85,'겁쟁이':.7,'계산':.6,'기회':.55,'변덕':.5};
const T0={'의리':.6,'겁쟁이':.5,'계산':.5,'기회':.45,'변덕':.5};
const OK=['알겠어요, 맡겨 주세요.','오케이, 그렇게 할게요.','좋아요, 우리 편이니까.','콜!'];
/* o: {el, ctx, field, allies:Set, game, help:[], signals:[{k,label,when?}], onSignal(k)->{msg?,say?:{id:text},fail?}, brief()->string, onChange()} */
GA.allyPanel=o=>{
  if(!document.getElementById('css-al')){const st=document.createElement('style');st.id='css-al';st.textContent=css;document.head.appendChild(st)}
  const ctx=o.ctx,field=o.field,allies=o.allies,chOf=id=>field.find(c=>c.id===id);
  const trust=id=>GA.getTrust(id,T0[chOf(id).per]);
  const S={sel:null,feed:[],chats:0,busy:false,tried:new Set()};
  const MAXA=field.length>=8?3:2,CHAT=4,canRec=!ctx.gp;
  const meAv=()=>ctx.me?GA.avatar({g:ctx.me.g,c1:ctx.me.c1,c2:ctx.me.c2}):'';
  const can=sg=>{try{return !sg.when||!!sg.when()}catch(e){return false}};
  const push=(id,text,cls)=>{S.feed.unshift({id,text,cls});S.feed=S.feed.slice(0,30)};
  function ping(id,text){if(!allies.has(id)&&id!=='sys')return;push(id,text);draw()}
  function recruit(id){
    if(allies.size>=MAXA||S.tried.has(id))return;S.tried.add(id);const c=chOf(id);
    const p=Math.min(.92,BASE[c.per]*(.45+trust(id))+(ctx.me&&ctx.me.style==='schemer'?.12:0));
    if(Math.random()<p){allies.add(id);push(id,GA.pick(['좋아요, 이번 판은 같이 가요.','손잡죠. 배신은 없기예요.','연합 콜! 신호 주면 움직일게요.']));GA.setTrust(id,trust(id)+.03);o.onChange&&o.onChange()}
    else push('sys',`${esc(c.name)}가 연합 제안을 거절했어요: "${GA.pick(['이번엔 혼자 할래요.','글쎄요, 아직 믿음이 안 가요.','다른 사람이랑 손잡았어요.'])}"`);
    draw();
  }
  function signal(k){
    if(!allies.size)return;
    const sg=o.signals.find(s=>s.k===k);if(!sg||!can(sg))return;
    push('me',`[신호] ${sg.label}`,'me');
    const r=o.onSignal(k)||{};
    if(r.fail)push('sys',esc(r.fail));
    else{for(const id of allies)push(id,esc((r.say&&r.say[id])||GA.pick(OK)));if(r.msg)push('sys',esc(r.msg))}
    draw();o.onChange&&o.onChange();
  }
  async function chat(){
    const inp=o.el.querySelector('#alMsg');const msg=(inp&&inp.value||'').trim().slice(0,160);
    const id=S.sel||[...allies][0];if(!msg||!id||S.busy||S.chats>=CHAT)return;
    const c=chOf(id);S.busy=true;push('me',esc(msg),'me');push('sys',`${esc(c.name)}가 답하는 중…`);draw();
    const acts=o.signals.filter(can).map(s=>`"${s.k}": ${s.label}`).join(', ')||'없음';
    const prompt=`게임 '${o.game}'에서 플레이어와 연합인 캐릭터 "${c.name}"를 연기해. 성격: ${c.per}. ${c.bio||''}\n`+
      `플레이어에 대한 신뢰 ${trust(id).toFixed(2)}(0~1). 현재 상황: ${o.brief?o.brief(id):''}\n`+
      `연합이 할 수 있는 행동: ${acts}. 플레이어의 말을 듣고 들어줄 행동이 있으면 do에 그 키를 넣고, 아니면 "none".\n`+
      `플레이어의 말: """${msg}"""\n성격에 맞는 한국어 대사 1~2문장(50자 이내). JSON만: {"reply":"대사","do":"none","trust":0} (trust는 -0.2~0.2 변화량)`;
    S.feed.shift();
    try{
      const r=await GA.ask(prompt);S.chats++;
      GA.setTrust(id,trust(id)+Math.max(-.2,Math.min(.2,+r.trust||0)));
      push(id,esc(String(r.reply||'').slice(0,120)));
      const k=String(r.do||'none');
      if(k!=='none'&&o.signals.some(s=>s.k===k&&can(s))){const res=o.onSignal(k)||{};push('sys',esc(res.fail||res.msg||`${c.name}가 움직였어요.`));o.onChange&&o.onChange()}
      if(inp)inp.value='';
    }catch(e){push('sys',GA.askErr(e))}
    S.busy=false;draw();
  }
  function draw(){
    const el=o.el;if(!el||!el.isConnected)return;
    const keep=el.querySelector('#alMsg'),val=keep?keep.value:'';
    const mem=[...allies].map(id=>{const c=chOf(id);return `<button class="mb${S.sel===id?' on':''}" data-id="${id}"><span class="av">${GA.avatar(c)}</span><span><b>${esc(c.name)}</b><small>${c.per} · 신뢰</small><i class="tr" style="--t:${Math.round(trust(id)*100)}%"></i></span></button>`}).join('');
    const rec=canRec&&allies.size<MAXA?`<p class="note" style="margin:10px 0 0">연합 제안 (최대 ${MAXA}명, 한 사람에게 한 번)</p><div class="rec">${field.filter(c=>!allies.has(c.id)).map(c=>`<button data-r="${c.id}" ${S.tried.has(c.id)?'disabled':''}><span class="av">${GA.avatar(c)}</span>${esc(c.name)}</button>`).join('')}</div>`:'';
    el.innerHTML=`<div class="al"><h3>연합 무전 <small>${allies.size?`연합 ${allies.size}명`:'연합 없음'}</small></h3>
      ${allies.size?`<div class="mem">${mem}</div>`:`<p class="note" style="margin:6px 0 0">${canRec?'아직 연합이 없어요. 아래에서 캐릭터에게 연합을 제안해 보세요.':'그랑프리 쉬는 시간에 맺은 연합이 이 게임에 함께 들어와요. 지금은 연합이 없어요.'}</p>`}
      <ul class="help">${o.help.map(h=>`<li>${h}</li>`).join('')}</ul>
      ${allies.size&&o.signals.length?`<div class="sig">${o.signals.map(s=>`<button data-k="${s.k}" ${can(s)?'':'disabled'}>${esc(s.label)}</button>`).join('')}</div>`:''}
      ${allies.size?`<div class="chat"><input id="alMsg" maxlength="160" placeholder="${S.sel?esc(chOf(S.sel).name)+'에게':'연합에게'} 말하기 (AI · ${CHAT-S.chats}번 남음)"><button id="alSend" ${S.busy||S.chats>=CHAT?'disabled':''}>보내기</button></div>`:''}
      ${rec}
      <ul class="feed">${S.feed.map(f=>`<li class="${f.cls||''}${f.id==='sys'?' sys':''}"><span class="av">${f.id==='me'?meAv():f.id==='sys'?'':GA.avatar(chOf(f.id))}</span><p>${f.id==='sys'?`<span>${f.text}</span>`:f.text}</p></li>`).join('')}</ul></div>`;
    const ni=el.querySelector('#alMsg');if(ni&&val)ni.value=val;
  }
  o.el.onclick=e=>{
    const b=e.target.closest('button');if(!b)return;
    if(b.dataset.id){S.sel=S.sel===b.dataset.id?null:b.dataset.id;draw()}
    else if(b.dataset.r)recruit(b.dataset.r);
    else if(b.dataset.k)signal(b.dataset.k);
    else if(b.id==='alSend')chat();
  };
  o.el.onkeydown=e=>{if(e.key==='Enter'&&e.target.id==='alMsg')chat()};
  if(allies.size)push([...allies][0],GA.pick(['연합 무전 연결됐어요. 신호 주세요.','이번 판도 같이 가요.','필요하면 언제든 불러요.']));
  draw();
  const iv=setInterval(()=>{if(!o.el.isConnected){clearInterval(iv);return}o.el.querySelectorAll('.sig button').forEach(b=>{const sg=o.signals.find(x=>x.k===b.dataset.k);if(sg)b.disabled=!can(sg)})},400);
  return {ping,draw,allies};
};
}
