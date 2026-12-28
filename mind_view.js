(function(){
  if(window.__MIND_VIEW_RAN)return;
  window.__MIND_VIEW_RAN=!0;

  const dataEl=document.getElementById('mv-data');
  if(!dataEl)return;
  let payload;
  try{payload=JSON.parse(dataEl.textContent||'{}');}catch(e){return;}
  const rootData=payload.root;
  if(!rootData)return;

  const state={
    isPres:!!payload.isPres,
    activeL2:payload.activeL2!==undefined?payload.activeL2:null,
    activeL3:payload.activeL3!==undefined?payload.activeL3:null,
    colors:Array.isArray(payload.colors)&&payload.colors.length?payload.colors:['#1f77b4','#d62728','#2ca02c','#9467bd','#ff7f0e','#e377c2','#8c564b','#17becf']
  };

  // Match mind.js exact visual CSS (minimal subset: layout, node highlight, links, cursor)
  const style=document.createElement('style');
  style.textContent=`
    html,body{margin:0;padding:0;width:100vw;height:100vh;overflow:hidden;background:#ffffff;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif;}
    #mv-wrap{width:100vw;height:100vh;position:absolute;top:0;left:0;overflow:hidden;user-select:none;-webkit-user-select:none;cursor:grab;background:#ffffff;}
    #mv-wrap:active{cursor:grabbing;}
    #mv-svg,#mv-svg-left{width:100%;height:100%;position:absolute;top:0;left:0;}
    #mv-svg{z-index:2;}
    #mv-svg-left{z-index:1;pointer-events:none;}
    #mv-svg-left *{pointer-events:auto;}
    #mv-svg-left .markmap-node>circle{transform:scaleX(-1) scale(0.8);transform-origin:center;transform-box:fill-box;}
    .markmap-node circle{r:3.2px !important;transform:scale(0.8);transform-origin:center;transform-box:fill-box;}
    .markmap-node{cursor:pointer;}
    .markmap-node a{color:#00008b;font-weight:bold;text-decoration:underline;cursor:pointer;}
    .active-presentation-node foreignObject{background:rgba(255,235,59,0.4)!important;border-radius:4px!important;box-shadow:0 0 0 4px rgba(255,235,59,0.4),0 4px 12px rgba(0,0,0,0.15)!important;}
    .active-presentation-node rect,.active-presentation-node>text:not(.mm-page-float-badge){display:none!important;}
    body.hide-sec .sec{display:none!important;}
  `;
  document.head.appendChild(style);
  if(rootData._isSectionNumVisible===!1)document.body.classList.add('hide-sec');

  const wrap=document.createElement('div');
  wrap.id='mv-wrap';
  wrap.innerHTML='<svg id="mv-svg"></svg><svg id="mv-svg-left"></svg>';
  document.body.appendChild(wrap);
  const svgEl=document.getElementById('mv-svg');
  const svgLeftEl=document.getElementById('mv-svg-left');

  const loadScript=(src)=>new Promise((res)=>{
    const s=document.createElement('script');
    s.src=src;s.async=!0;
    s.onload=()=>res(!0);
    s.onerror=()=>res(!1);
    document.head.appendChild(s);
  });

  const stripBadge=(h)=>h?h.replace(/(?:⭐|[234]\uFE0F?\u20E3|[❷❸❹])+(\s*(?:<\/[^>]+>\s*)*)$/,'$1'):'';
  const cleanExtPad=(h)=>h?h.replace(/<span\s+class=["']?mm-ext-pad["']?[^>]*><\/span>/gi,''):'';
  const clone=(o)=>JSON.parse(JSON.stringify(o));

  const getL2List=(r)=>r?((r.children||[]).concat(r._children||[])):[];
  const getActiveL2=(r)=>state.activeL2!==null?getL2List(r).find(c=>c._id===state.activeL2)||null:null;
  const getLockedActiveL2=(r)=>{const l2=getActiveL2(r);return(l2&&l2._lockChildren)?l2:null;};
  const getLockedKids=(l2)=>l2?(l2.children||l2._children||[]):[];

  const hasAnyFold=(n,checkPres)=>{
    if(!n)return!1;
    if(checkPres?(n._foldPres||n._foldLeftPres||n._foldRightPres):(n._fold||n._foldLeft||n._foldRight))return!0;
    const ch=n.children||n._children;
    if(ch)for(let i=0;i<ch.length;i++)if(hasAnyFold(ch[i],checkPres))return!0;
    return!1;
  };
  const isEffPres=()=>!!(state.isPres&&hasAnyFold(rootData,!0));
  const getNodeContent=(n,forceNormal)=>!n?'':((!forceNormal&&isEffPres()&&n._contentPres!==undefined)?n._contentPres:(n.content||''));
  const getVOff=(n,usePres)=>Number(usePres?n._vOffsetPres:n._vOffset)||0;
  const getExtraSpH=(n,d,usePres)=>{
    const mp=usePres?'_levelDistMapPres':'_levelDistMap';
    const np=usePres?'_nodeLevelDistPres':'_nodeLevelDist';
    let e=0;
    if(rootData[mp]&&rootData[mp][d]!==undefined)e+=Number(rootData[mp][d])||0;
    if(n&&n[np]!==undefined)e+=Number(n[np])||0;
    return e*14;
  };
  const findById=(n,id)=>{
    if(!n)return null;
    if(n._id===id)return n;
    const ch=n.children||n._children;
    if(ch)for(let i=0;i<ch.length;i++){const f=findById(ch[i],id);if(f)return f;}
    return null;
  };

  const applyLockedState=()=>{
    if(!state.isPres)return;
    const l2=getActiveL2(rootData);
    if(!l2||!l2._lockChildren){state.activeL3=null;return;}
    const kids=getLockedKids(l2);
    if(!kids.length){state.activeL3=null;return;}
    const vid=(state.activeL3!==null&&kids.some(c=>c._id===state.activeL3))?state.activeL3:null;
    state.activeL3=vid;
    l2._foldPres=!1;
    kids.forEach(c=>{c._foldPres=(c._id!==vid);});
  };
  const setActiveLockedChild=(l2,cid)=>{
    const kids=getLockedKids(l2);
    const want=(cid!==null&&kids.some(c=>c._id===cid))?cid:null;
    state.activeL3=want;
    if(want!==null)l2._activeChildId=want;
    l2._foldPres=!1;
    kids.forEach(c=>{c._foldPres=(c._id!==want);});
  };
  const collapseLockedKids=(l2)=>{
    state.activeL3=null;
    l2._foldPres=!1;
    getLockedKids(l2).forEach(c=>{c._foldPres=!0;});
  };
  const getActivePresBranchId=()=>{
    if(!state.isPres)return null;
    const all=getL2List(rootData);
    if(!all.length)return null;
    if(state.activeL2!==null){
      const lk=all.find(c=>c._id===state.activeL2&&c._lockChildren);
      if(lk)return lk._id;
    }
    if(!hasAnyFold(rootData,!0))return null;
    const unf=all.filter(c=>!c._foldPres);
    if(state.activeL2!==null){
      const a=all.find(c=>c._id===state.activeL2);
      if(a&&!a._foldPres&&(unf.length===1||all.length===1))return state.activeL2;
    }
    if(unf.length===1&&all.length>1)return unf[0]._id;
    return null;
  };

  const applyFold=(node,isLeft,usePres,isRoot)=>{
    if(!node)return;
    const f=isRoot?(usePres?(isLeft?!!node._foldLeftPres:!!node._foldRightPres):(isLeft?!!node._foldLeft:!!node._foldRight)):(usePres?!!node._foldPres:!!node._fold);
    node.payload=Object.assign({},node.payload,{fold:f?1:0});
    if(node.children)node.children.forEach(c=>applyFold(c,isLeft,usePres,!1));
  };

  const injectPad=(node,activeId,inAct,isAllUnf,depth,inLocked)=>{
    if(!node)return;
    const nowAct=inAct||(activeId!==null&&node._id===activeId);
    const nowLock=(depth===1)?!!node._lockChildren:inLocked;
    const showPres=(depth===0)?!0:(depth===1?nowAct:(depth===2&&nowLock?(node._id===state.activeL3):nowAct));
    if(node.content!==undefined||node._contentPres!==undefined){
      const useNorm=!state.isPres||isAllUnf;
      const base=stripBadge(cleanExtPad(getNodeContent(node,useNorm)));
      const ext=useNorm?Math.max(0,Number(node._extNormal)||0):(showPres?Math.max(0,Number(node._extPres)||0):0);
      if(ext>0){
        const pad=`<span class="mm-ext-pad" style="display:inline-block;width:${ext*14}px;height:1px;pointer-events:none;"></span>`;
        const parts=base.split(/(<br[^>]*>)/i);
        for(let i=0;i<parts.length;i+=2)parts[i]+=pad;
        node.content=parts.join('');
      }else{
        node.content=base;
      }
    }
    if(node.children)node.children.forEach(c=>injectPad(c,activeId,nowAct,isAllUnf,depth+1,nowLock));
  };

  const start=async()=>{
    if(!window.d3||!window.markmap)return;
    const {d3}=window;
    const {Markmap}=window.markmap;
    const colorScale=d3.scaleOrdinal(state.colors);

    // Exact customColorFn from mind.js (uses _branchColorIndex / _branchCustomColor)
    const customColorFn=(node)=>{
      const data=node.data||node;
      if(data._branchCustomColor)return data._branchCustomColor;
      if(data._branchColorIndex!==undefined&&data._branchColorIndex!==null)return colorScale(data._branchColorIndex);
      return'#212529';
    };

    const opts={duration:0,spacingHorizontal:7,zoom:!1,pan:!1,autoFit:!1,color:customColorFn};
    const mmR=Markmap.create(svgEl,opts);
    const mmL=Markmap.create(svgLeftEl,opts);

    const getLeftShift=()=>{
      const nodes=svgEl.querySelectorAll('g.markmap-node');
      for(let i=0;i<nodes.length;i++){
        const d=d3.select(nodes[i]).datum();
        if(d&&d.depth===0)return d.y||0;
      }
      return 0;
    };

    // Exact applyCustomLayout math from mind.js (lines, circles, foreignObject, horizontal bezier links)
    const applyCustomLayout=(mmInst,targetSvg,isLeft,usePres)=>{
      const mmOpts=mmInst.options||{};
      const baseSpH=mmOpts.spacingHorizontal||7;
      const spV=mmOpts.spacingVertical||5;
      const padX=mmOpts.paddingX||8;
      const LINE_STEP=20;
      const nodeEls=targetSvg.querySelectorAll('g.markmap-node');
      if(!nodeEls.length){targetSvg._mvVisNodes=[];return;}
      let rootNode=null;
      nodeEls.forEach(el=>{
        const d=d3.select(el).datum();
        if(d&&d.depth===0)rootNode=d;
      });
      if(!rootNode)return;

      const sizeMap=new Map();
      nodeEls.forEach(el=>{
        const d=d3.select(el).datum();
        if(!d||!d.data)return;
        const fo=el.querySelector('foreignObject');
        const w=fo?(parseFloat(fo.getAttribute('width'))||0):0;
        const h=fo?(parseFloat(fo.getAttribute('height'))||20):20;
        sizeMap.set(d.data._id,[w,h]);
      });

      const layoutSub=(dNode,xOffset)=>{
        const sz=sizeMap.get(dNode.data._id)||[0,20];
        const w=sz[0],h=sz[1];
        const localSpH=Math.max(2,baseSpH+getExtraSpH(dNode.data,dNode.depth,usePres));
        const nw=w?Math.max(4,w+padX*2-7):0;
        const xEnd=xOffset+nw+localSpH;
        dNode._w=nw;dNode._h=h;dNode._spH=localSpH;
        const folded=dNode.data&&dNode.data.payload&&dNode.data.payload.fold;
        const kids=(!folded&&dNode.children&&dNode.children.length)?dNode.children:null;
        if(!kids){
          dNode._top=[[xOffset,xEnd,-h/2]];
          dNode._bot=[[xOffset,xEnd,h/2]];
          return;
        }
        kids.forEach(c=>layoutSub(c,xEnd));
        kids[0]._y=0;
        let accT=kids[0]._top.map(s=>[s[0],s[1],s[2]]);
        let accB=kids[0]._bot.map(s=>[s[0],s[1],s[2]]);
        for(let i=1;i<kids.length;i++){
          const ch=kids[i];
          let req=-Infinity;
          for(let b of accB){
            for(let t of ch._top){
              if(Math.max(b[0],t[0])<Math.min(b[1],t[1])-0.1){
                const sh=(b[2]+spV*2)-t[2];
                if(sh>req)req=sh;
              }
            }
          }
          const prev=kids[i-1];
          const minS=(prev._y+prev._h/2+spV)-(-ch._h/2);
          if(minS>req)req=minS;
          if(req===-Infinity)req=prev._y+spV;
          ch._y=req;
          ch._top.forEach(s=>accT.push([s[0],s[1],s[2]+req]));
          ch._bot.forEach(s=>accB.push([s[0],s[1],s[2]+req]));
        }
        const mid=(kids[0]._y+kids[kids.length-1]._y)/2;
        const childVOff=getVOff(dNode.data,usePres)*LINE_STEP;
        dNode._top=[[xOffset,xEnd,-h/2]];
        dNode._bot=[[xOffset,xEnd,h/2]];
        kids.forEach(c=>{c._relY=c._y-mid+childVOff;});
        accT.forEach(s=>dNode._top.push([s[0],s[1],s[2]-mid+childVOff]));
        accB.forEach(s=>dNode._bot.push([s[0],s[1],s[2]-mid+childVOff]));
      };
      layoutSub(rootNode,0);

      const visIds=new Set();
      const assign=(dNode,ay,ax)=>{
        dNode.x=ay;dNode.y=ax;
        const folded=dNode.data&&dNode.data.payload&&dNode.data.payload.fold;
        const hasKids=!folded&&dNode.children&&dNode.children.length;
        if(!(isLeft&&dNode.depth===0))visIds.add(dNode.data._id);
        if(hasKids){
          const nextX=ax+dNode._w+dNode._spH;
          dNode.children.forEach(c=>assign(c,ay+c._relY,nextX));
        }
      };
      assign(rootNode,0,0);
      const visNodes=[];
      nodeEls.forEach(el=>{
        const d=d3.select(el).datum();
        if(d&&d.data&&visIds.has(d.data._id))visNodes.push(el);
      });
      targetSvg._mvVisNodes=visNodes;

      nodeEls.forEach(node=>{
        const d=d3.select(node).datum();
        if(!d)return;
        node.setAttribute('transform',`translate(${d.y},${d.x})`);
        const line=node.querySelector('line');
        const circle=node.querySelector('circle');
        let lineY=d._h;
        if(line){
          const origY1=parseFloat(line.getAttribute('y1'));
          if(!isNaN(origY1))lineY=origY1;
          line.setAttribute('x1',d.depth>0?'7':'-1');
          line.setAttribute('x2',String(d._w+(circle?0:2)));
        }
        if(circle){
          const origCy=parseFloat(circle.getAttribute('cy'));
          if(!isNaN(origCy))lineY=origCy;
          circle.setAttribute('cx',String(d._w));
        }
        d._lineY=lineY;
        const fo=node.querySelector('foreignObject');
        if(d.depth===0&&isLeft){
          if(fo)fo.style.setProperty('display','none','important');
          if(line)line.style.setProperty('display','none','important');
        }else if(fo){
          fo.setAttribute('x',String(padX));
          fo.setAttribute('y','0');
          if(isLeft){
            fo.style.setProperty('transform','scaleX(-1) translateX(-100%)','important');
            fo.style.setProperty('transform-origin','0 0','important');
            fo.style.setProperty('transform-box','fill-box','important');
          }else{
            fo.style.removeProperty('transform');
          }
        }
      });

      const linkGen=d3.linkHorizontal();
      targetSvg.querySelectorAll('path.markmap-link').forEach(path=>{
        const d=d3.select(path).datum();
        if(!d||!d.source||!d.target)return;
        const sx=d.source.y+d.source._w;
        const sy=d.source.x+(d.source._lineY!==undefined?d.source._lineY:d.source._h);
        const tx=d.target.y+7;
        const ty=d.target.x+(d.target._lineY!==undefined?d.target._lineY:d.target._h);
        path.setAttribute('d',linkGen({source:[sx,sy],target:[tx,ty]}));
      });
    };

    const drawHighlights=()=>{
      [svgEl,svgLeftEl].forEach(svg=>{
        svg.querySelectorAll('g.markmap-node').forEach(el=>{
          const d=d3.select(el).datum();
          const isAct=state.isPres&&d&&d.data&&(
            (state.activeL3!==null&&d.data._id===state.activeL3)||
            (state.activeL3===null&&state.activeL2!==null&&d.data._id===state.activeL2)
          );
          el.classList.toggle('active-presentation-node',!!isAct);
        });
      });
    };

    let curTransform=d3.zoomIdentity;
    const applyTransform=(t)=>{
      curTransform=t;
      const gR=svgEl.querySelector('g');
      const gL=svgLeftEl.querySelector('g');
      if(gR)gR.setAttribute('transform',`translate(${t.x},${t.y}) scale(${t.k})`);
      if(gL){
        const ls=getLeftShift();
        gL.setAttribute('transform',`translate(${t.x+ls*t.k},${t.y}) scale(${-t.k},${t.k})`);
      }
    };
    const zoom=d3.zoom().scaleExtent([0.05,20]).on('zoom',(e)=>applyTransform(e.transform));
    d3.select(wrap).call(zoom);

    const fit=()=>{
      const t=curTransform;
      const tk=t.k>0?t.k:1;
      const wr=wrap.getBoundingClientRect();
      let minX=Infinity,maxX=-Infinity,minY=Infinity,maxY=-Infinity;
      const addRect=(r)=>{
        if(!r||(!r.width&&!r.height))return;
        const x0=(r.left-wr.left-t.x)/tk,x1=(r.right-wr.left-t.x)/tk;
        const y0=(r.top-wr.top-t.y)/tk,y1=(r.bottom-wr.top-t.y)/tk;
        if(x0<minX)minX=x0;if(x1>maxX)maxX=x1;
        if(y0<minY)minY=y0;if(y1>maxY)maxY=y1;
      };
      [svgEl,svgLeftEl].forEach(svg=>{
        (svg._mvVisNodes||[]).forEach(el=>{
          const fo=el.querySelector('foreignObject');
          if(fo&&fo.style.display!=='none'){
            addRect(fo.getBoundingClientRect());
            if(fo.firstElementChild)addRect(fo.firstElementChild.getBoundingClientRect());
          }
          const ln=el.querySelector('line');
          if(ln&&ln.style.display!=='none')addRect(ln.getBoundingClientRect());
          const ci=el.querySelector('circle');
          if(ci&&ci.style.display!=='none')addRect(ci.getBoundingClientRect());
        });
      });
      const bw=maxX-minX,bh=maxY-minY;
      if(!isFinite(bw)||bw<=0||bh<=0)return;
      const vw=wrap.clientWidth||window.innerWidth,vh=wrap.clientHeight||window.innerHeight;
      const pad=30;
      const k=Math.min((vw-pad*2)/bw,(vh-pad*2)/bh);
      const tx=(vw-bw*k)/2-minX*k,ty=(vh-bh*k)/2-minY*k;
      d3.select(wrap).call(zoom.transform,d3.zoomIdentity.translate(tx,ty).scale(k));
    };

    const getOrderedL2=()=>{
      const all=getL2List(rootData);
      return all.filter(c=>!c._isLeft).concat(all.filter(c=>c._isLeft));
    };

    const focusL2=(nodeId)=>{
      state.isPres=!0;
      const all=getOrderedL2();
      all.forEach(c=>{c._foldPres=!0;});
      const t=all.find(c=>c._id===nodeId);
      state.activeL3=null;
      if(t){
        state.activeL2=t._id;
        if(t._lockChildren)setActiveLockedChild(t,t._activeChildId!==undefined?t._activeChildId:null);
        if(t._isLeft)rootData._foldLeftPres=!1;else rootData._foldRightPres=!1;
        t._foldPres=!1;
      }else{
        state.activeL2=null;
      }
      render(!0);
    };

    const bindClicks=()=>{
      [svgEl,svgLeftEl].forEach(svg=>{
        svg.querySelectorAll('g.markmap-node').forEach(el=>{
          el.onclick=(e)=>{
            if(e.target&&e.target.closest&&e.target.closest('a')){
              e.stopPropagation();
              return;
            }
            const d=d3.select(el).datum();
            if(!d||!d.data)return;
            e.stopPropagation();
            const live=findById(rootData,d.data._id);
            if(!live)return;
            if(d.depth===0){
              // Click root: toggle overview / all expanded
              state.isPres=!state.isPres;
              const all=getOrderedL2();
              all.forEach(c=>{c._foldPres=state.isPres;});
              rootData._foldLeftPres=!1;rootData._foldRightPres=!1;
              state.activeL2=null;state.activeL3=null;
              render(!0);
              return;
            }
            if(d.depth===1){
              focusL2(live._id);
              return;
            }
            // Depth 2 inside locked L2: focus that L3 sibling
            if(d.depth===2&&state.isPres){
              const lk=getLockedActiveL2(rootData);
              if(lk&&getLockedKids(lk).some(c=>c._id===live._id)){
                setActiveLockedChild(lk,live._id);
                render(!0);
                return;
              }
            }
            // Normal click on any child node with children: toggle fold
            if(live.children&&live.children.length){
              if(state.isPres)live._foldPres=!live._foldPres;
              else live._fold=!live._fold;
              render(!0);
            }
          };
        });
      });
    };

    let renderSeq=0;
    const render=async(shouldFit)=>{
      const seq=++renderSeq;
      applyLockedState();
      const allUnf=!hasAnyFold(rootData,!0);
      const usePres=state.isPres&&!allUnf;
      const actId=getActivePresBranchId();
      const rTree=clone(rootData),lTree=clone(rootData);
      const rKids=(rTree.children||[]).filter(c=>!c._isLeft);
      const lKids=(lTree.children||[]).filter(c=>c._isLeft);
      if(rKids.length)rTree.children=rKids;else delete rTree.children;
      if(lKids.length)lTree.children=lKids;else delete lTree.children;
      applyFold(rTree,!1,usePres,!0);
      applyFold(lTree,!0,usePres,!0);
      injectPad(rTree,actId,!1,allUnf,0,!1);
      injectPad(lTree,actId,!1,allUnf,0,!1);
      await Promise.all([mmR.setData(rTree),mmL.setData(lTree)]);
      if(seq!==renderSeq)return;
      applyCustomLayout(mmR,svgEl,!1,usePres);
      applyCustomLayout(mmL,svgLeftEl,!0,usePres);
      drawHighlights();
      bindClicks();
      if(shouldFit){fit();requestAnimationFrame(()=>{if(seq===renderSeq)fit();});}
      else applyTransform(curTransform);
    };

    // ONLY keep shortcuts: 0-9, Arrow keys, and Enter (fit)
    window.addEventListener('keydown',(e)=>{
      if(e.key==='Enter'||e.code==='NumpadEnter'){
        e.preventDefault();
        fit();
        return;
      }
      let num=-1;
      if(e.key>='0'&&e.key<='9')num=parseInt(e.key,10);
      else if(e.code&&e.code.startsWith('Numpad')&&e.code.length===7)num=parseInt(e.code[6],10);

      if(num===0){
        e.preventDefault();
        state.isPres=!state.isPres;
        const all=getOrderedL2();
        if(state.isPres){
          all.forEach(c=>{c._foldPres=!0;});
          state.activeL2=null;state.activeL3=null;
        }else{
          all.forEach(c=>{c._foldPres=!1;});
          rootData._foldLeftPres=!1;rootData._foldRightPres=!1;
          state.activeL2=null;state.activeL3=null;
        }
        render(!0);
        return;
      }
      if(num>=1&&num<=9){
        e.preventDefault();
        const all=getOrderedL2();
        const t=all[num-1];
        focusL2(t?t._id:null);
        return;
      }
      if(e.key==='ArrowLeft'){
        e.preventDefault();
        if(!state.isPres)return;
        const lk=getLockedActiveL2(rootData);
        if(lk&&state.activeL3!==null){
          lk._activeChildId=state.activeL3;
          collapseLockedKids(lk);
          render(!0);
        }
        return;
      }
      if(e.key==='ArrowRight'){
        e.preventDefault();
        if(!state.isPres)return;
        const lk=getLockedActiveL2(rootData);
        if(lk&&state.activeL3===null){
          const kids=getLockedKids(lk);
          const kidId=(lk._activeChildId!==undefined&&kids.some(c=>c._id===lk._activeChildId))?lk._activeChildId:(kids[0]?kids[0]._id:null);
          if(kidId!==null){
            setActiveLockedChild(lk,kidId);
            render(!0);
          }
        }
        return;
      }
      if(e.key==='ArrowUp'||e.key==='ArrowDown'){
        e.preventDefault();
        const dir=e.key==='ArrowDown'?1:-1;
        if(!state.isPres)state.isPres=!0;
        const lk=getLockedActiveL2(rootData);
        if(lk&&state.activeL3!==null){
          const kids=getLockedKids(lk);
          const idx=kids.findIndex(c=>c._id===state.activeL3);
          if(idx>=0&&kids.length>0){
            const next=kids[(idx+dir+kids.length)%kids.length];
            setActiveLockedChild(lk,next._id);
            render(!0);
            return;
          }
        }
        const all=getOrderedL2();
        if(!all.length)return;
        const idx=all.findIndex(c=>c._id===state.activeL2);
        const nextIdx=idx<0?(dir>0?0:all.length-1):((idx+dir+all.length)%all.length);
        focusL2(all[nextIdx]._id);
      }
    });

    window.addEventListener('resize',()=>fit());
    if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>fit());
    await render(!0);
  };

  (async()=>{
    if(!(window.d3&&window.markmap)){
      await loadScript('https://fastly.jsdelivr.net/npm/d3@7');
      await loadScript('https://fastly.jsdelivr.net/npm/markmap-view@0.16');
    }
    start();
  })();
})();