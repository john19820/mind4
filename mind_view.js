(function(){
if(window.__MIND_VIEW_RAN)return;window.__MIND_VIEW_RAN=1;
var D=document,W=window,de=D.getElementById('mv-data');if(!de)return;
var sv=D.getElementById('sv');
try{
var P=JSON.parse(de.textContent||de.innerText||'{}'),R=P.root;if(!R)return;
var S={p:!!P.isPres,l2:P.activeL2!==undefined?P.activeL2:null,l3:P.activeL3!==undefined?P.activeL3:null,c:(P.colors&&P.colors.length)?P.colors:['#1f77b4','#d62728','#2ca02c','#9467bd','#ff7f0e','#e377c2','#8c564b','#17becf']};
var NS='http://www.w3.org/2000/svg',F='-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif';
var PX=8,SV=5,BH=7,LS=20,MH=2,FS=16,BL=FS-1;
var st=D.createElement('style');
st.textContent='html,body{margin:0;padding:0;width:100%;height:100%;overflow:hidden;background:#fff;-webkit-text-size-adjust:100%!important;text-size-adjust:100%!important;font-family:'+F+'}#mv-w{position:fixed;top:0;left:0;right:0;bottom:0;overflow:hidden;user-select:none;-webkit-user-select:none;touch-action:none;cursor:grab;background:#fff}#mv-w:active{cursor:grabbing}#mv-s{width:100%;height:100%;display:block;shape-rendering:geometricPrecision;text-rendering:geometricPrecision;-webkit-font-smoothing:antialiased}.n{cursor:pointer}.l{fill:none;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}.u{stroke-width:1.6;stroke-linecap:round}.o{stroke-width:1.5}.h{fill:rgba(255,235,59,.45);stroke:rgba(250,204,21,.75);stroke-width:1}body.hs .sec{display:none!important}';
D.head.appendChild(st);
if(R._isSectionNumVisible===false)D.body.className='hs';
var wr=D.createElement('div');wr.id='mv-w';
var svg=mk('svg',{id:'mv-s',xmlns:NS}),mt=mk('text',{x:-99999,y:-99999,'font-family':F,'font-size':FS}),mg=mk('g',{style:'visibility:hidden;pointer-events:none'}),sc=mk('g');
mg.appendChild(mt);svg.appendChild(mg);svg.appendChild(sc);wr.appendChild(svg);D.body.appendChild(wr);
var md=D.createElement('div');
function mk(t,a){var e=D.createElementNS(NS,t);if(a)for(var k in a)e.setAttribute(k,''+a[k]);return e;}
function dec(s){md.innerHTML=s;return md.textContent||md.innerText||'';}
function cln(h){if(!h)return'';var s=(''+h).replace(/<span\s+class=["']?mm-ext-pad["']?[^>]*><\/span>/gi,'');if(R._isSectionNumVisible===false)s=s.replace(/<span\b[^>]*class=["']?[^"']*\bsec\b[^"']*["']?[^>]*>[\s\S]*?<\/span>/gi,'');return s.replace(/(?:⭐|[234]\uFE0F?\u20E3|[❷❸❹])+(\s*(?:<\/[^>]+>\s*)*)$/,'$1');}
function kids(n){return n?(n.children||n._children||[]):[];}
function l2s(r){return r?((r.children||[]).concat(r._children||[])):[];}
function fid(n,id){if(!n)return null;if(n._id===id)return n;var c=kids(n);for(var i=0;i<c.length;i++){var f=fid(c[i],id);if(f)return f;}return null;}
function col(n){if(!n)return'#212529';if(S.p&&n._branchCustomColorPres)return n._branchCustomColorPres;if(n._branchCustomColor)return n._branchCustomColor;if(n._branchColorIndex!=null)return S.c[Math.abs(~~n._branchColorIndex)%S.c.length];return'#212529';}
function hf(n,cp){if(!n)return false;if(cp?(n._foldPres||n._foldLeftPres||n._foldRightPres):(n._fold||n._foldLeft||n._foldRight))return true;var c=kids(n);for(var i=0;i<c.length;i++)if(hf(c[i],cp))return true;return false;}
function ep(){return!!(S.p&&hf(R,true));}
function nc(n,fn){return n?((!fn&&ep()&&n._contentPres!==undefined)?n._contentPres:(n.content||'')):'';}
function vo(n,u){return n?(+(u?n._vOffsetPres:n._vOffset)||0):0;}
function ex(n,u){return n?(+(u?n._extPres:n._extNormal)||0):0;}
function eh(n,d,u){var m=u?'_levelDistMapPres':'_levelDistMap',p=u?'_nodeLevelDistPres':'_nodeLevelDist',e=0;if(R[m]&&R[m][d]!==undefined)e+=+R[m][d]||0;if(n&&n[p]!==undefined)e+=+n[p]||0;return e*14;}
function al2(){if(S.l2===null)return null;var a=l2s(R);for(var i=0;i<a.length;i++)if(a[i]._id===S.l2)return a[i];return null;}
function lk2(){var x=al2();return(x&&x._lockChildren)?x:null;}
function ol2(){var a=l2s(R),r=[],l=[];for(var i=0;i<a.length;i++)(a[i]._isLeft?l:r).push(a[i]);return r.concat(l);}
function apL(){if(!S.p)return;var x=al2();if(!x||!x._lockChildren){S.l3=null;return;}var k=kids(x);if(!k.length){S.l3=null;return;}var v=0,i;for(i=0;i<k.length;i++)if(k[i]._id===S.l3){v=1;break;}var id=v?S.l3:null;S.l3=id;x._foldPres=false;for(i=0;i<k.length;i++)k[i]._foldPres=(k[i]._id!==id);}
function sL3(x,cid){var k=kids(x),v=0,i;for(i=0;i<k.length;i++)if(k[i]._id===cid){v=1;break;}var w=(cid!==null&&v)?cid:null;S.l3=w;if(w!==null)x._activeChildId=w;x._foldPres=false;for(i=0;i<k.length;i++)k[i]._foldPres=(k[i]._id!==w);}
function cL3(x){S.l3=null;x._foldPres=false;var k=kids(x);for(var i=0;i<k.length;i++)k[i]._foldPres=true;}
function aid(){if(!S.p)return null;var a=l2s(R);if(!a.length)return null;var i;if(S.l2!==null)for(i=0;i<a.length;i++)if(a[i]._id===S.l2&&a[i]._lockChildren)return a[i]._id;if(!hf(R,true))return null;var u=[];for(i=0;i<a.length;i++)if(!a[i]._foldPres)u.push(a[i]);if(S.l2!==null)for(i=0;i<a.length;i++)if(a[i]._id===S.l2&&!a[i]._foldPres&&(u.length===1||a.length===1))return S.l2;return(u.length===1&&a.length>1)?u[0]._id:null;}
function cw(c){var p=c.charCodeAt(0);if(c===' '||c==='i'||c==='l'||c==='I'||c==='.'||c===','||c===':'||c===';'||c==='!'||c==='\''||c==='|')return FS*.3;if(c==='f'||c==='j'||c==='r'||c==='t'||c==='('||c===')'||c==='['||c===']')return FS*.36;if(c==='M'||c==='W')return FS*.9;if(c==='m'||c==='w')return FS*.8;if(c>='0'&&c<='9')return FS*.58;if(c>='A'&&c<='Z')return FS*.68;if(c>='a'&&c<='z')return FS*.54;if(p<128)return FS*.55;if(c==='“'||c==='”'||c==='‘'||c==='’')return FS*.8;return FS*1.02;}
function mw(s,wt){var e=0,i;for(i=0;i<s.length;i++)e+=cw(s.charAt(i));if(wt>=600)e*=1.04;e=Math.ceil(e+2);if(!s)return 0;try{mt.setAttribute('font-weight',wt);mt.textContent=s;var q=mt.getComputedTextLength();if(q>1&&isFinite(q))return Math.ceil(Math.max(q+1,e*.9));}catch(z){}return e;}
function spL(h){var ps=h.split(/<br[^>]*>/i),st=[],out=[],i,j,m,tg,re=/<\/?([a-z][a-z0-9]*)\b[^>]*>/gi;for(i=0;i<ps.length;i++){var ln='',p=ps[i];for(j=0;j<st.length;j++)ln+=st[j][1];ln+=p;while((m=re.exec(p))){tg=m[1].toLowerCase();if(m[0].charAt(1)==='/'){for(j=st.length-1;j>=0;j--)if(st[j][0]===tg){st.splice(j,1);break;}}else if(m[0].slice(-2)!=='/>'&&!/^(img|hr|input|meta|link|wbr)$/.test(tg)){st.push([tg,m[0]]);}}for(j=st.length-1;j>=0;j--)ln+='</'+st[j][0]+'>';re.lastIndex=0;out.push(ln);}return out;}
function bld(n,d,L,u,ac,ia,au,il){
var na=ia||(ac!==null&&n._id===ac),nl=(d===1)?!!n._lockChildren:il,sp=(d===0)?true:(d===1?na:(d===2&&nl?(n._id===S.l3):na)),un=!S.p||au;
var ps=spL(cln(nc(n,un))),ls=[],pl=[],i;
for(i=0;i<ps.length;i++){ls.push(ps[i]);pl.push(dec(ps[i].replace(/<[^>]+>/g,'')));}if(!ls.length){ls=[''];pl=[''];}
var ep0=un?Math.max(0,ex(n,false)):(sp?Math.max(0,ex(n,true)):0),exP=ep0>0?ep0*14:0,wt=300,tw=0;
for(i=0;i<pl.length;i++){var w=mw(pl[i],wt)+exP;if(w>tw)tw=w;}
var h=Math.max(LS,ls.length*LS),ne=Math.min(0,ex(n,u)),rw=ne<0&&tw>0?Math.max(4,tw+ne*14):tw;
var nw=rw?Math.max(4,rw+PX*2-7):0,sh=Math.max(MH,BH+eh(n,d,u));
var fd=d===0?(u?(L?!!n._foldLeftPres:!!n._foldRightPres):(L?!!n._foldLeft:!!n._foldRight)):(u?!!n._foldPres:!!n._fold);
var sk=n.children||[],vk=[];
if(!fd&&sk.length)for(i=0;i<sk.length;i++){var ch=sk[i];if(d===0&&(L?!ch._isLeft:!!ch._isLeft))continue;vk.push(bld(ch,d+1,L,u,ac,na,au,nl));}
return{n:n,d:d,L:L,ls:ls,wt:wt,tw:tw,w:nw,h:h,sh:sh,fd:fd,hk:(d>0&&!!sk.length),k:vk,t:0,b:0,y:0,ry:0,ax:0,ay:0,c:(d===0?'#212529':col(n))};
}
var cu=false;
function lay(t,xo){
var xe=xo+t.w+t.sh,i,j,q;
if(!t.k.length){t.t=[[xo,xe,-t.h/2]];t.b=[[xo,xe,t.h/2]];return;}
for(i=0;i<t.k.length;i++)lay(t.k[i],xe);
var k0=t.k[0];k0.y=0;var aT=[],aB=[];
for(i=0;i<k0.t.length;i++)aT.push([k0.t[i][0],k0.t[i][1],k0.t[i][2]]);
for(i=0;i<k0.b.length;i++)aB.push([k0.b[i][0],k0.b[i][1],k0.b[i][2]]);
for(i=1;i<t.k.length;i++){
var c=t.k[i],rq=-1e9;
for(j=0;j<aB.length;j++){var bs=aB[j];for(q=0;q<c.t.length;q++){var ts=c.t[q];if(Math.max(bs[0],ts[0])<Math.min(bs[1],ts[1])-.1){var s=(bs[2]+SV*2)-ts[2];if(s>rq)rq=s;}}}
var pv=t.k[i-1],ms=(pv.y+pv.h/2+SV)+c.h/2;if(ms>rq)rq=ms;if(rq===-1e9)rq=pv.y+SV*2;c.y=rq;
for(j=0;j<c.t.length;j++)aT.push([c.t[j][0],c.t[j][1],c.t[j][2]+rq]);
for(j=0;j<c.b.length;j++)aB.push([c.b[j][0],c.b[j][1],c.b[j][2]+rq]);
}
var md0=(k0.y+t.k[t.k.length-1].y)/2,v0=vo(t.n,cu)*LS;
t.t=[[xo,xe,-t.h/2]];t.b=[[xo,xe,t.h/2]];
for(i=0;i<t.k.length;i++)t.k[i].ry=t.k[i].y-md0+v0;
for(i=0;i<aT.length;i++)t.t.push([aT[i][0],aT[i][1],aT[i][2]-md0+v0]);
for(i=0;i<aB.length;i++)t.b.push([aB[i][0],aB[i][1],aB[i][2]-md0+v0]);
}
function pos(t,cy,bx,dr){t.ay=cy-t.h/2;t.ax=bx;var nx=bx+dr*(t.w+t.sh);for(var i=0;i<t.k.length;i++)pos(t.k[i],cy+t.k[i].ry,nx,dr);}
var V={x:0,y:0,k:1},B=null;
function av(){sc.setAttribute('transform','translate('+V.x+','+V.y+') scale('+V.k+')');}
function fit(){
if(!B)return;var bw=B.x1-B.x0,bh=B.y1-B.y0;if(!(bw>0&&bh>0))return;
var vw=(W.visualViewport&&W.visualViewport.width)||wr.clientWidth||W.innerWidth||390;
var vh=(W.visualViewport&&W.visualViewport.height)||wr.clientHeight||W.innerHeight||700;
var pd=Math.min(30,Math.max(12,Math.round(Math.min(vw,vh)*.03))),k=Math.min((vw-pd*2)/bw,(vh-pd*2)/bh);
V.k=k;V.x=(vw-bw*k)/2-B.x0*k;V.y=(vh-bh*k)/2-B.y0*k;av();
}
function clk(e,t){
if(e&&e.stopPropagation)e.stopPropagation();
var lv=fid(R,t.n._id);if(!lv)return;
if(t.d===0){tog();return;}
if(t.d===1){fl2(lv._id);return;}
if(t.d===2&&S.p){var lk=lk2();if(lk){var kk=kids(lk);for(var i=0;i<kk.length;i++)if(kk[i]._id===lv._id){sL3(lk,lv._id);ren(1);return;}}}
if(lv.children&&lv.children.length){if(S.p)lv._foldPres=!lv._foldPres;else lv._fold=!lv._fold;ren(1);}
}
function dL(t,g){var dr=t.L?-1:1,sx=t.ax+dr*t.w,sy=t.ay+t.h;for(var i=0;i<t.k.length;i++){var c=t.k[i],tx=c.ax+dr*7,ty=c.ay+c.h,mx=(sx+tx)*.5;g.appendChild(mk('path',{'class':'l',d:'M'+sx+','+sy+'C'+mx+','+sy+' '+mx+','+ty+' '+tx+','+ty,stroke:c.c}));dL(c,g);}}
function rLn(pe,h){var tm=D.createElement('div');tm.innerHTML=h;function wk(nd,p,s){for(var i=0;i<nd.childNodes.length;i++){var c=nd.childNodes[i];if(c.nodeType===3){if(!c.nodeValue)continue;var t=mk('tspan');if(s.b)t.setAttribute('font-weight','700');if(s.i)t.setAttribute('font-style','italic');if(s.u)t.setAttribute('text-decoration','underline');if(s.cl)t.setAttribute('fill',s.cl);t.textContent=c.nodeValue;p.appendChild(t);}else if(c.nodeType===1){var tg=c.tagName.toLowerCase(),ns={b:s.b,i:s.i,u:s.u,cl:s.cl};if(tg==='b'||tg==='strong')ns.b=1;if(tg==='i'||tg==='em')ns.i=1;if(tg==='u')ns.u=1;if(c.style){if(c.style.color)ns.cl=c.style.color;if(/bold|[6-9]00/i.test(c.style.fontWeight))ns.b=1;if(/italic/i.test(c.style.fontStyle))ns.i=1;if(/underline/i.test(c.style.textDecoration))ns.u=1;}if(tg==='a'){ns.cl='#00008b';ns.u=1;ns.b=1;var u=c.getAttribute('href')||'#',a=mk('a',{href:u,target:'_blank'});try{a.setAttributeNS('http://www.w3.org/1999/xlink','xlink:href',u);}catch(z){}a.addEventListener('click',function(ev){ev.stopPropagation();});wk(c,a,ns);if(a.childNodes.length)p.appendChild(a);}else wk(c,p,ns);}}}wk(tm,pe,{b:0,i:0,u:0,cl:''});}
function dN(t,g,b){
if(!(t.L&&t.d===0)){
var dr=t.L?-1:1,gn=mk('g',{'class':'n'}),ac=S.p&&((S.l3!==null&&t.n._id===S.l3)||(S.l3===null&&S.l2!==null&&t.n._id===S.l2));
var xs=t.d===0?t.ax-1:t.ax+dr*7,xe=t.ax+dr*(t.w+(t.hk?0:2)),ly=t.ay+t.h,tx=t.L?t.ax-PX:t.ax+PX,fy=t.ay+BL;
if(ac)gn.appendChild(mk('rect',{'class':'h',x:t.L?tx-t.tw-4:tx-4,y:t.ay-1,width:Math.max(8,t.tw+8),height:t.h+2,rx:4,ry:4}));
gn.appendChild(mk('line',{'class':'u',x1:xs,y1:ly,x2:xe,y2:ly,stroke:t.c}));
if(t.hk)gn.appendChild(mk('circle',{'class':'o',cx:t.ax+dr*t.w,cy:ly,r:2.6,stroke:t.c,fill:t.fd?t.c:'#fff'}));
gn.appendChild(mk('rect',{x:t.L?tx-t.tw-6:xs-2,y:t.ay-3,width:Math.max(20,Math.abs(xe-xs)+8,t.tw+12),height:t.h+6,fill:'transparent'}));
var te=mk('text',{x:tx,y:fy,'text-anchor':t.L?'end':'start','font-family':F,'font-size':FS,'font-weight':t.wt,fill:'#212529'});
for(var i=0;i<t.ls.length;i++){var ts=mk('tspan',{x:tx});if(i)ts.setAttribute('dy',LS);else ts.setAttribute('y',fy);rLn(ts,t.ls[i]);te.appendChild(ts);}
gn.appendChild(te);
(function(o){gn.addEventListener('click',function(e){clk(e,o);});})(t);
g.appendChild(gn);
var x0=t.L?Math.min(tx-t.tw-4,xe-4):Math.min(xs,tx-4),x1=t.L?Math.max(xs,t.ax):Math.max(xe+4,tx+t.tw+4);
if(x0<b.x0)b.x0=x0;if(x1>b.x1)b.x1=x1;if(t.ay-3<b.y0)b.y0=t.ay-3;if(ly+3>b.y1)b.y1=ly+3;
}
for(var j=0;j<t.k.length;j++)dN(t.k[j],g,b);
}
function ren(sf){
apL();var au=!hf(R,true),u=S.p&&!au;cu=u;var ac=aid();
var rT=bld(R,0,false,u,ac,false,au,false),lT=bld(R,0,true,u,ac,false,au,false);
lay(rT,0);lT.w=0;lay(lT,0);pos(rT,0,0,1);pos(lT,0,0,-1);
while(sc.firstChild)sc.removeChild(sc.firstChild);
var lg=mk('g'),ng=mk('g');sc.appendChild(lg);sc.appendChild(ng);
var b={x0:1e9,x1:-1e9,y0:1e9,y1:-1e9};
dL(rT,lg);if(lT.k.length)dL(lT,lg);dN(rT,ng,b);if(lT.k.length)dN(lT,ng,b);
B=b.x0<1e8?b:null;if(sf)fit();else av();
}
function tog(){S.p=!S.p;var a=ol2(),i;for(i=0;i<a.length;i++)a[i]._foldPres=S.p;if(!S.p){R._foldLeftPres=false;R._foldRightPres=false;}S.l2=null;S.l3=null;ren(1);}
function fl2(id){S.p=true;var a=ol2(),t=null,i;for(i=0;i<a.length;i++){a[i]._foldPres=true;if(a[i]._id===id)t=a[i];}S.l3=null;if(t){S.l2=t._id;if(t._lockChildren)sL3(t,t._activeChildId!==undefined?t._activeChildId:null);if(t._isLeft)R._foldLeftPres=false;else R._foldRightPres=false;t._foldPres=false;}else S.l2=null;ren(1);}
var dg=null,ts0=null;
function td(a){var x=a[0].clientX-a[1].clientX,y=a[0].clientY-a[1].clientY;return Math.sqrt(x*x+y*y)||1;}
wr.addEventListener('mousedown',function(e){if(!e.button)dg={sx:e.clientX,sy:e.clientY,vx:V.x,vy:V.y};});
W.addEventListener('mousemove',function(e){if(!dg)return;V.x=dg.vx+e.clientX-dg.sx;V.y=dg.vy+e.clientY-dg.sy;av();});
W.addEventListener('mouseup',function(){dg=null;});
wr.addEventListener('wheel',function(e){e.preventDefault();var f=e.deltaY<0?1.12:1/1.12,nk=Math.max(.05,Math.min(20,V.k*f)),r=nk/V.k;V.x=e.clientX-(e.clientX-V.x)*r;V.y=e.clientY-(e.clientY-V.y)*r;V.k=nk;av();},{passive:false});
wr.addEventListener('touchstart',function(e){if(e.touches.length===1)ts0={m:1,sx:e.touches[0].clientX,sy:e.touches[0].clientY,vx:V.x,vy:V.y};else if(e.touches.length===2)ts0={m:2,d:td(e.touches),cx:(e.touches[0].clientX+e.touches[1].clientX)/2,cy:(e.touches[0].clientY+e.touches[1].clientY)/2,vk:V.k,vx:V.x,vy:V.y};},{passive:true});
wr.addEventListener('touchmove',function(e){if(!ts0)return;e.preventDefault();if(ts0.m===1&&e.touches.length===1){V.x=ts0.vx+e.touches[0].clientX-ts0.sx;V.y=ts0.vy+e.touches[0].clientY-ts0.sy;av();}else if(ts0.m===2&&e.touches.length===2){var nk=Math.max(.05,Math.min(20,ts0.vk*td(e.touches)/ts0.d)),nx=(e.touches[0].clientX+e.touches[1].clientX)/2,ny=(e.touches[0].clientY+e.touches[1].clientY)/2,r=nk/ts0.vk;V.x=nx-(ts0.cx-ts0.vx)*r;V.y=ny-(ts0.cy-ts0.vy)*r;V.k=nk;av();}},{passive:false});
wr.addEventListener('touchend',function(e){if(e.touches.length===1)ts0={m:1,sx:e.touches[0].clientX,sy:e.touches[0].clientY,vx:V.x,vy:V.y};else if(!e.touches.length)ts0=null;},{passive:true});
W.addEventListener('keydown',function(e){
if(e.key==='Enter'||e.code==='NumpadEnter'){e.preventDefault();fit();return;}
var n=-1;if(e.key>='0'&&e.key<='9')n=+e.key;else if(e.code&&e.code.indexOf('Numpad')===0&&e.code.length===7)n=+e.code.charAt(6);
if(n===0){e.preventDefault();tog();return;}
if(n>=1&&n<=9){e.preventDefault();var a=ol2();fl2(a[n-1]?a[n-1]._id:null);return;}
if(e.key==='ArrowLeft'){e.preventDefault();if(!S.p)return;var l=lk2();if(l&&S.l3!==null){l._activeChildId=S.l3;cL3(l);ren(1);}return;}
if(e.key==='ArrowRight'){e.preventDefault();if(!S.p)return;var q=lk2();if(q&&S.l3===null){var ks=kids(q),ki=null;if(q._activeChildId!==undefined)for(var i=0;i<ks.length;i++)if(ks[i]._id===q._activeChildId){ki=q._activeChildId;break;}if(ki===null&&ks[0])ki=ks[0]._id;if(ki!==null){sL3(q,ki);ren(1);}}return;}
if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();var dr=e.key==='ArrowDown'?1:-1;if(!S.p)S.p=true;var u=lk2();if(u&&S.l3!==null){var ku=kids(u),iu=-1;for(var j=0;j<ku.length;j++)if(ku[j]._id===S.l3){iu=j;break;}if(iu>=0&&ku.length){sL3(u,ku[(iu+dr+ku.length)%ku.length]._id);ren(1);return;}}var al=ol2();if(!al.length)return;var idx=-1;for(var z=0;z<al.length;z++)if(al[z]._id===S.l2){idx=z;break;}fl2(al[idx<0?(dr>0?0:al.length-1):((idx+dr+al.length)%al.length)]._id);}
});
W.addEventListener('resize',fit);W.addEventListener('orientationchange',function(){setTimeout(fit,150);});
if(W.visualViewport&&W.visualViewport.addEventListener)W.visualViewport.addEventListener('resize',fit);
if(D.fonts&&D.fonts.ready)D.fonts.ready.then(function(){ren(1);});
ren(1);if(sv)sv.style.display='none';setTimeout(fit,120);
}catch(e){if(sv)sv.style.display='block';}
})();
