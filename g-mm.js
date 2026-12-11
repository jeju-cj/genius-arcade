/* 메인매치 공통 도구 */
{
const GA=window.GA,esc=GA.esc;
const css=`
.mm .top{display:flex;justify-content:space-between;align-items:flex-end;gap:10px;flex-wrap:wrap}
.mm .big{font-family:"Black Han Sans",sans-serif;font-size:clamp(30px,7vw,42px);line-height:1;color:var(--gold2)}
.mm .panel{margin-top:14px;border:1px solid var(--line);border-radius:18px;padding:14px;background:linear-gradient(180deg,rgba(150,175,220,.08),rgba(150,175,220,.02))}
.mm .panel h3{margin:0 0 4px;font-size:18px}
.mm .npcs{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:6px;margin-top:8px}
.mm .np{display:grid;grid-template-columns:32px minmax(0,1fr);gap:8px;align-items:center;text-align:left;border:1px solid var(--line);border-radius:12px;background:var(--panel);padding:6px 8px}
.mm .np .av{width:32px;height:32px}.mm .np b{font-size:13px;display:block}.mm .np small{font-size:11px;color:var(--dim)}
.mm .np.on{border-color:var(--gar2);background:rgba(212,33,63,.14)}.mm .np:disabled{opacity:.4}
.mm .lead{width:100%;border-collapse:collapse;font-size:14px}.mm .lead td{padding:6px 4px;border-bottom:1px solid var(--line)}.mm .lead td.r{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}
.mm .lead tr.me td{background:rgba(242,193,78,.08)}.mm .lead tr.win td{color:var(--gold2);font-weight:700}.mm .lead tr.bad td{color:#ff8a9c}
.mm .lead .av{width:24px;height:24px;display:inline-block;vertical-align:middle;margin-right:6px}
.mm .tag{font-size:11px;font-weight:700;border:1px solid var(--gold);color:var(--gold2);border-radius:999px;padding:0 6px;margin-left:4px}
.mm .tools{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}
.mm .tools .gbtn[aria-pressed=true]{border-color:var(--gold);background:rgba(242,193,78,.18)}
.mm .step{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;margin-top:10px}
.mm .step button{min-height:46px;border-radius:12px;border:1px solid var(--line);background:var(--panel);font-weight:700;font-size:16px}
.mm .stepv{grid-column:1/-1;text-align:center;font-family:"Black Han Sans",sans-serif;font-size:40px;line-height:1.1}
.mm .stepv small{display:block;font-family:"Noto Sans KR";font-size:13px;color:var(--dim)}
.mm .opts{display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:8px;margin-top:10px}
.mm .opt{border:1px solid var(--line);border-radius:16px;background:var(--panel);padding:10px 8px;text-align:center;min-height:64px}
.mm .opt b{display:block;font-size:16px}.mm .opt small{display:block;font-size:12px;color:var(--dim);margin-top:2px}
.mm .opt[aria-pressed=true]{border-color:var(--gold);background:rgba(242,193,78,.16);box-shadow:0 0 18px rgba(242,193,78,.25)}
.mm .opt:disabled{opacity:.45}
.mm .chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
.mm .chip{font-size:13px;font-weight:700;border-radius:999px;padding:3px 10px;border:1px solid var(--line);background:var(--panel)}
.mm .chip small{font-weight:500;color:var(--dim);margin-left:4px}.mm .chip.lie{opacity:.6;text-decoration:line-through}
.mm .say{margin-top:10px;padding:10px 12px;border-radius:14px;border:1px solid var(--line);background:rgba(150,175,220,.06);font-size:14px}
`;
const T0={'의리':.6,'겁쟁이':.5,'계산':.5,'기회':.45,'변덕':.5};
/* 봉인 입찰: 가장 높은 '단독' 입찰자가 낙찰. 최고액이 겹치면 그다음 단독 최고액으로. 단독 입찰이 없으면 유찰 */
GA.sealed=bids=>{
  const cnt={};for(const v of Object.values(bids))if(v>0)cnt[v]=(cnt[v]||0)+1;
  const vals=Object.keys(cnt).map(Number).sort((a,b)=>b-a),max=vals[0]||0;
  const win=vals.find(v=>cnt[v]===1);
  const winner=win?Object.keys(bids).find(k=>bids[k]===win):null;
  return {winner,price:win||0,max,clash:vals.filter(v=>v>(win||0)&&cnt[v]>1)};
};
GA.MMB={'의리':.04,'겁쟁이':.12,'계산':.1,'기회':.3,'변덕':.25};
GA.mmKit=(ctx)=>{
  if(!document.getElementById('css-mm')){const st=document.createElement('style');st.id='css-mm';st.textContent=css;document.head.appendChild(st)}
  const field=(ctx.field||ctx.npcs).slice(),ids=['me',...field.map(c=>c.id)],chOf=id=>field.find(c=>c.id===id);
  const meN=ctx.me?esc(ctx.me.name):'나',nm=id=>id==='me'?meN:esc(chOf(id).name);
  const av=id=>id==='me'?(ctx.me?GA.avatar({g:ctx.me.g,c1:ctx.me.c1,c2:ctx.me.c2}):''):GA.avatar(chOf(id));
  const allies=new Set((ctx.allies||[]).filter(id=>chOf(id)));
  const pairs={};
  if(ctx.npcAllies){for(const [a,b] of Object.entries(ctx.npcAllies))if(chOf(a)&&chOf(b))pairs[a]=b}
  else{const sh=GA.shuffle(field.map(c=>c.id));for(let i=0;i+1<sh.length;i+=2)if(Math.random()<.4){pairs[sh[i]]=sh[i+1];pairs[sh[i+1]]=sh[i]}}
  const trust=id=>GA.getTrust(id,T0[chOf(id).per]);
  const betray=(id,mul=1)=>Math.random()<GA.MMB[chOf(id).per]*mul;
  const lv=id=>id==='me'?'me':chOf(id).lv;
  let live=true;const ts=[];
  const later=(fn,ms)=>{const t=setTimeout(()=>{if(live)fn()},ms);ts.push(t);return t};
  const stop=()=>{live=false;ts.forEach(clearTimeout)};
  const tag=id=>allies.has(id)?'<span class="allyb">연합</span>':'';
  const who=id=>`<span class="av">${av(id)}</span>${nm(id)}${tag(id)}`;
  const table=rows=>`<tbody>${rows.map(r=>`<tr class="${r.id==='me'?'me':''} ${r.cls||''}">${r.n!==undefined?`<td class="r" style="width:2em">${r.n}</td>`:''}<td>${who(r.id)}</td>${r.cells.map(c=>`<td class="r">${c}</td>`).join('')}</tr>`).join('')}</tbody>`;
  const npcGrid=(sel,dis,sub)=>field.map(c=>`<button class="np${sel===c.id?' on':''}${allies.has(c.id)?' isally':''}" data-id="${c.id}" ${dis?'disabled':''}><span class="av">${GA.avatar(c)}</span><span><b>${esc(c.name)}${allies.has(c.id)?'<span class="allyb">연합</span>':''}</b><small>${sub?sub(c):c.per}</small></span></button>`).join('');
  const rankBy=(score,tie)=>ids.slice().sort((a,b)=>score(b)-score(a)||(tie?tie(b)-tie(a):0)||Math.random()-.5);
  const finish=(rank,msg,fmt)=>{
    const scores={};if(fmt)for(const id of ids)scores[id]=fmt(id);
    const pos=rank.indexOf('me')+1;
    const res=ids.length===2?(pos===1?'win':'lose'):pos===1?'win':pos<=3?'draw':'lose';
    later(()=>ctx.end(res,`${msg} · ${ids.length}명 중 ${pos}위`,{ranking:rank,scores}),1400);
  };
  const schemer=!!(ctx.me&&ctx.me.style==='schemer');
  const panel=o=>GA.allyPanel({el:GA.$('ally'),ctx,field,allies,...o});
  return {panel,field,ids,chOf,nm,av,allies,pairs,trust,betray,lv,later,stop,who,tag,table,npcGrid,rankBy,finish,schemer,esc,$:GA.$};
};
}
