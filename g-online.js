/* 친구와 대결: 방 코드로 친구와 각자 휴대폰에서 겨루기 (폰끼리 직접 연결, PeerJS)
   방장 휴대폰이 판을 모두 진행하고(카드 배분·판정), 친구에게는 친구가 봐도 되는 것만 보내요.
   게임: 인디언 포커 · 흑과 백 · 십이장기 · 결! 합! · 콰트로 */
{
const GA=window.GA,$=GA.$,esc=GA.esc;
const PFX='jejuga-ip-',ABC='ABCDEFGHJKMNPQRSTUVWXYZ23456789',CLEN=5,PROTO=2;
const HKEY='ga-online-host',GKEY='ga-online-guest',KEEP=30*60*1000;
const lsGet=k=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}};
const lsSet=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const rcode=()=>Array.from({length:CLEN},()=>ABC[Math.floor(Math.random()*ABC.length)]).join('');
const rtok=()=>Math.random().toString(36).slice(2)+Date.now().toString(36);
const cleanCode=s=>String(s||'').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,CLEN);
const HEX=/^#[0-9a-fA-F]{6}$/;
const cleanAv=a=>({g:String(a&&a.g||'?').slice(0,2),c1:HEX.test(a&&a.c1)?a.c1:'#3b6fd8',c2:HEX.test(a&&a.c2)?a.c2:'#9cc0ff'});
const cleanName=s=>String(s||'').replace(/\s+/g,' ').trim().slice(0,8)||'친구';
const myName=()=>{const m=GA.me&&GA.me();return cleanName(m&&m.name||'나')};
const myAv=()=>{const m=GA.me&&GA.me();return cleanAv(m?{g:m.g,c1:m.c1,c2:m.c2}:{g:'★'})};
const OTH=w=>w==='h'?'g':'h';
const nn=(N,x)=>N[x].name+'님';
const int=(n,lo,hi)=>{n=Math.floor(Number(n));return Number.isFinite(n)&&n>=lo&&n<=hi?n:null};
function log2(S,f){S.log.unshift({h:f('h'),g:f('g')});if(S.log.length>60)S.log.pop()}
const base=(id,set,first)=>({game:id,set,gameFirst:first,over:false,final:null,rematch:{h:false,g:false},nextAt:0,waitNext:false,log:[],started:false});
function endBy(S,a,b){S.over=true;S.final=a>b?{h:'win',g:'lose'}:a<b?{h:'lose',g:'win'}:{h:'draw',g:'draw'}}
const cssOnce=(id,t)=>{if(t&&!document.getElementById(id)){const st=document.createElement('style');st.id=id;st.textContent=t;document.head.appendChild(st)}};

const GAMES={};
/* 친구와 대결 목록에 보이는 게임 (시험을 마친 게임부터 차례로 열어요) */
const LIVE=window.GA_OL_LIVE||['poker','bw','jang','gyeol','quattro'];

/* ───────── 인디언 포커 ───────── */
{
const mkDeck=(T,M)=>{const d=[];for(let n=1;n<=T;n++)for(let k=0;k<M;k++)d.push(n);return GA.shuffle(d)};
const toCall=(S,w)=>S.bet[OTH(w)]-S.bet[w];
const maxRaise=(S,w)=>Math.max(0,Math.min(S.stack[w]-toCall(S,w),S.stack[OTH(w)]));
function startRound(S){
  if(S.over)return;
  if(S.deck.length<2){S.deck=mkDeck(S.T,S.M);log2(S,()=>['','카드를 다 써서 덱을 새로 섞었어요.'])}
  S.round++;S.card.h=S.deck.pop();S.card.g=S.deck.pop();
  S.stack.h--;S.stack.g--;S.bet={h:1,g:1};
  S.acted={h:false,g:false};S.phase='bet';S.turn=S.first;S.reveal=false;S.raises=0;S.say={h:'',g:''};S.result={h:'',g:''};
}
function fold(S,N,w){
  const o=OTH(w),pot=S.bet.h+S.bet.g+S.carry;
  S.stack[o]+=pot;let pen=0;
  if(S.card[w]===S.T){pen=Math.min(10,S.stack[w]);S.stack[w]-=pen;S.stack[o]+=pen}
  S.say[w]='다이';
  S.result[w]=`다이했어요. 내 카드는 ${S.card[w]}였어요. 판돈 ${pot}개는 ${nn(N,o)}에게 갔어요.`+(pen?` ${S.T}을 들고 다이해서 벌칙 ${pen}개도 냈어요.`:'');
  S.result[o]=`${nn(N,w)}이 다이했어요! ${nn(N,w)} ${S.card[w]}, 나 ${S.card[o]}. 판돈 ${pot}개를 가져왔어요.`+(pen?` ${S.T}을 들고 다이해서 벌칙 ${pen}개도 받았어요.`:'');
  log2(S,v=>[`${S.round}R`,`${v===w?'나':nn(N,w)} 다이 · 나 ${S.card[v]} / ${nn(N,OTH(v))} ${S.card[OTH(v)]}${pen?` · 벌칙 ${pen}`:''}`]);
  S.first=w;finish(S,N,false);
}
function showdown(S,N){
  const pot=S.bet.h+S.bet.g+S.carry,d=Math.sign(S.card.h-S.card.g);
  if(d===0){
    S.carry=pot;S.result.h=S.result.g=`비겼어요 (둘 다 ${S.card.h}). 판돈 ${pot}개가 다음 라운드로 넘어가요.`;
    log2(S,()=>[`${S.round}R`,`무승부 · 둘 다 ${S.card.h}`]);S.first=OTH(S.first);finish(S,N,true);return;
  }
  const w=d>0?'h':'g',o=OTH(w);S.stack[w]+=pot;
  S.result[w]=`이겼어요! 나 ${S.card[w]} vs ${nn(N,o)} ${S.card[o]}. 판돈 ${pot}개를 가져왔어요.`;
  S.result[o]=`졌어요. 나 ${S.card[o]} vs ${nn(N,w)} ${S.card[w]}. 판돈 ${pot}개는 ${nn(N,w)}에게 갔어요.`;
  log2(S,v=>[`${S.round}R`,`${v===w?'승리':'패배'} · 나 ${S.card[v]} / ${nn(N,OTH(v))} ${S.card[OTH(v)]} · 판돈 ${pot}`]);
  S.first=o;finish(S,N,false);
}
function finish(S,N,keep){
  if(!keep)S.carry=0;
  S.bet={h:0,g:0};S.reveal=true;S.phase='done';S.turn=null;
  if(S.stack.h<=0||S.stack.g<=0){
    const l=S.stack.h<=0?'h':'g',w=OTH(l);S.over=true;S.final={[w]:'win',[l]:'lose'};
    S.result[l]+=' 코인이 모두 떨어졌어요.';S.result[w]+=` ${nn(N,l)}의 코인을 모두 가져왔어요!`;
  }else if(S.round>=S.set.rounds){
    if(S.carry){const h=Math.floor(S.carry/2);S.stack.h+=h;S.stack.g+=S.carry-h;S.carry=0;S.result.h+=' 넘어온 판돈은 반씩 돌려받았어요.';S.result.g+=' 넘어온 판돈은 반씩 돌려받았어요.'}
    endBy(S,S.stack.h,S.stack.g);
    for(const v of ['h','g'])S.result[v]+=` ${S.set.rounds}라운드 종료!`;
  }else S.nextAt=Date.now()+4000;
}
GAMES.poker={
  title:'인디언 포커',short:'내 카드는 못 보고 친구 카드만 보며 베팅해요.',
  opts:[{k:'deck',l:'카드 구성',v:[['10x2','1~10 두 장씩'],['20','1~20 한 장씩']],d:'10x2'},{k:'chips',l:'시작 코인',v:[[15,'15'],[20,'20'],[30,'30'],[50,'50'],[100,'100']],d:30},{k:'rounds',l:'총 라운드',v:[[5,'5'],[10,'10'],[15,'15'],[20,'20']],d:10}],
  newGame(set,first){
    const d20=set.deck==='20',T=d20?20:10,M=d20?1:2,ch=[15,20,30,50,100].includes(+set.chips)?+set.chips:30,rd=[5,10,15,20].includes(+set.rounds)?+set.rounds:10;
    return Object.assign(base('poker',{deck:d20?'20':'10x2',chips:ch,rounds:rd},first),{T,M,deck:mkDeck(T,M),stack:{h:ch,g:ch},bet:{h:0,g:0},card:{h:0,g:0},carry:0,round:0,first,
      turn:null,acted:{h:false,g:false},raises:0,phase:'idle',reveal:false,say:{h:'',g:''},result:{h:'',g:''}});
  },
  start(S){startRound(S)},
  advance(S){startRound(S)},
  act(S,N,w,m){
    const t=m&&m.a;if(S.phase!=='bet'||S.turn!==w||!['fold','call','raise'].includes(t))return false;
    const o=OTH(w),c=toCall(S,w);
    if(t==='fold'){fold(S,N,w);return true}
    let tt=t;if(tt==='raise'&&(S.raises>=4||maxRaise(S,w)<1))tt='call';
    S.stack[w]-=c;S.bet[w]+=c;let line;
    if(tt==='raise'){
      const amt=Math.max(1,Math.min(Math.floor(Number(m.n))||1,maxRaise(S,w)));
      S.stack[w]-=amt;S.bet[w]+=amt;S.acted={h:false,g:false};S.raises++;
      line=c>0?`${c}개 받고 ${amt}개 더`:`${amt}개 레이즈`;
    }else line=c>0?`콜 (${c}개)`:'체크';
    S.acted[w]=true;S.say[w]=line;
    log2(S,v=>[`${S.round}R`,`${v===w?'나':nn(N,w)}: ${line}`]);
    if(S.acted[o]&&S.bet.h===S.bet.g){showdown(S,N);return true}
    S.turn=o;return true;
  },
  view(S,N,w){
    const o=OTH(w);
    return {phase:S.phase,round:S.round,total:S.set.rounds,T:S.T,deckN:S.deck.length,pot:S.bet.h+S.bet.g+S.carry,carry:S.carry,
      me:{chips:S.stack[w],bet:S.bet[w],card:S.reveal?S.card[w]:0,say:S.say[w]},op:{chips:S.stack[o],bet:S.bet[o],card:S.round>0?S.card[o]:0,say:S.say[o]},
      turn:S.turn===w?'me':S.turn?'op':'',toCall:toCall(S,w),maxRaise:S.raises>=4?0:maxRaise(S,w),result:S.result[w]};
  },
  summary:(S,N,w)=>`나 ${S.stack[w]}개 · ${nn(N,OTH(w))} ${S.stack[OTH(w)]}개`,
  css:()=>GA.ipCss||'',cls:'ip',
  build(el,send){
    el.innerHTML=`<section class="table">
    <div class="seat"><div class="cardbox"><div class="card" id="oaCard"><div class="face back"><span class="num">?</span></div><div class="face front" id="oaF"><i id="oaCi"></i><span class="num" id="oaCn"></span><i id="oaCi2"></i></div></div></div>
      <div><div class="who"><span class="av" id="oaAv"></span><strong id="oaName"></strong><span style="color:var(--dim);font-size:14px">친구</span></div>
        <div class="chips"><svg class="ic"><use href="#coin"/></svg><span class="num" id="oaChips"></span></div><div class="pile" id="oaPile"></div><div class="bet">이번 판 베팅 <b id="oaBet">0</b></div><div class="say" id="oaSay"></div></div></div>
    <div class="mid"><div class="pot"><small>판돈</small><div class="row1"><svg class="ic"><use href="#coin"/></svg><span class="num" id="oPot">0</span><div class="pile" id="oPotPile"></div></div><small id="oCarry"></small></div>
      <div class="meta"><b id="oRound">1</b> / <span id="oTotal"></span> 라운드<br>남은 라운드 <b id="oLeft"></b><br>덱에 남은 카드 <b id="oDeck"></b>장</div></div>
    <div class="seat"><div class="cardbox"><div class="card" id="opCard"><div class="face back"><span class="num">?</span></div><div class="face front" id="opF"><i id="opCi"></i><span class="num" id="opCn"></span><i id="opCi2"></i></div></div></div>
      <div><div class="who"><span class="av" id="opAv"></span><strong id="opName"></strong><span style="color:var(--dim);font-size:14px">내 카드는 안 보여요</span></div>
        <div class="chips"><svg class="ic"><use href="#coin"/></svg><span class="num" id="opChips"></span></div><div class="pile" id="opPile"></div><div class="bet">이번 판 베팅 <b id="opBet">0</b></div><div class="say" id="opSay"></div></div></div>
    <div class="turn" id="oTurn"></div></section>
    <section class="ctl" style="margin-top:16px"><p class="result" id="oResult" role="status"></p>
    <div class="row2" id="oBtns"><button class="act" id="oFold">다이</button><button class="act light" id="oCall">체크</button>
      <div class="raise"><button class="step" id="oMinus" aria-label="레이즈 줄이기">−</button><button class="act go" id="oRaise">레이즈 1</button><button class="step" id="oPlus" aria-label="레이즈 늘리기">+</button></div></div>
    <p class="note" id="oNote"></p></section>`;
    let r=1,lv=null,lc=null;
    $('oFold').onclick=()=>send({a:'fold'});$('oCall').onclick=()=>send({a:'call'});$('oRaise').onclick=()=>send({a:'raise',n:r});
    $('oMinus').onclick=()=>{r--;if(lv)up(lv,lc)};$('oPlus').onclick=()=>{r++;if(lv)up(lv,lc)};
    const pile=(e,n)=>{n=Math.max(0,n|0);const size=n>150?20:10,t=Math.ceil(n/size);let h='',left=n;for(let i=0;i<Math.min(t,14);i++){const k=Math.min(size,left);left-=k;h+=`<span class="tower">${'<i></i>'.repeat(k)}</span>`}if(left>0)h+=`<span class="more">+${left}</span>`;e.innerHTML=h};
    const setCard=(id,n,T)=>{const s=n?String(n):'';$(id+'Cn').textContent=s;$(id+'Ci').textContent=s;$(id+'Ci2').textContent=s;$(id+'F').classList.toggle('hi',n===T)};
    function up(v,c){
      lv=v;lc=c;
      $('oaAv').innerHTML=GA.avatar(v.N.opAv);$('oaName').textContent=v.N.op;$('opAv').innerHTML=GA.avatar(v.N.meAv);$('opName').textContent=v.N.me;
      $('oaChips').textContent=v.op.chips;$('opChips').textContent=v.me.chips;$('oaBet').textContent=v.op.bet;$('opBet').textContent=v.me.bet;
      pile($('oaPile'),v.op.chips);pile($('opPile'),v.me.chips);pile($('oPotPile'),v.pot);$('oPot').textContent=v.pot;
      $('oaSay').textContent=v.op.say||'';$('opSay').textContent=v.me.say||'';
      $('oCarry').textContent=v.carry&&v.phase==='bet'?`지난 라운드에서 넘어온 ${v.carry}개 포함`:'';
      $('oRound').textContent=Math.max(1,v.round);$('oTotal').textContent=v.total;$('oLeft').textContent=Math.max(0,v.total-v.round);$('oDeck').textContent=v.deckN;
      setCard('oa',v.op.card,v.T);setCard('op',v.me.card,v.T);
      $('oaCard').classList.toggle('up',v.op.card>0);$('opCard').classList.toggle('up',v.me.card>0);
      const mine=v.phase==='bet'&&v.turn==='me'&&!c.local,t=$('oTurn');
      t.textContent=v.over?'게임 종료':mine?'당신의 차례예요':v.phase==='bet'?(c.local?'보내는 중…':`${v.N.op}님이 고르고 있어요…`):v.phase==='done'?'라운드 종료':'';
      t.className='turn'+(mine||v.over?' mine':'');
      const tc=v.toCall,mr=v.maxRaise;r=Math.max(1,Math.min(r,mr||1));
      $('oFold').disabled=!mine;$('oCall').disabled=!mine;$('oCall').textContent=tc>0?`콜 (+${tc})`:'체크';
      $('oRaise').disabled=!mine||mr<1;$('oRaise').textContent=tc>0?`${tc} 받고 ${r} 레이즈`:`레이즈 ${r}`;
      $('oMinus').disabled=!mine||r<=1;$('oPlus').disabled=!mine||r>=mr;
      $('oBtns').hidden=v.phase!=='bet';$('oResult').textContent=v.result||'';
      $('oNote').textContent=`${v.T}을 들고 다이하면 코인 10개를 벌칙으로 내요. 비기면 판돈은 다음 라운드로 넘어가요.`;
    }
    return up;
  }
};
}

/* ───────── 흑과 백 ───────── */
{
const col=n=>n%2===0?'k':'w',colN=c=>c==='k'?'흑':'백';
GAMES.bw={
  title:'흑과 백',short:'친구가 낸 타일의 색만 보고 숫자를 추리해요.',opts:[],
  newGame(set,first){return Object.assign(base('bw',{},first),{tiles:{h:[0,1,2,3,4,5,6,7,8],g:[0,1,2,3,4,5,6,7,8]},sc:{h:0,g:0},round:1,lead:first,cur:{h:null,g:null},hist:[],phase:'play',res:null})},
  start(S,N){log2(S,v=>['시작',S.lead===v?'내가 선이에요.':`${nn(N,S.lead)}이 선이에요.`])},
  act(S,N,w,m){
    const o=OTH(w),n=int(m&&m.n,0,8);
    if(S.over||S.phase!=='play'||n===null||S.cur[w]!==null||!S.tiles[w].includes(n))return false;
    if(S.lead!==w&&S.cur[o]===null)return false;
    S.cur[w]=n;S.tiles[w]=S.tiles[w].filter(x=>x!==n);
    if(S.cur[o]===null)return true;
    const d=Math.sign(S.cur.h-S.cur.g),win=d>0?'h':d<0?'g':null;
    if(win){S.sc[win]++;S.lead=win}
    S.hist.push({h:S.cur.h,g:S.cur.g,win});S.res=win||'draw';S.phase='show';
    log2(S,v=>[`${S.round}R`,`나 ${S.cur[v]} vs ${nn(N,OTH(v))} ${colN(col(S.cur[OTH(v)]))} → ${win===v?'승':win?'패':'무'}`]);
    const left=9-S.round,a=S.sc.h,b=S.sc.g;
    if(a>=5||b>=5||S.round>=9||a+left<b||b+left<a)endBy(S,a,b);else S.nextAt=Date.now()+2500;
    return true;
  },
  advance(S){S.round++;S.cur={h:null,g:null};S.phase='play';S.res=null},
  view(S,N,w){
    const o=OTH(w),oK=S.tiles[o].filter(n=>col(n)==='k').length;
    return {tiles:S.tiles[w],opK:oK,opW:S.tiles[o].length-oK,sc:{me:S.sc[w],op:S.sc[o]},round:S.round,lead:S.lead===w,
      cur:{me:S.cur[w],op:S.cur[o]===null?null:col(S.cur[o])},phase:S.phase,res:S.phase==='show'?(S.res==='draw'?'draw':S.res===w?'win':'lose'):'',
      dots:S.hist.map(h=>h.win===w?'W':h.win?'L':'D'),myTurn:S.phase==='play'&&!S.over&&S.cur[w]===null&&(S.lead===w||S.cur[o]!==null)};
  },
  summary:(S,N,w)=>`최종 점수 나 ${S.sc[w]} : ${S.sc[OTH(w)]} ${nn(N,OTH(w))}`,
  css:()=>GA.bwCss||'',cls:'bw',
  build(el,send){
    el.innerHTML=`<section class="table">
    <div class="opp"><div class="who"><span class="av" id="bAAv"></span><strong id="bAN"></strong><span style="color:var(--dim);font-size:14px">친구</span></div><div class="score" id="aSc">0<small>점</small></div></div>
    <div class="rem" id="aRem"></div>
    <div class="arena"><div><div class="slot" id="aSlot"></div><div class="lbl" id="bAL"></div></div><div class="vs" id="vs">VS<b></b></div><div><div class="slot" id="pSlot"></div><div class="lbl">나</div></div></div>
    <div class="opp"><div class="who"><span class="av" id="bPAv"></span><strong id="bPN"></strong></div><div class="score" id="pSc">0<small>점</small></div></div>
    <div class="dots" id="dots"></div><div class="turn" id="turn"></div></section>
    <div class="tiles" id="mine"></div>
    <details class="rules"><summary>게임 규칙</summary><ul><li>둘 다 0~8 타일 9개를 가져요. 짝수는 흑, 홀수는 백이에요.</li><li>선이 먼저 타일을 내면 후는 그 색만 보고 타일을 내요. 큰 숫자가 1점, 같으면 무승부예요.</li><li>낸 숫자는 공개되지 않고 승패만 알려 줘요. 이긴 쪽이 다음 라운드 선이 돼요.</li><li>먼저 5점을 따거나, 9라운드가 끝났을 때 점수가 높은 쪽이 이겨요.</li></ul></details>`;
    let lv=null;
    $('mine').onclick=e=>{const b=e.target.closest('.tile');if(b&&!b.disabled)send({n:+b.dataset.n})};
    return (v,c)=>{
      lv=v;const op=v.N.op;
      $('bAAv').innerHTML=GA.avatar(v.N.opAv);$('bAN').textContent=op;$('bAL').textContent=op;$('bPAv').innerHTML=GA.avatar(v.N.meAv);$('bPN').textContent=v.N.me;
      $('aSc').innerHTML=`${v.sc.op}<small>점</small>`;$('pSc').innerHTML=`${v.sc.me}<small>점</small>`;
      $('aRem').innerHTML=`<span class="note" style="margin:0 6px 0 0">남은 타일</span>`+Array.from({length:5},(_,i)=>`<i class="k${i<v.opK?'':' gone'}"></i>`).join('')+Array.from({length:4},(_,i)=>`<i class="w${i<v.opW?'':' gone'}"></i>`).join('');
      $('aSlot').className='slot'+(v.cur.op?' '+v.cur.op+' hide':'');$('aSlot').textContent=v.cur.op?'?':'';
      $('pSlot').className='slot'+(v.cur.me!==null?' '+col(v.cur.me):'');$('pSlot').textContent=v.cur.me!==null?v.cur.me:'';
      const vb=$('vs').querySelector('b');vb.textContent=v.res==='win'?'승리':v.res==='lose'?'패배':v.res==='draw'?'무승부':'';vb.className=v.res;
      $('dots').innerHTML=Array.from({length:9},(_,i)=>{const d=v.dots[i];return d?`<i class="${d}">${d==='W'?'승':d==='L'?'패':'무'}</i>`:`<i>${i+1}</i>`}).join('');
      const my=v.myTurn&&!c.local;
      $('turn').textContent=v.over?'게임 종료':my?(v.lead?`${v.round}라운드 · 내가 선이에요. 타일을 내세요`:`${v.round}라운드 · ${op}님이 ${colN(v.cur.op)} 타일을 냈어요`):v.phase==='show'?'결과 공개':c.local?'보내는 중…':v.cur.me!==null?`${op}님이 고르는 중…`:`${op}님이 선이에요. 먼저 내길 기다리는 중…`;
      $('turn').className='turn'+(my?' mine':'');
      $('mine').innerHTML=[0,1,2,3,4,5,6,7,8].map(n=>`<button class="tile ${col(n)}" data-n="${n}" ${my&&v.tiles.includes(n)?'':'disabled'} aria-label="${colN(col(n))} ${n}">${n}</button>`).join('');
    };
  }
};
}

/* ───────── 십이장기 ───────── */
{
const J=()=>GA.jang;
const rotS=s=>s==='p'?'a':s==='a'?'p':s;
function tf(G,side){
  if(side==='p')return G;
  const b=new Array(12).fill(null);G.b.forEach((c,i)=>{b[11-i]=c&&{t:c.t,s:rotS(c.s)}});
  return {b,h:{p:{...G.h.a},a:{...G.h.p}},turn:rotS(G.turn),win:rotS(G.win),ply:G.ply};
}
const sq=(i,rot)=>{const j=rot?11-i:i;return `${'ABC'[j%3]}${4-((j/3)|0)}`};
GAMES.jang={
  title:'십이장기',short:'3×4 판 위의 작은 장기. 잡은 말을 다시 놓을 수 있어요.',opts:[],
  newGame(set,first){return Object.assign(base('jang',{},first),{G:J().initial(),side:{[first]:'p',[OTH(first)]:'a'},last:null})},
  start(S,N){log2(S,v=>['시작',S.side[v]==='p'?'내가 먼저 둬요. 내 말은 아래쪽 금색이에요.':`${nn(N,OTH(v))}이 먼저 둬요. 내 말은 아래쪽 금색이에요.`])},
  act(S,N,w,m){
    const G=S.G,me=S.side[w];if(S.over||G.win||G.turn!==me||!m)return false;
    const rot=me==='a',to0=int(m.to,0,11);if(to0===null)return false;
    const to=rot?11-to0:to0,f0=m.f===-1?-1:int(m.f,0,11);if(f0===null)return false;
    const f=f0<0?-1:rot?11-f0:f0;
    const mv=J().moves(G).find(x=>x.to===to&&x.f===f&&(f>=0||x.t===m.t));if(!mv)return false;
    const NAME=J().NAME,pc=f>=0?G.b[f].t:mv.t,cap=G.b[to];
    S.G=J().play(G,mv);S.last=to;
    log2(S,v=>[`${S.G.ply}`,`${v===w?'나':nn(N,w)}: ${NAME[pc]} ${f>=0?sq(f,S.side[v]==='a')+'→':'놓기 '}${sq(to,S.side[v]==='a')}${cap?` (${NAME[cap.t]} 잡음)`:''}`]);
    if(!S.G.win&&!J().moves(S.G).length)S.G.win=rotS(S.G.turn);
    if(S.G.win){
      if(S.G.win==='draw')S.final={h:'draw',g:'draw'};
      else{const pw=S.side.h===S.G.win?'h':'g';S.final={[pw]:'win',[OTH(pw)]:'lose'}}
      S.over=true;
    }
    return true;
  },
  view(S,N,w){const rot=S.side[w]==='a';return {G:tf(S.G,S.side[w]),last:S.last===null?null:rot?11-S.last:S.last}},
  summary:(S,N,w)=>S.G.win==='draw'?'150수 제한으로 무승부':S.final&&S.final[w]==='win'?'상대 왕을 무너뜨렸어요.':'왕을 지키지 못했어요.',
  css:()=>J().css,cls:'jg',
  build(el,send){
    el.innerHTML=`<section class="table">
    <div class="bar"><div class="who"><span class="av" id="jAAv"></span><strong id="jAN"></strong><span style="color:var(--dim);font-size:14px">친구</span></div></div>
    <div class="handrow" id="aHand"></div><div class="board" id="board"></div><div class="handrow" id="pHand"></div><div class="turn" id="turn"></div></section>
    <details class="rules"><summary>게임 규칙</summary><ul><li>3×4 판에서 왕·장·상·자 4개씩으로 둬요. 아래쪽 금색이 나예요.</li><li>왕은 8방향, 장은 앞뒤좌우, 상은 대각선, 자는 앞으로 한 칸. 자가 맨 끝 줄에 닿으면 후(대각선 뒤 빼고 6방향)가 돼요.</li><li>잡은 말은 내 말이 되고, 내 차례에 상대 진영(맨 끝 줄)을 뺀 빈칸에 놓을 수 있어요. 후를 잡으면 자로 돌아와요.</li><li>상대 왕을 잡거나, 내 왕이 상대 진영에 들어가 한 턴을 버티면 승리예요.</li></ul></details>`;
    let sel=null,lv=null,lc=null,ply=-1;
    const NAME=J().NAME;
    const legal=G=>sel?J().moves(G).filter(m=>sel.f>=0?m.f===sel.f:(m.f<0&&m.t===sel.t)):[];
    $('board').onclick=e=>{const b=e.target.closest('.cell');if(!b||!lv)return;const i=+b.dataset.i,G=lv.G;
      if(!(G.turn==='p'&&!G.win&&!lc.local))return;
      if(sel){const m=legal(G).find(m=>m.to===i);if(m){send(m.f>=0?{f:m.f,to:m.to}:{f:-1,t:m.t,to:m.to});sel=null;return}}
      const c=G.b[i];sel=c&&c.s==='p'?{f:i}:null;up(lv,lc)};
    $('pHand').onclick=e=>{const b=e.target.closest('.hp');if(!b||!lv)return;const G=lv.G;if(!(G.turn==='p'&&!G.win&&!lc.local))return;const t=b.dataset.t;sel=sel&&sel.f<0&&sel.t===t?null:{f:-1,t};up(lv,lc)};
    function up(v,c){
      lv=v;lc=c;const G=v.G;if(G.ply!==ply){ply=G.ply;sel=null}
      $('jAAv').innerHTML=GA.avatar(v.N.opAv);$('jAN').textContent=v.N.op;
      const my=G.turn==='p'&&!G.win&&!c.local,tg=my?legal(G):[];
      $('board').innerHTML=G.b.map((cc,i)=>{
        const y=(i/3)|0,cls=['cell',y===0?'home-a':y===3?'home-p':'',sel&&sel.f===i?'sel':'',v.last===i?'last':''];
        const t=tg.find(m=>m.to===i);if(t)cls.push('tgt',t.cap?'cap':'');
        const dots=cc?J().dirs(cc.t,'p').map(([dx,dy])=>`<i style="left:${50+dx*38}%;top:${50+dy*38}%;transform:translate(-50%,-50%)"></i>`).join(''):'';
        return `<button class="${cls.join(' ')}" data-i="${i}" aria-label="${'ABC'[i%3]}${4-y}${cc?' '+(cc.s==='p'?'내 ':'상대 ')+NAME[cc.t]:''}">${cc?`<span class="pc ${cc.s} ${cc.t}">${NAME[cc.t]}${dots}</span>`:''}</button>`}).join('');
      const hand=s=>['R','B','P'].flatMap(t=>Array(G.h[s][t]).fill(t)).map(t=>`<button class="hp ${s}${s==='p'&&sel&&sel.f<0&&sel.t===t?' sel':''}" data-t="${t}" ${s==='a'?'disabled':''}>${NAME[t]}</button>`).join('');
      $('aHand').innerHTML=`<span class="lab">${esc(v.N.op)}님의 포로</span>`+hand('a');$('pHand').innerHTML=`<span class="lab">내 포로</span>`+hand('p');
      $('turn').textContent=v.over?'게임 종료':my?(sel?'옮길 칸을 고르세요':'내 차례예요 — 말이나 포로를 고르세요'):c.local?'보내는 중…':`${v.N.op}님의 차례`;
      $('turn').className='turn'+(my?' mine':'');
    }
    return up;
  }
};
}

/* ───────── 결! 합! ───────── */
{
const Y=()=>GA.gyeol;
function deal(S){
  const all=[];for(let s=0;s<3;s++)for(let c=0;c<3;c++)for(let b=0;b<3;b++)all.push({s,c,b});
  S.cards=GA.shuffle(all).slice(0,9);S.sets=[];
  for(let i=0;i<9;i++)for(let j=i+1;j<9;j++)for(let k=j+1;k<9;k++)if(Y().valid(S.cards[i],S.cards[j],S.cards[k]))S.sets.push([i,j,k].join('-'));
  S.found=[];S.done=false;
}
function ev(S,N,w,mine,cls){S.evn++;S.ev[w]={n:S.evn,t:mine,c:cls};S.ev[OTH(w)]={n:S.evn,t:`${nn(N,w)}: ${mine}`,c:'ai'}}
GAMES.gyeol={
  title:'결! 합!',short:'9장에서 속성이 맞는 세 장을 누가 더 빨리 찾나 겨뤄요.',
  opts:[{k:'rounds',l:'판 수',v:[[3,'3판'],[5,'5판']],d:3}],
  newGame(set,first){const S=Object.assign(base('gyeol',{rounds:+set.rounds===5?5:3},first),{round:1,sc:{h:0,g:0},ev:{h:null,g:null},evn:0});deal(S);return S},
  start(S){S.evn++;S.ev={h:{n:S.evn,t:'1판 시작!',c:'good'},g:{n:S.evn,t:'1판 시작!',c:'good'}}},
  act(S,N,w,m){
    if(S.over||S.done||!m)return false;
    const unf=()=>S.sets.filter(k=>!S.found.some(f=>f.k===k));
    if(m.t==='claim'){
      const t=Array.isArray(m.k)?m.k.map(x=>int(x,0,8)):[];if(t.length!==3||t.includes(null)||new Set(t).size!==3)return false;
      t.sort((a,b)=>a-b);const k=t.join('-'),lab=t.map(x=>x+1).join('-');
      const dup=S.found.some(f=>f.k===k),ok=!dup&&Y().valid(...t.map(i=>S.cards[i]));
      if(ok){S.found.push({k,w});S.sc[w]++;ev(S,N,w,`합! ${lab} (+1)`,'good')}
      else{S.sc[w]--;ev(S,N,w,dup?`합! ${lab} · 이미 나온 합 (−1)`:`합! ${lab} · 합 아님 (−1)`,'bad')}
      log2(S,v=>[`${S.round}판`,`${v===w?'나':nn(N,w)}: 합! ${lab}${ok?' +1':dup?' (이미 나옴) −1':' (합 아님) −1'}`]);
      return true;
    }
    if(m.t==='gyeol'){
      if(unf().length){S.sc[w]--;ev(S,N,w,'결! · 아직 합이 남았어요 (−1)','bad');log2(S,v=>[`${S.round}판`,`${v===w?'나':nn(N,w)}: 결! (합이 남아 있었어요) −1`]);return true}
      S.sc[w]+=3;S.done=true;ev(S,N,w,'결! (+3)','good');log2(S,v=>[`${S.round}판`,`${v===w?'나':nn(N,w)}: 결! +3 · 이 판의 합은 ${S.sets.length}개`]);
      if(S.round>=S.set.rounds)endBy(S,S.sc.h,S.sc.g);else S.nextAt=Date.now()+2200;
      return true;
    }
    return false;
  },
  advance(S){S.round++;deal(S);S.evn++;S.ev={h:{n:S.evn,t:`${S.round}판 시작!`,c:'good'},g:{n:S.evn,t:`${S.round}판 시작!`,c:'good'}}},
  view(S,N,w){return {cards:S.cards,found:S.found.map(f=>({k:f.k,me:f.w===w})),sc:{me:S.sc[w],op:S.sc[OTH(w)]},round:S.round,rounds:S.set.rounds,done:S.done,ev:S.ev[w]}},
  summary:(S,N,w)=>`최종 점수 나 ${S.sc[w]} : ${S.sc[OTH(w)]} ${nn(N,OTH(w))}`,
  css:()=>Y().css,cls:'gy',
  build(el,send){
    el.innerHTML=`<section class="table">
    <div class="bar"><div class="who"><span class="av" id="yAAv"></span><strong id="yAN"></strong><span style="color:var(--dim);font-size:14px">친구</span></div>
      <div class="sc"><div><b id="pS">0</b><small>나</small></div><div><b id="aS" style="color:#b3cdf5">0</b><small id="yAN2"></small></div></div></div>
    <div class="meta"><span id="rd"></span></div><div class="grid" id="grid"></div><div class="flash" id="flash" aria-live="polite"></div><div class="found" id="found"></div></section>
    <div class="ctl" style="grid-template-columns:1fr"><button class="act go gyeol" id="gy">결!</button></div>
    <p class="note">카드 3장을 고르면 바로 "합!"을 외쳐요. 남은 합이 없다고 생각되면 "결!"을 외치세요. 먼저 외친 사람이 점수를 가져가요.</p>
    <details class="rules"><summary>게임 규칙</summary><ul><li>카드는 도형(원·세모·네모), 도형 색(빨강·노랑·파랑), 배경색(검정·회색·흰색) 세 가지 속성이 있어요.</li><li>세 장의 카드가 속성마다 모두 같거나 모두 다르면 "합"이에요. 맞히면 +1, 틀리거나 이미 나온 합이면 −1.</li><li>판에 남은 합이 없을 때 "결!"을 외치면 +3, 아직 남았는데 외치면 −1.</li><li>정한 판이 끝났을 때 점수가 높은 쪽이 이겨요.</li></ul></details>`;
    let sel=[],key='',evn=0,flT=null,lv=null,lc=null;
    $('grid').onclick=e=>{const b=e.target.closest('.cd9');if(!b||b.disabled||!lv)return;const i=+b.dataset.i;sel=sel.includes(i)?sel.filter(x=>x!==i):[...sel,i];
      if(sel.length===3){const k=sel;sel=[];send({t:'claim',k})}up(lv,lc)};
    $('gy').onclick=()=>send({t:'gyeol'});
    function up(v,c){
      lv=v;lc=c;const Yg=Y(),k=v.round+':'+v.cards.map(x=>''+x.s+x.c+x.b).join('');if(k!==key){key=k;sel=[]}
      $('yAAv').innerHTML=GA.avatar(v.N.opAv);$('yAN').textContent=v.N.op;$('yAN2').textContent=v.N.op;
      $('pS').textContent=v.sc.me;$('aS').textContent=v.sc.op;$('rd').textContent=`${v.round} / ${v.rounds}판`;
      const off=v.done||v.over;
      $('grid').innerHTML=v.cards.map((x,i)=>`<button class="cd9 ${Yg.BG[x.b]}${sel.includes(i)?' on':''}" data-i="${i}" aria-label="${i+1}번 ${Yg.CN[x.c]} ${Yg.SH[x.s]}, ${Yg.BN[x.b]} 배경" ${off?'disabled':''}><span class="n">${i+1}</span>${Yg.shape(x.s,x.c)}</button>`).join('');
      $('found').innerHTML=v.found.map(f=>`<span class="${f.me?'p':'a'}">${f.k.split('-').map(x=>+x+1).join('-')}${f.me?'':' · '+esc(v.N.op)}</span>`).join('')||'<span style="border:0;color:var(--dim)">아직 나온 합이 없어요</span>';
      $('gy').disabled=off;
      if(v.ev&&v.ev.n!==evn){evn=v.ev.n;const f=$('flash');f.textContent=v.ev.t;f.className='flash '+v.ev.c;clearTimeout(flT);flT=setTimeout(()=>{if(f.isConnected)f.textContent=''},1800)}
    }
    return up;
  }
};
}

/* ───────── 콰트로 ───────── */
{
const Q=()=>GA.quattro;
const BASE_T=.55;
function npcGive(n,w,hand,req,giving){
  const fit=Q().fit,keep=hand.filter((_,i)=>i!==giving);
  const friendly=n.side===w||n.trust[w]>.65,hostile=n.side&&n.side!==w;
  let idx=0;
  if(hostile){let lo=Infinity;n.cards.forEach((c,i)=>{const s=fit(c,keep);if(s<lo){lo=s;idx=i}})}
  else if(friendly||Math.random()<.5){
    const want=n.cards.map((c,i)=>({i,s:fit(c,keep)+((req!=='any'&&(c.c===req||String(c.n)===req))?3:0)}));want.sort((a,b)=>b.s-a.s);idx=want[0].i;
    if(req!=='any'){const m=n.cards.findIndex(c=>c.c===req||String(c.n)===req);if(m>=0)idx=m}
  }else idx=Math.floor(Math.random()*n.cards.length);
  return idx;
}
function qfinish(S,N){
  const {isQ,sum,mx}=Q();
  S.phase='end';S.hand.h.forEach(c=>c.open=true);S.hand.g.forEach(c=>c.open=true);
  const z={h:S.hand.h.some(c=>c.c==='Z'),g:S.hand.g.some(c=>c.c==='Z')};
  for(const v of ['h','g']){
    const o=OTH(v),me=S.hand[v],op=S.hand[o];let why;
    if(z.h&&z.g)why='둘 다 제로 카드를 공개했어요.';
    else if(z[v])why='제로 카드를 공개해서 졌어요.';
    else if(z[o])why=`${nn(N,o)}이 제로 카드를 공개했어요!`;
    else{const qa=isQ(me),qb=isQ(op);why=qa!==qb?(qa?'나만 콰트로를 완성했어요!':`${nn(N,o)}만 콰트로를 완성했어요.`):`${qa?'둘 다 콰트로 완성':'둘 다 콰트로 실패'} · 숫자 합 나 ${sum(me)} : ${sum(op)} ${nn(N,o)}`}
    S.why[v]=why;
  }
  if(z.h&&z.g)S.final={h:'draw',g:'draw'};
  else if(z.h||z.g){const l=z.h?'h':'g';S.final={[l]:'lose',[OTH(l)]:'win'}}
  else{const a=S.hand.h,b=S.hand.g,qa=isQ(a),qb=isQ(b);
    if(qa!==qb)S.final=qa?{h:'win',g:'lose'}:{h:'lose',g:'win'};
    else{const d=sum(a)-sum(b)||mx(a)-mx(b);S.final=d>0?{h:'win',g:'lose'}:d<0?{h:'lose',g:'win'}:{h:'draw',g:'draw'}}}
  S.over=true;
}
GAMES.quattro={
  title:'콰트로',short:'카드를 공개하며 캐릭터들과 교환해 색·숫자가 모두 다른 4장을 맞춰요.',opts:[],
  newGame(set,first){
    const deck=[{c:'Z',n:0}];for(const c of Q().CL)for(let n=1;n<=10;n++)deck.push({c,n});GA.shuffle(deck);
    const npc={},order=[];
    for(const ch of GA.CHARS){const r=Math.random();npc[ch.id]={id:ch.id,cards:deck.splice(0,3),used:{h:false,g:false},trust:{h:BASE_T,g:BASE_T},side:r<.2?'h':r<.4?'g':null};order.push(ch.id)}
    return Object.assign(base('quattro',{},first),{hand:{h:deck.splice(0,4).map(c=>({...c,open:false})),g:deck.splice(0,4).map(c=>({...c,open:false}))},npc,order,turn:1,phase:'open',pick:{h:-1,g:-1},done:{h:false,g:false},reply:{h:'',g:''},why:{h:'',g:''}});
  },
  start(S){log2(S,()=>['시작','카드를 나눠 받았어요. 제로 카드가 있다면 공개하기 전에 넘기세요.'])},
  act(S,N,w,m){
    if(S.over||!m)return false;const o=OTH(w),H=S.hand[w],{label}=Q();
    if(m.t==='open'){
      const i=int(m.i,0,3);if(S.phase!=='open'||i===null||H[i].open)return false;
      S.pick[w]=i;if(S.pick[o]<0)return true;
      const ph=S.hand.h[S.pick.h],pg=S.hand.g[S.pick.g];ph.open=true;pg.open=true;
      log2(S,v=>[`${S.turn}턴 공개`,`나 ${label(v==='h'?ph:pg)} · ${nn(N,OTH(v))} ${label(v==='h'?pg:ph)}`]);
      S.pick={h:-1,g:-1};
      const zp=ph.c==='Z',zg=pg.c==='Z';
      if(zp||zg||S.turn===4){qfinish(S,N);return true}
      S.phase='trade';S.done={h:false,g:false};S.reply={h:'',g:''};return true;
    }
    if(m.t==='trade'){
      const n=S.npc[m.id],gi=int(m.give,0,3),req=['any',...Q().CL].includes(m.req)?m.req:'any';
      if(S.phase!=='trade'||S.done[w]||!n||n.used[w]||gi===null||H[gi].open)return false;
      const ch=GA.CHARS.find(c=>c.id===n.id);n.used[w]=true;
      let p=Q().BASE[ch.per]*(.5+n.trust[w]);if(n.side===w)p+=.25;if(n.side&&n.side!==w)p+=.1;
      if(Math.random()>=Math.min(.97,p)){
        n.trust[w]=Math.max(0,n.trust[w]-.05);S.reply[w]=`${ch.name}: "${GA.pick(['이번엔 안 할래요.','글쎄요, 손해 보는 장사는 안 해요.','미안, 다른 사람이랑 약속했어요.'])}"`;
        log2(S,v=>[`${S.turn}턴`,v===w?`${ch.name}가 교환을 거절했어요.`:`${nn(N,w)}이 ${ch.name}에게 교환을 거절당했어요.`]);return true;
      }
      const ti=npcGive(n,w,H,req,gi),gave=H[gi],got=n.cards[ti];
      H[gi]={c:got.c,n:got.n,open:false};n.cards[ti]={c:gave.c,n:gave.n};n.trust[w]=Math.min(1,n.trust[w]+.05);
      S.reply[w]=`${ch.name}: "${GA.pick(['좋아요, 바꿔요.','거래 성립!','이거면 되죠?'])}" — ${label(gave)}을 주고 ${label(got)}을 받았어요.`;
      log2(S,v=>[`${S.turn}턴`,v===w?`${ch.name}와 교환: ${label(gave)} → ${label(got)}`:`${nn(N,w)}이 ${ch.name}와 교환했어요.`]);
      return true;
    }
    if(m.t==='done'){
      if(S.phase!=='trade'||S.done[w])return false;S.done[w]=true;
      if(S.done[o]){S.turn++;S.phase='open';S.pick={h:-1,g:-1};S.reply={h:'',g:''}}
      return true;
    }
    return false;
  },
  view(S,N,w){
    const o=OTH(w);
    return {me:S.hand[w],op:S.hand[o].map(c=>c.open?{c:c.c,n:c.n}:null),npcs:S.order.map(id=>({id,used:S.npc[id].used[w],trust:S.npc[id].trust[w]})),
      turn:S.turn,phase:S.phase,myPick:S.pick[w],opPicked:S.pick[o]>=0,myDone:S.done[w],opDone:S.done[o],reply:S.reply[w],why:S.why[w]};
  },
  summary:(S,N,w)=>S.why[w],
  css:()=>Q().css,cls:'qt',
  build(el,send){
    el.innerHTML=`<section class="table">
    <div class="row" style="justify-content:space-between"><div class="who"><span class="av" id="qAAv"></span><strong id="qAN"></strong><span style="color:var(--dim);font-size:14px">친구</span></div></div>
    <div class="hand" id="opH"></div><div class="turn" id="turn"></div>
    <div class="row" style="justify-content:space-between;margin-top:6px"><strong>내 카드</strong><span class="note" style="margin:0" id="myQ"></span></div>
    <div class="hand" id="myH"></div></section>
    <div class="phase" id="phase"></div><p class="note" id="phaseSub" style="margin-top:0"></p>
    <div class="row" id="openRow"><button class="act go" id="bOpen" style="flex:1">이 카드 공개</button></div>
    <div id="tradeArea"><div class="npcs" id="npcs"></div>
      <div class="panel" id="panel" hidden><h3 id="pT"></h3>
        <p class="note" style="margin:0 0 8px">줄 카드: 위의 내 카드에서 공개 안 한 카드를 고르세요 · <b id="giveL">선택 안 함</b></p>
        <div class="seg" id="req" role="radiogroup" aria-label="요청"></div>
        <div class="row" style="margin-top:10px"><button class="act go" id="bTrade" style="flex:1">교환 제안</button></div></div>
      <p class="reply" id="reply" aria-live="polite"></p>
      <button class="act" id="bDone" style="width:100%;margin-top:12px">교환 끝내기</button></div>
    <details class="rules"><summary>게임 규칙</summary><ul><li>빨강·파랑·노랑·초록 1~10과 제로 1장, 모두 41장. 나와 친구는 4장, 캐릭터 11명은 3장씩 받아요.</li><li>4턴 동안 매 턴 둘이 동시에 카드 1장을 공개하고, 그 뒤 캐릭터들과 한 장씩 교환할 수 있어요. 같은 캐릭터와는 한 번만, 공개한 카드는 교환할 수 없어요.</li><li>색과 숫자가 모두 다른 4장이 콰트로예요. 한 명만 완성하면 그쪽이, 둘 다 완성하거나 둘 다 못 하면 숫자 합이 큰 쪽이 이겨요.</li><li>공개한 카드에 제로가 있으면 무조건 져요. 제로는 공개하기 전에 교환으로 넘기세요.</li><li>캐릭터는 성격에 따라 교환을 받아 주거나 거절해요. 몰래 한쪽 편인 캐릭터는 다른 쪽에 나쁜 카드를 줄 수도 있어요.</li></ul></details>`;
    let sel=-1,npcSel=null,req='any',lv=null,lc=null,key='';
    const CN=Q().CN;
    $('myH').onclick=e=>{const b=e.target.closest('.qc');if(!b||b.disabled)return;const i=+b.dataset.i;sel=sel===i?-1:i;up(lv,lc)};
    $('npcs').onclick=e=>{const b=e.target.closest('.np');if(!b||b.disabled)return;npcSel=npcSel===b.dataset.id?null:b.dataset.id;up(lv,lc)};
    $('req').onclick=e=>{const b=e.target.closest('button');if(!b)return;req=b.dataset.v;up(lv,lc)};
    $('bOpen').onclick=()=>{if(sel>=0)send({t:'open',i:sel})};
    $('bTrade').onclick=()=>{if(sel>=0&&npcSel){send({t:'trade',id:npcSel,give:sel,req});sel=-1;npcSel=null}};
    $('bDone').onclick=()=>send({t:'done'});
    function up(v,c){
      lv=v;lc=c;const {label,isQ,sum}=Q(),k=v.turn+v.phase;if(k!==key){key=k;sel=-1;npcSel=null}
      if(v.myPick>=0&&v.phase==='open')sel=v.myPick;
      $('qAAv').innerHTML=GA.avatar(v.N.opAv);$('qAN').textContent=v.N.op;
      $('opH').innerHTML=v.op.map(x=>x?`<div class="qc ${x.c} open">${x.c==='Z'?0:x.n}</div>`:`<div class="qc back">?</div>`).join('');
      const ph=v.phase,lock=ph==='end'||c.local||(ph==='trade'&&v.myDone);
      $('myH').innerHTML=v.me.map((x,i)=>`<button class="qc ${x.c}${x.open?' open':''}${sel===i?' sel':''}" data-i="${i}" ${x.open||lock?'disabled':''} aria-label="${label(x)}">${x.c==='Z'?0:x.n}<small>${CN[x.c]}</small></button>`).join('');
      $('myQ').textContent=(isQ(v.me)?'콰트로 완성!':`색 ${new Set(v.me.filter(x=>x.c!=='Z').map(x=>x.c)).size}/4 · 숫자 ${new Set(v.me.filter(x=>x.c!=='Z').map(x=>x.n)).size}/4`)+` · 숫자 합 ${sum(v.me)}${v.me.some(x=>x.c==='Z')?' · 제로 있음!':''}`;
      $('phase').textContent=ph==='end'?'결과':ph==='open'?`${v.turn}턴 · 카드 공개`:`${v.turn}턴 · 교환 시간`;
      $('phaseSub').textContent=ph==='open'?(v.myPick>=0?(v.opPicked?'':`${v.N.op}님이 공개할 카드를 고르는 중이에요. 그 전에는 바꿀 수 있어요.`):`공개할 카드를 고르세요.${v.opPicked?` ${v.N.op}님은 골랐어요.`:''}${v.turn===4?' 마지막 카드를 공개하면 결과가 나와요.':''}`)
        :ph==='trade'?(v.myDone?`${v.N.op}님이 교환을 끝내길 기다리는 중이에요.`:`캐릭터를 고르고, 줄 카드를 골라 교환을 제안하세요.${v.opDone?` ${v.N.op}님은 교환을 끝냈어요.`:''}`):v.why||'';
      $('turn').textContent=ph==='end'?'게임 종료':`${v.turn} / 4턴`;
      $('openRow').hidden=ph!=='open';$('bOpen').disabled=sel<0||c.local;
      $('bOpen').textContent=sel>=0?(v.myPick===sel?`${label(v.me[sel])} 공개 (골랐어요)`:`${label(v.me[sel])} 공개`):'공개할 카드를 고르세요';
      $('tradeArea').hidden=ph!=='trade';
      if(ph==='trade'){
        $('npcs').innerHTML=v.npcs.map(n=>{const ch=GA.CHARS.find(x=>x.id===n.id)||{name:'?',per:''};
          return `<button class="np${n.used?' used':''}${npcSel===n.id?' on':''}" data-id="${n.id}" ${n.used||lock?'disabled':''}><span class="av">${GA.avatar(ch)}</span><span><b>${esc(ch.name)}</b><small>${ch.per}${n.used?' · 교환함':''}</small><span class="tr"><i style="width:${Math.round(n.trust*100)}%"></i></span></span></button>`}).join('');
        const n=npcSel&&v.npcs.find(x=>x.id===npcSel);$('panel').hidden=!n;
        if(n){const ch=GA.CHARS.find(x=>x.id===n.id);$('pT').textContent=`${ch.name}와 교환`;$('giveL').textContent=sel>=0?label(v.me[sel]):'선택 안 함';
          $('req').innerHTML=[['any','아무거나'],...Q().CL.map(x=>[x,CN[x]+' 요청'])].map(([val,t])=>`<button role="radio" aria-checked="${req===val}" data-v="${val}">${t}</button>`).join('');
          $('bTrade').disabled=sel<0||lock}
        $('reply').textContent=v.reply||'';$('bDone').disabled=lock;$('bDone').textContent=v.myDone?'교환 끝냄':'교환 끝내기';
      }
    }
    return up;
  }
};
}

/* ───────── 연결 ───────── */
let peerP=null;
function loadPeer(){
  if(window.Peer)return Promise.resolve();
  if(!peerP)peerP=new Promise((ok,no)=>{const s=document.createElement('script');s.src='peerjs.min.js';s.onload=()=>ok();s.onerror=()=>{peerP=null;no(new Error('load'))};document.head.appendChild(s)});
  return peerP;
}
const popts=()=>Object.assign({debug:0},window.GA_PEER_OPTS||{});
const COPT={reliable:true,serialization:'json'};

const css=`
.ol .box{border:1px solid var(--line);border-radius:20px;padding:clamp(14px,3vw,20px);background:var(--panel);margin-bottom:14px}
.ol .box h3{margin:0 0 4px;font-size:22px}.ol .box .note{margin:0 0 12px}
.ol .opts{display:grid;gap:10px}.ol .opt>span{width:5.5em}
.ol .gpick{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:8px;margin-bottom:12px}
.ol .gpick button{min-height:48px;border-radius:12px;border:1px solid var(--line);background:var(--panel);font-weight:700;padding:6px 10px}
.ol .gpick button[aria-checked=true]{border-color:var(--gar2);background:rgba(212,33,63,.22);box-shadow:0 0 14px rgba(255,77,106,.4)}
.ol .code{font-family:"Black Han Sans",sans-serif;font-size:clamp(46px,14vw,76px);letter-spacing:.14em;text-align:center;color:var(--gold2);text-shadow:0 0 22px rgba(242,193,78,.5);margin:6px 0 10px;line-height:1.1}
.ol .codein{width:100%;min-height:60px;border-radius:14px;border:1px solid var(--line);background:rgba(0,0,0,.35);color:var(--ink);font:30px "Black Han Sans",sans-serif;letter-spacing:.25em;text-align:center;text-transform:uppercase;margin-bottom:10px}
.ol .codein:focus{outline:2px solid var(--glow)}
.ol .msg{min-height:1.5em;margin:10px 0 0;font-weight:500;color:#ffd2da}.ol .msg:empty{display:none}
.ol .wide{width:100%}
.ol .wait{display:flex;align-items:center;justify-content:center;gap:10px;color:var(--glow);font-weight:700;margin:14px 0 4px;text-align:center}
.ol .dot{flex:none;width:10px;height:10px;border-radius:50%;background:var(--glow);box-shadow:0 0 10px var(--glow);animation:olp 1.2s ease-in-out infinite}
@keyframes olp{50%{opacity:.25}}
.olbar{display:flex;align-items:center;gap:8px;font-size:14px;padding:8px 12px;border-radius:12px;border:1px solid var(--line);margin-bottom:12px;background:var(--panel)}
.olbar i{flex:none;width:10px;height:10px;border-radius:50%;background:#2f9e6e;box-shadow:0 0 8px #2f9e6e}
.olbar.off{border-color:rgba(255,77,106,.5);background:rgba(212,33,63,.12)}.olbar.off i{background:var(--gar2);box-shadow:0 0 8px var(--gar2);animation:olp 1.2s ease-in-out infinite}
.olbar .code2{margin-left:auto;color:var(--dim)}
.ol .end{text-align:center;border:1px solid var(--line);border-radius:20px;padding:20px;background:linear-gradient(180deg,#121a28,#080b11);margin-bottom:12px}
.ol .end h2{margin:0;font-size:48px;line-height:1.05}.ol .end h2.win{color:var(--gold2);text-shadow:0 0 24px rgba(242,193,78,.6)}.ol .end h2.lose{color:var(--gar2)}.ol .end h2.draw{color:var(--glow)}
.ol .end p{color:var(--dim);margin:10px 0 14px}
.ol .onext{text-align:center;font-weight:700;color:var(--glow)}
`;

function mount(root,pre){
  pre=pre||{};
  cssOnce('css-ol',css);
  let alive=true,mode='lobby',H=null,G=null,beat=null,tick=null,built='',lastV=null,upd=null;
  let gid=LIVE.includes(pre.game)?pre.game:GA.pref('ol-game','poker');if(!LIVE.includes(gid))gid='poker';
  const sets={};
  const setOf=id=>{if(!sets[id]){sets[id]={};for(const o of GAMES[id].opts)sets[id][o.k]=pre.game===id&&pre[o.k]!==undefined?pre[o.k]:GA.pref(`ol-${id}-${o.k}`,o.d)}return sets[id]};
  const link=code=>location.origin+location.pathname+'#room='+code;

  /* 첫 화면 */
  function lobby(msg){
    mode='lobby';built='';upd=null;stopTick();
    const hs=lsGet(HKEY),gs=lsGet(GKEY),now=Date.now();
    const canH=hs&&hs.S&&LIVE.includes(hs.S.game)&&!hs.S.over&&now-hs.t<KEEP,canG=gs&&gs.code&&now-gs.t<KEEP;
    root.innerHTML=`<div class="ol">
      ${canH||canG?`<div class="box"><h3>하던 대결 이어 하기</h3><p class="note">${canH?`${esc(GAMES[hs.S.game].title)} · 방 코드 ${esc(hs.code)}`:`방 코드 ${esc(gs.code)}에 들어가 있었어요.`}</p><button class="act go wide" id="olResume">${canH?'내 방 다시 열기':'그 방에 다시 들어가기'}</button></div>`:''}
      <div class="box"><h3>방 만들기</h3><p class="note">방을 만들면 다섯 글자 코드가 나와요. 친구에게 코드나 링크를 보내 주세요. 판 진행과 판정은 방을 만든 휴대폰이 맡아요.</p>
        <div class="gpick" role="radiogroup" aria-label="게임" id="olGames"></div><p class="note" id="olShort"></p>
        <div class="opts" id="olOpts"></div><button class="act go wide" id="olCreate" style="margin-top:14px">방 만들기</button></div>
      <div class="box"><h3>코드로 들어가기</h3><p class="note">친구가 보낸 코드를 넣어 주세요. 게임은 방을 만든 친구가 정해요.</p>
        <input class="codein" id="olCode" maxlength="${CLEN}" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="ABCDE" aria-label="방 코드" value="${esc(cleanCode(pre.code||''))}">
        <button class="act go wide" id="olJoin">들어가기</button><p class="msg" id="olMsg" role="status">${esc(msg||'')}</p></div>
      <p class="note">두 사람 모두 인터넷에 연결돼 있어야 해요. 가넷과 아이템 없이 기본 규칙으로 겨루고, 친구와 대결은 커리어 전적과 명성에 넣지 않아요.</p></div>`;
    const draw=()=>{
      $('olGames').parentElement&&($('olGames').hidden=LIVE.length<2);$('olGames').innerHTML=LIVE.map(k=>`<button role="radio" aria-checked="${k===gid}" data-g="${k}">${GAMES[k].title}</button>`).join('');
      $('olShort').textContent=`${GAMES[gid].title} · ${GAMES[gid].short}`;const st=setOf(gid);
      $('olOpts').innerHTML=GAMES[gid].opts.map(o=>`<div class="opt"><span>${o.l}</span><div class="seg" role="radiogroup" aria-label="${o.l}" data-k="${o.k}">${o.v.map(([v,t])=>`<button role="radio" aria-checked="${st[o.k]===v}" data-v='${JSON.stringify(v)}'>${t}</button>`).join('')}</div></div>`).join('');
    };
    draw();
    $('olGames').onclick=e=>{const b=e.target.closest('button');if(!b)return;gid=b.dataset.g;GA.setPref('ol-game',gid);draw()};
    $('olOpts').onclick=e=>{const b=e.target.closest('.seg button');if(!b)return;const k=b.parentElement.dataset.k;setOf(gid)[k]=JSON.parse(b.dataset.v);GA.setPref(`ol-${gid}-${k}`,setOf(gid)[k]);draw()};
    $('olCreate').onclick=()=>hostStart(null);
    const inp=$('olCode');inp.oninput=()=>{const c=cleanCode(inp.value);if(c!==inp.value)inp.value=c};
    inp.onkeydown=e=>{if(e.key==='Enter')$('olJoin').click()};
    $('olJoin').onclick=()=>{const c=cleanCode(inp.value);if(c.length!==CLEN){$('olMsg').textContent=`코드는 ${CLEN}글자예요.`;return}guestStart(c)};
    if($('olResume'))$('olResume').onclick=()=>canH?hostStart(hs):guestStart(gs.code,gs.tok);
    if(pre.code&&cleanCode(pre.code).length===CLEN&&!pre.used){pre.used=true;guestStart(cleanCode(pre.code))}
  }
  function screen(title,body){built='';upd=null;stopTick();root.innerHTML=`<div class="ol"><div class="box">${title?`<h3>${title}</h3>`:''}${body}</div></div>`}
  const failNet=()=>lobby('연결 준비에 실패했어요. 인터넷 연결을 확인하고 다시 해 주세요.');

  /* ── 방장 ── */
  const GM=()=>GAMES[H.S.game];
  async function hostStart(saved){
    mode='host';
    H={code:saved?saved.code:rcode(),fresh:!saved,S:saved?saved.S:GAMES[gid].newGame(setOf(gid),'h'),N:saved?saved.N:{},gtok:saved?saved.gtok:'',
       conn:null,peer:null,net:'connecting',tries:0,last:0,timer:null,retryT:null,left:false};
    H.N.h={name:myName(),av:myAv()};
    if(saved&&H.S.nextAt){H.S.nextAt=0;H.S.waitNext=true}
    paintHost();
    try{await loadPeer()}catch(e){if(alive)failNet();return}
    if(!alive||H.left)return;
    hostPeer();beatOn();
  }
  function hostPeer(){
    if(!alive||H.left)return;
    clearTimeout(H.retryT);
    let p;try{p=new window.Peer(PFX+H.code,popts())}catch(e){H.net='off';paintHost();H.retryT=setTimeout(hostPeer,4000);return}
    H.peer=p;
    p.on('open',()=>{if(H.peer!==p)return;H.tries=0;H.net='on';H.fresh=false;paintHost()});
    p.on('connection',c=>{if(H.peer===p)hostIncoming(c)});
    p.on('disconnected',()=>{if(H.peer!==p||H.left)return;H.net='off';paintHost();H.retryT=setTimeout(()=>{if(H.peer===p&&!p.destroyed&&p.disconnected){try{p.reconnect()}catch(e){}}},1500)});
    p.on('error',e=>{
      if(H.peer!==p||H.left)return;const t=e&&e.type;
      if(t==='peer-unavailable')return;
      if(t==='unavailable-id'){
        try{p.destroy()}catch(x){}
        if(H.fresh&&!H.N.g){H.code=rcode();return hostPeer()}
        if(++H.tries<30){H.net='busy';paintHost();H.retryT=setTimeout(hostPeer,3000)}else{H.net='fail';paintHost()}
        return;
      }
      H.net='off';paintHost();
      H.retryT=setTimeout(()=>{if(H.peer!==p||H.left)return;if(p.destroyed)hostPeer();else if(p.disconnected){try{p.reconnect()}catch(x){hostPeer()}}},3000);
    });
  }
  function hostIncoming(c){
    c.on('data',d=>{
      if(!alive||H.left||!d||typeof d!=='object')return;
      if(d.t==='hello'){
        const tk=String(d.tok||'').slice(0,40);
        if(!tk||(H.gtok&&tk!==H.gtok)){try{c.send({t:'full'})}catch(e){}setTimeout(()=>{try{c.close()}catch(e){}},800);return}
        if(d.p!==PROTO){try{c.send({t:'old'})}catch(e){}setTimeout(()=>{try{c.close()}catch(e){}},800);return}
        if(H.conn&&H.conn!==c){const old=H.conn;H.conn=null;try{old.close()}catch(e){}}
        H.conn=c;H.gtok=tk;H.last=Date.now();H.N.g={name:cleanName(d.name),av:cleanAv(d.av)};
        try{c.send({t:'welcome',p:PROTO,g:H.S.game})}catch(e){}
        if(!H.S.started){H.S.started=true;GM().start(H.S,H.N)}
        else if(H.S.waitNext&&!H.S.over){H.S.waitNext=false;GM().advance(H.S,H.N)}
        changed();return;
      }
      if(c!==H.conn)return;H.last=Date.now();
      if(d.t==='act'){if(!H.S.over&&GM().act(H.S,H.N,'g',d.m))changed()}
      else if(d.t==='again')again('g');
      else if(d.t==='bye'){H.conn=null;H.left=true;lsSet(HKEY,null);try{c.close()}catch(e){}ended(`${nn(H.N,'g')}이 대결에서 나갔어요.`)}
    });
    c.on('close',()=>{if(H&&H.conn===c){H.conn=null;if(alive&&!H.left)hostPush()}});
    c.on('error',()=>{if(H&&H.conn===c){H.conn=null;try{c.close()}catch(e){}if(alive&&!H.left)hostPush()}});
  }
  const guestOn=()=>!!(H&&H.conn&&H.conn.open);
  function changed(){
    clearTimeout(H.timer);
    if(H.S.nextAt&&!H.S.over){
      H.timer=setTimeout(()=>{
        if(!alive||H.left||!H.S.nextAt||H.S.over)return;
        H.S.nextAt=0;
        if(!guestOn()){H.S.waitNext=true;hostPush();return}
        GM().advance(H.S,H.N);changed();
      },Math.max(0,H.S.nextAt-Date.now()));
    }
    hostPush();
  }
  function again(w){
    if(!H.S.over)return;H.S.rematch[w]=true;
    if(H.S.rematch.h&&H.S.rematch.g){const S0=H.S;H.S=GAMES[S0.game].newGame(S0.set,OTH(S0.gameFirst));H.S.started=true;GM().start(H.S,H.N);log2(H.S,()=>['한 판 더','새 판을 시작했어요.'])}
    changed();
  }
  function viewOf(S,N,w,opOn){
    const g=GAMES[S.game],v=g.view(S,N,w),o=OTH(w);
    v.g=S.game;v.N={me:N[w].name,meAv:N[w].av,op:N[o].name,opAv:N[o].av,opOn};
    v.over=S.over;v.final=S.final?S.final[w]:'';v.summary=S.over?g.summary(S,N,w):'';
    v.rematch={me:S.rematch[w],op:S.rematch[o]};v.next=S.nextAt&&!S.over?Math.max(0,Math.ceil((S.nextAt-Date.now())/1000)):0;v.waitNext=S.waitNext;
    v.log=S.log.slice(0,40).map(x=>x[w]);
    return v;
  }
  function hostPush(){
    if(!alive||!H||H.left)return;
    if(H.N.g)lsSet(HKEY,{code:H.code,S:H.S,N:H.N,gtok:H.gtok,t:Date.now()});
    if(guestOn()){try{H.conn.send({t:'view',v:viewOf(H.S,H.N,'g',true)})}catch(e){}}
    if(!H.N.g){paintHost();return}
    render(viewOf(H.S,H.N,'h',guestOn()));
  }
  function paintHost(){
    if(!alive||mode!=='host')return;
    if(H.N.g&&H.S.started){render(viewOf(H.S,H.N,'h',guestOn()));return}
    const st={connecting:'방을 여는 중이에요…',on:'친구가 들어오길 기다리고 있어요',off:'인터넷 연결이 끊겨 다시 여는 중이에요…',busy:'이전 방을 정리하는 중이라 잠시 기다리고 있어요…',fail:'방을 다시 열지 못했어요. 나가서 새 방을 만들어 주세요.'}[H.net];
    const g=GAMES[H.S.game],opt=g.opts.map(o=>{const x=o.v.find(([v])=>v===H.S.set[o.k]);return x?`${o.l} ${x[1]}`:''}).filter(Boolean).join(' · ');
    screen(`${esc(g.title)} · 친구 기다리는 중`,`<p class="note">이 코드를 친구에게 보내 주세요. 친구는 지니어스 아케이드 첫 화면의 <b>친구와 대결 → 코드로 들어가기</b>에 넣으면 돼요.</p>
      <div class="code" aria-label="방 코드">${esc(H.code)}</div>
      <div class="row2"><button class="act" id="olCopy">코드 복사</button><button class="act go" id="olShare">링크 보내기</button></div>
      <div class="wait"><span class="dot"></span><span>${st}</span></div>
      ${opt?`<p class="note" style="text-align:center">${esc(opt)}</p>`:''}
      <p class="msg" id="olMsg" role="status"></p><button class="ghost wide" id="olCancel" style="margin-top:6px">방 닫기</button>`);
    $('olCopy').onclick=()=>copy(H.code,'코드를 복사했어요.');
    $('olShare').onclick=()=>share(H.code,g.title);
    $('olCancel').onclick=()=>{leaveRoom();lobby()};
  }
  function copy(t,ok){const m=()=>$('olMsg');
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(()=>{if(m())m().textContent=ok},()=>{if(m())m().textContent=`코드: ${t}`});else if(m())m().textContent=`코드: ${t}`}
  function share(code,title){
    const text=`지니어스 아케이드 ${title} 한판 붙자! 방 코드 ${code}`;
    if(navigator.share)navigator.share({title:'지니어스 아케이드',text,url:link(code)}).catch(()=>{});
    else copy(`${text} ${link(code)}`,'링크를 복사했어요. 친구에게 붙여 넣어 보내 주세요.');
  }

  /* ── 손님 ── */
  async function guestStart(code,tok){
    mode='guest';
    G={code,tok:tok||(()=>{const s=lsGet(GKEY);return s&&s.code===code?s.tok:rtok()})(),peer:null,conn:null,joined:false,on:false,left:false,last:0,retryT:null,failT:null,want:false};
    screen('들어가는 중',`<div class="code">${esc(code)}</div><div class="wait"><span class="dot"></span><span>방에 연결하고 있어요…</span></div><button class="ghost wide" id="olCancel" style="margin-top:10px">취소</button>`);
    $('olCancel').onclick=()=>{leaveRoom();lobby()};
    try{await loadPeer()}catch(e){if(alive)failNet();return}
    if(!alive||G.left)return;
    G.failT=setTimeout(()=>{if(alive&&G&&!G.joined&&!G.left){leaveRoom();lobby('방에 연결하지 못했어요. 코드를 확인하고, 친구 휴대폰에서 방이 열려 있는지 확인해 주세요.')}},25000);
    guestConnect();beatOn();
  }
  function guestPeer(){
    const p=new window.Peer(popts());G.peer=p;
    p.on('open',()=>{if(G.peer===p&&G.want)guestOpenConn()});
    p.on('disconnected',()=>{if(G.peer!==p||G.left)return;setTimeout(()=>{if(G.peer===p&&!p.destroyed&&p.disconnected){try{p.reconnect()}catch(e){}}},1500)});
    p.on('error',e=>{
      if(G.peer!==p||G.left)return;const t=e&&e.type;
      if(t==='peer-unavailable'){
        if(!G.joined){clearTimeout(G.failT);leaveRoom();lobby('그 코드의 방을 찾지 못했어요. 코드를 다시 확인해 주세요.');return}
        guestRetry();return;
      }
      if(t==='browser-incompatible'){leaveRoom();lobby('이 브라우저에서는 친구와 대결을 쓸 수 없어요. 크롬에서 열어 주세요.');return}
      if(p.destroyed)G.peer=null;
      guestRetry();
    });
  }
  function guestConnect(){
    if(!alive||!G||G.left)return;
    clearTimeout(G.retryT);G.want=true;
    try{
      if(!G.peer||G.peer.destroyed)return guestPeer();
      if(G.peer.disconnected){G.peer.reconnect();return}
      if(G.peer.open)guestOpenConn();
    }catch(e){guestRetry()}
  }
  function guestOpenConn(){
    if(!G||G.left)return;G.want=false;
    if(G.conn){const old=G.conn;G.conn=null;try{old.close()}catch(e){}}
    const c=G.peer.connect(PFX+G.code,COPT);G.conn=c;
    const t0=setTimeout(()=>{if(G&&G.conn===c&&!c.open){G.conn=null;try{c.close()}catch(e){}guestRetry()}},12000);
    c.on('open',()=>{clearTimeout(t0);if(G.conn!==c)return;G.last=Date.now();try{c.send({t:'hello',p:PROTO,tok:G.tok,name:myName(),av:myAv()})}catch(e){}});
    c.on('data',d=>{if(G.conn!==c||!d||typeof d!=='object')return;G.last=Date.now();guestData(d)});
    c.on('close',()=>{if(G&&G.conn===c)guestLost()});
    c.on('error',()=>{if(G&&G.conn===c)guestLost()});
  }
  function guestLost(){if(!G||G.left)return;G.conn=null;G.on=false;if(lastV)render(lastV);guestRetry()}
  function guestRetry(){if(!alive||!G||G.left)return;clearTimeout(G.retryT);G.retryT=setTimeout(guestConnect,3000)}
  function guestData(d){
    if(d.t==='welcome'){clearTimeout(G.failT);G.joined=true;G.on=true;lsSet(GKEY,{code:G.code,tok:G.tok,t:Date.now()});return}
    if(d.t==='view'&&d.v&&GAMES[d.v.g]&&d.v.N){G.on=true;lsSet(GKEY,{code:G.code,tok:G.tok,t:Date.now()});render(d.v);return}
    if(d.t==='full'){clearTimeout(G.failT);leaveRoom();lobby('이 방에서는 이미 다른 사람이 대결하고 있어요.');return}
    if(d.t==='old'){clearTimeout(G.failT);leaveRoom();lobby('친구와 앱 버전이 달라요. 두 사람 모두 앱을 껐다 켜서 새 버전으로 맞춘 뒤 다시 해 주세요.');return}
    if(d.t==='bye'){G.left=true;lsSet(GKEY,null);try{G.conn&&G.conn.close()}catch(e){}ended('방장이 대결을 끝내고 나갔어요.')}
  }

  /* ── 공통: 신호 확인, 나가기 ── */
  function beatOn(){
    if(beat)return;
    beat=setInterval(()=>{
      if(!alive)return;const now=Date.now();
      const x=mode==='host'?H:mode==='guest'?G:null;if(!x||x.left||!x.conn)return;
      if(x.conn.open){try{x.conn.send({t:'ping'})}catch(e){}}
      if(x.last&&now-x.last>14000){const c=x.conn;x.conn=null;try{c.close()}catch(e){}if(mode==='guest')guestLost();else hostPush()}
    },4000);
  }
  function onVis(){
    if(document.hidden||!alive)return;
    if(mode==='host'&&H&&!H.left&&H.peer){if(H.peer.destroyed)hostPeer();else if(H.peer.disconnected){try{H.peer.reconnect()}catch(e){hostPeer()}}}
    if(mode==='guest'&&G&&!G.left&&G.joined&&!(G.conn&&G.conn.open))guestConnect();
  }
  document.addEventListener('visibilitychange',onVis);
  function leaveRoom(){
    const x=mode==='host'?H:mode==='guest'?G:null;
    if(x&&!x.left){
      x.left=true;clearTimeout(x.retryT);clearTimeout(x.timer);clearTimeout(x.failT);
      if(x.conn&&x.conn.open){try{x.conn.send({t:'bye'})}catch(e){}}
      const p=x.peer;setTimeout(()=>{try{p&&p.destroy()}catch(e){}},400);
    }
    if(mode==='host')lsSet(HKEY,null);if(mode==='guest')lsSet(GKEY,null);
    mode='lobby';lastV=null;
  }
  function ended(msg){
    stopTick();lastV=null;mode='lobby';
    const x=H&&H.left?H:G;if(x){const p=x.peer;setTimeout(()=>{try{p&&p.destroy()}catch(e){}},400)}
    screen('대결 종료',`<p class="note" style="font-size:16px;color:var(--ink)">${esc(msg)}</p><div class="row2"><button class="act" id="olHub">아케이드로</button><button class="act go" id="olAgain">새 대결</button></div>`);
    $('olHub').onclick=()=>GA.hub();$('olAgain').onclick=()=>lobby();
  }

  /* ── 게임 화면 (틀은 공용, 가운데는 게임마다) ── */
  function stopTick(){if(tick){clearInterval(tick);tick=null}}
  function send(m){
    if(!lastV||lastV.over)return;
    if(mode==='host'){if(GM().act(H.S,H.N,'h',m))changed()}
    else if(G&&G.conn&&G.conn.open){try{G.conn.send({t:'act',m})}catch(e){}render(lastV,true)}
  }
  function render(v,local){
    if(!alive)return;lastV=v;const g=GAMES[v.g];
    if(built!==v.g){
      cssOnce('css-ol-'+v.g,g.css());
      root.innerHTML=`<div class="ol ${g.cls}">
        <div class="olbar" id="olBar"><i></i><span id="olBarT"></span><span class="code2" id="olBarC"></span></div>
        <div class="end" id="oEnd" hidden><h2 id="oEndT"></h2><p id="oEndP"></p><div class="row2"><button class="act" id="oQuit">나가기</button><button class="act go" id="oAgain">한 판 더</button></div><p class="note" id="oAgainN"></p></div>
        <div id="oGame"></div><p class="onext" id="oNext" hidden></p>
        <section style="margin-top:18px"><h3 style="margin:0 0 8px;font-size:18px">기록</h3><ul class="log" id="oLog"></ul></section></div>`;
      upd=g.build($('oGame'),send);built=v.g;
      $('oAgain').onclick=()=>{if(mode==='host')again('h');else if(G&&G.conn&&G.conn.open){try{G.conn.send({t:'again'})}catch(e){}$('oAgainN').textContent='친구에게 한 판 더 하자고 보냈어요.'}};
      $('oQuit').onclick=()=>GA.hub();
    }
    const iHost=mode==='host',on=iHost?v.N.opOn:!!(G&&G.on&&G.conn&&G.conn.open);
    $('olBar').classList.toggle('off',!on);
    $('olBarT').textContent=on?`${v.N.op}님과 연결됨`:iHost?`${v.N.op}님 연결이 끊겼어요. 돌아오길 기다리는 중…`:'방장과 연결이 끊겼어요. 다시 연결하는 중…';
    $('olBarC').textContent=`${g.title} · 방 ${iHost?H.code:G.code}`;
    const end=$('oEnd');end.hidden=!v.over;
    if(v.over){
      const f=v.final||'draw';$('oEndT').textContent=f==='win'?'승리':f==='lose'?'패배':'무승부';$('oEndT').className=f;
      $('oEndP').textContent=v.summary||'';
      $('oAgain').disabled=v.rematch.me||!on;
      $('oAgainN').textContent=v.rematch.me?`${v.N.op}님을 기다리고 있어요…`:v.rematch.op?`${v.N.op}님이 한 판 더 하자고 해요.`:'';
    }
    upd(v,{iHost,on,local:!!local});
    const nx=$('oNext');stopTick();
    if(v.waitNext&&!v.over){nx.hidden=false;nx.textContent=iHost?`${v.N.op}님이 돌아오면 이어서 진행해요.`:'방장이 돌아오면 이어서 진행해요.'}
    else if(v.next>0){let n=v.next;nx.hidden=false;nx.textContent=`다음 라운드까지 ${n}초`;tick=setInterval(()=>{n--;if(n<=0){stopTick();nx.textContent='다음 라운드를 준비하고 있어요…'}else nx.textContent=`다음 라운드까지 ${n}초`},1000)}
    else nx.hidden=true;
    const lg=$('oLog');lg.textContent='';
    (v.log&&v.log.length?v.log:[['','게임이 시작됐어요.']]).forEach(x=>{const li=document.createElement('li');if(x[0]){const b=document.createElement('b');b.textContent=x[0];li.append(b,' ')}li.append(String(x[1]||''));lg.appendChild(li)});
  }

  lobby();
  return ()=>{
    alive=false;stopTick();clearInterval(beat);document.removeEventListener('visibilitychange',onVis);
    if(H)clearTimeout(H.timer);
    if(mode==='host'||mode==='guest')leaveRoom();
  };
}

GA.online={
  games:Object.fromEntries(LIVE.map(k=>[k,GAMES[k]])),all:GAMES,
  open(pre){GA.runCustom('친구와 대결',root=>mount(root,pre))},
  pendingCode:null
};
try{
  const m=(location.hash.match(/room=([A-Za-z0-9]+)/)||location.search.match(/[?&]room=([A-Za-z0-9]+)/)||[])[1];
  if(m){GA.online.pendingCode=cleanCode(m);history.replaceState(null,'',location.pathname)}
}catch(e){}
}
