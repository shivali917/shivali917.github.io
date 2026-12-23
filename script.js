(() => {
  "use strict";
  const root = document.documentElement;
  const themeButton = document.getElementById("theme-toggle");
  const safeGet = key => { try { return localStorage.getItem(key); } catch { return null; } };
  const safeSet = (key, value) => { try { localStorage.setItem(key, value); } catch {} };
  function theme(value) {
    root.dataset.theme = value;
    if (themeButton) {
      themeButton.firstElementChild.textContent = value === "dark" ? "☼" : "☾";
      themeButton.setAttribute("aria-label", value === "dark" ? "Switch to light theme" : "Switch to dark theme");
    }
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", value === "dark" ? "#0b111a" : "#f7f9fa");
    window.dispatchEvent(new Event("portfolio-theme"));
  }
  theme(safeGet("shivali-theme") === "light" ? "light" : "dark");
  themeButton?.addEventListener("click", () => { const next = root.dataset.theme === "dark" ? "light" : "dark"; safeSet("shivali-theme", next); theme(next); });
  document.getElementById("print-cv")?.addEventListener("click", () => window.print());
  document.getElementById("year").textContent = "2026";

  const filters = [...document.querySelectorAll(".filter")];
  const projects = [...document.querySelectorAll(".project")];
  filters.forEach(button => button.addEventListener("click", () => {
    filters.forEach(b => { const active = b === button; b.classList.toggle("active", active); b.setAttribute("aria-pressed", String(active)); });
    projects.forEach(p => { p.hidden = button.dataset.filter !== "all" && p.dataset.category !== button.dataset.filter; });
    requestAnimationFrame(drawAll);
  }));
  if (document.querySelector("#about")) {
    const links = [...document.querySelectorAll(".nav-link")];
    const sections = links.map(l => document.querySelector(l.getAttribute("href"))).filter(Boolean);
    function syncNav() {
      const line = Math.min(window.innerHeight * .38, 245);
      let active = sections[0];
      sections.forEach(s => { if (s.getBoundingClientRect().top <= line) active = s; });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) active = sections.at(-1);
      links.forEach(l => { const selected = l.getAttribute("href") === "#" + active.id; l.classList.toggle("current", selected); if (selected) l.setAttribute("aria-current", "location"); else l.removeAttribute("aria-current"); });
    }
    window.addEventListener("scroll", syncNav, { passive: true }); syncNav();
  }

  const copy = document.getElementById("copy-email");
  copy?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(copy.dataset.email);
      copy.textContent = "Copied!";
      document.getElementById("copy-message").textContent = "Email copied to clipboard.";
    } catch {
      const el = document.createElement("textarea"); el.value = copy.dataset.email; el.style.position="fixed";el.style.opacity="0";document.body.append(el);el.select();
      try { if (!document.execCommand("copy")) throw new Error(); copy.textContent="Copied!";document.getElementById("copy-message").textContent="Email copied to clipboard."; }
      catch { copy.textContent="Email shown below";document.getElementById("copy-message").textContent="Copy was unavailable. Email is shown below."; }
      finally { el.remove(); }
    }
    setTimeout(() => { copy.textContent = "Copy email"; }, 2300);
  });

  const css = name => getComputedStyle(root).getPropertyValue(name).trim();
  const palette = () => ({ text:css("--text"), muted:css("--muted"), quiet:css("--quiet"), border:css("--border"), base:css("--surface2"), surface:css("--surface"), colors:[css("--accent"),css("--violet"),css("--amber")] });
  function size(canvas) {
    const rect = canvas.getBoundingClientRect();
    const w = rect.width, h = rect.height;
    if (!w || !h) return null;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const pw = Math.round(w*dpr), ph = Math.round(h*dpr);
    if(canvas.width!==pw || canvas.height!==ph){canvas.width=pw;canvas.height=ph;}
    const ctx=canvas.getContext("2d");
    if(!ctx) return null;
    ctx.setTransform(dpr,0,0,dpr,0,0);
    return {ctx,w,h};
  }
  function rng(seed) { let a=seed>>>0; return () => {a=(a*1664525+1013904223)>>>0;return a/4294967296;}; }
  function grid(ctx,w,h,p,step=24) {
    ctx.clearRect(0,0,w,h); ctx.fillStyle=p.base;ctx.fillRect(0,0,w,h);
    ctx.fillStyle=p.quiet;ctx.globalAlpha=.13;
    for(let x=step/2;x<w;x+=step) for(let y=step/2;y<h;y+=step) { ctx.beginPath(); ctx.arc(x,y,.8,0,Math.PI*2); ctx.fill(); }
    ctx.globalAlpha=1;
  }
  function line(ctx,x1,y1,x2,y2,color,alpha=.65,width=1) {
    ctx.strokeStyle=color;ctx.globalAlpha=alpha;ctx.lineWidth=width;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();ctx.globalAlpha=1;
  }
  function dot(ctx,x,y,r,color,alpha=1) {ctx.fillStyle=color;ctx.globalAlpha=alpha;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;}
  function label(ctx,s,x,y,color,align="center",font=11) {ctx.font=font+"px ui-monospace, monospace";ctx.textAlign=align;ctx.fillStyle=color;ctx.fillText(s,x,y);}
  function roundRect(ctx,x,y,w,h,r) { ctx.beginPath(); if(ctx.roundRect)ctx.roundRect(x,y,w,h,r); else ctx.rect(x,y,w,h); }
  function drawConnectivity(ctx,w,h,p) {
    const n=12,r=rng(12),left=w*.11,top=h*.16,sq=Math.min(h*.66,w*.43),cell=sq/n;
    label(ctx,"ROI × ROI",left,top-12,p.muted,"left",11);
    for(let i=0;i<n;i++) for(let j=0;j<n;j++){
      const v=i===j?1:(Math.cos((i-j)*.45)+1)*.3+r()*.25;
      ctx.fillStyle=(i<6&&j<6)||(i>=6&&j>=6)?p.colors[0]:p.colors[1];ctx.globalAlpha=.08+.8*v;
      ctx.fillRect(left+j*cell,top+i*cell,cell-1,cell-1);
    }
    ctx.globalAlpha=1;
    const x0=left+sq+22, x1=w-15, y0=top+sq*.5;
    if(x1>x0+12) {
      label(ctx,"Temporal signal",x0,top-12,p.muted,"left",10);
      for(let i=0;i<5;i++) line(ctx,x0,top+i*sq/4,x1,top+i*sq/4,p.quiet,.23);
      for(let k=0;k<3;k++){ctx.beginPath();ctx.strokeStyle=p.colors[k];ctx.lineWidth=1.5;for(let i=0;i<100;i++){let x=x0+(x1-x0)*i/99;let y=y0+Math.sin(i*.12+k*.83)*sq*.15+Math.sin(i*.38+k)*sq*.09+k*3-sq*.05;if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);}ctx.stroke();}
      label(ctx,"Time",x1,top+sq+17,p.quiet,"right",10);
    }
  }
  function drawCells(ctx,w,h,p) {
    const r=rng(83);const centers=[[.22,.38],[.48,.54],[.72,.32],[.59,.25]];
    for(let g=0;g<centers.length;g++){const [cx,cy]=centers[g];let color=p.colors[g%3];for(let i=0;i<62;i++){const a=r()*Math.PI*2,rr=Math.sqrt(r())*.16;let x=w*(cx+Math.cos(a)*rr*.85),y=h*(cy+Math.sin(a)*rr*1.05);dot(ctx,x,y,1.25+r()*1.25,color,.25+r()*.74);}}
    line(ctx,w*.08,h*.8,w*.89,h*.8,p.quiet,.45);line(ctx,w*.08,h*.8,w*.08,h*.11,p.quiet,.45);
    label(ctx,"Latent space",w*.1,h*.12,p.muted,"left",11);
  }
  function drawTumor(ctx,w,h,p) {
    const r=rng(28);const cx=w*.5,cy=h*.43;
    for(let layer=2;layer>=0;layer--){
      const y=cy+(layer-1)*29, x=cx+(layer-1)*8;const color=p.colors[layer];
      ctx.fillStyle=color;ctx.globalAlpha=.065;ctx.beginPath();ctx.ellipse(x,y,w*.29,h*.17,-.15,0,Math.PI*2);ctx.fill();ctx.globalAlpha=.4;ctx.strokeStyle=color;ctx.stroke();ctx.globalAlpha=1;
      for(let i=0;i<80;i++){let a=r()*6.28,rad=Math.sqrt(r());let xx=x+Math.cos(a)*rad*w*.27, yy=y+Math.sin(a)*rad*h*.15;dot(ctx,xx,yy,1.25+r(),color,.35+r()*.5);}
      for(let i=0;i<7;i++){let a=i/7*6.28;let xx=x+Math.cos(a)*w*.23;let yy=y+Math.sin(a)*h*.12;dot(ctx,xx,yy,2,color,1);if(layer<2)line(ctx,xx,yy,xx+8,yy+29,color,.25);}
    }
    label(ctx,"Adjacent tissue sections",w/2,h*.105,p.muted,"center",11);
  }
  function drawProtein(ctx,w,h,p) {
    const c=p.colors;
    const points=[];for(let i=0;i<122;i++){let t=i/121*6.28;points.push([w/2+Math.cos(t*2.1)*w*.26+Math.sin(t*5)*w*.06, h*.47+Math.sin(t*3.1)*h*.25+Math.cos(t*5.5)*h*.06]);}
    for(let i=1;i<points.length;i++){let k=Math.floor(i/41)%3;line(ctx,...points[i-1],...points[i],c[k],.25,10);line(ctx,...points[i-1],...points[i],c[k],.92,2.5);}
    for(let i=0;i<points.length;i+=7)dot(ctx,...points[i],3,c[Math.floor(i/41)%3],.9);
    const focus=points[65];dot(ctx,...focus,7,c[2],.8);line(ctx,focus[0],focus[1],w*.8,h*.18,c[2],.8);
    label(ctx,"Variant site",w*.8,h*.14,c[2],"center",11);
  }
  function drawFlow(ctx,w,h,p) {
    const names=["Quote","Order","Shipment"], xs=[w*.19,w*.5,w*.81],y=h*.46,bw=Math.min(w*.24,105),bh=48;
    for(let i=0;i<2;i++){line(ctx,xs[i]+bw/2,y,xs[i+1]-bw/2,y,p.colors[2],.6,1.5);dot(ctx,(xs[i]+xs[i+1])/2,y,3,p.colors[2]);}
    for(let i=0;i<3;i++){roundRect(ctx,xs[i]-bw/2,y-bh/2,bw,bh,5);ctx.fillStyle=p.surface;ctx.fill();ctx.strokeStyle=p.colors[i];ctx.lineWidth=1;ctx.stroke();label(ctx,names[i],xs[i],y+4,p.text,"center",11);}
    label(ctx,"Operational lifecycle",w/2,h*.19,p.muted);
  }
  function drawAll(){const p=palette();document.querySelectorAll(".mini-viz").forEach(canvas=>{const s=size(canvas);if(!s)return;const {ctx,w,h}=s;grid(ctx,w,h,p);const fn={connectivity:drawConnectivity,cells:drawCells,tumor:drawTumor,protein:drawProtein,flow:drawFlow}[canvas.dataset.kind];fn?.(ctx,w,h,p);});}
  const canvas=document.getElementById("network");
  if (!canvas) return;
  let view=null, nodes=[],edges=[],drag=null,hover=null,epoch=0,paused=matchMedia("(prefers-reduced-motion: reduce)").matches,raf=0,last=0;
  const pause=document.getElementById("pause-viz");
  const groupCenters=[[.24,.32],[.75,.34],[.5,.72]];
  function initialize(){
    const rnd=rng(8274);nodes=[];edges=[];
    for(let g=0;g<3;g++){
      const [cx,cy]=groupCenters[g];
      nodes.push({x:cx,y:cy,ox:cx,oy:cy,g,r:6,phase:rnd()*6.28,hub:true});
      for(let i=0;i<16;i++){
        const a=i/16*6.28+g*.42;const ring=i%2?.17:.105;
        const x=cx+Math.cos(a)*ring*(.75+rnd()*.25), y=cy+Math.sin(a)*ring*(.8+rnd()*.25);
        nodes.push({x,y,ox:x,oy:y,g,r:1.8+rnd()*1.8,phase:rnd()*6.28});
      }
      const start=g*17;
      for(let i=1;i<17;i++){edges.push([start,start+i,g]);edges.push([start+i,start+1+(i+1)%16,g]);if(i%3===0)edges.push([start+i,start+1+(i+4)%16,g]);}
    }
    for(let a=0;a<3;a++) for(let b=a+1;b<3;b++){edges.push([a*17,b*17,3]);for(let k=0;k<4;k++)edges.push([a*17+1+Math.floor(rnd()*16),b*17+1+Math.floor(rnd()*16),3]);}
    drag=null;hover=null;render(epoch);
  }
  function render(t){
    if(!view)return;
    const {ctx,w,h}=view,p=palette();grid(ctx,w,h,p,22);
    const margin=8, aw=w-margin*2, ah=h-margin*2;
    const coords=nodes.map(n=>{const offset=(!paused&&drag!==n&&!n.fixed)?Math.sin(t*.0008+n.phase)*.006:0;return {x:margin+(n.x+offset)*aw,y:margin+(n.y+offset*.8)*ah};});
    ctx.save();ctx.setLineDash([4,5]);for(let g=0;g<3;g++){const [cx,cy]=groupCenters[g];ctx.strokeStyle=p.colors[g];ctx.globalAlpha=.22;ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(margin+cx*aw,margin+cy*ah,aw*.195,ah*.195,0,0,6.283);ctx.stroke();}ctx.restore();
    edges.forEach(([a,b,g],i)=>{const A=coords[a],B=coords[b],color=g===3?p.quiet:p.colors[g];const nearby=hover===nodes[a]||hover===nodes[b]||drag===nodes[a]||drag===nodes[b];line(ctx,A.x,A.y,B.x,B.y,color,nearby?.93:g===3?.24:.31,nearby?1.6:1);if(!paused&&i%11===0){const q=(t*.00019+i*.063)%1;dot(ctx,A.x+(B.x-A.x)*q,A.y+(B.y-A.y)*q,1.6,color,.65);}});
    nodes.forEach((n,i)=>{const c=coords[i],color=p.colors[n.g];if(n.hub||n===hover||n===drag){dot(ctx,c.x,c.y,n.r+8,color,.12);dot(ctx,c.x,c.y,n.r+3,color,.20);}dot(ctx,c.x,c.y,n.r,color,n.hub?1:.8);});
    const names=["LANGUAGE","BRAIN","CELLS"];
    groupCenters.forEach(([x,y],g)=>{let pos=coords[g*17];label(ctx,names[g],pos.x,pos.y-14,p.colors[g],"center",10);});
    if(hover&&!drag){const i=nodes.indexOf(hover),q=coords[i],names=["Language representation","Neural connectivity","Cellular phenotype"];const txt=names[hover.g];ctx.font="11px ui-monospace, monospace";const bw=ctx.measureText(txt).width+18,bh=25;const xx=Math.max(5,Math.min(w-bw-5,q.x-bw/2)),yy=Math.max(5,q.y-49);roundRect(ctx,xx,yy,bw,bh,5);ctx.fillStyle=p.surface;ctx.fill();ctx.strokeStyle=p.border;ctx.stroke();label(ctx,txt,xx+bw/2,yy+16,p.text,"center",11);}
  }
  function tick(ts){raf=0;if(paused)return;if(last)epoch+=Math.min(ts-last,40);last=ts;render(epoch);raf=requestAnimationFrame(tick);}
  function setPaused(value){paused=value;pause.setAttribute("aria-pressed",String(value));pause.setAttribute("aria-label",value?"Resume network animation":"Pause network animation");pause.title=value?"Resume animation":"Pause animation";pause.firstElementChild.textContent=value?"▶":"Ⅱ";if(raf)cancelAnimationFrame(raf);raf=0;last=0;render(epoch);if(!paused)raf=requestAnimationFrame(tick);}
  function resize(){view=size(canvas);render(epoch);drawAll();}
  const point=e=>{const r=canvas.getBoundingClientRect();return {x:e.clientX-r.left,y:e.clientY-r.top};};
  function nearest(e){if(!view)return null;const p=point(e),w=view.w-16,h=view.h-16;let best=null,d=18;nodes.forEach(n=>{const x=8+n.x*w,y=8+n.y*h;const dist=Math.hypot(x-p.x,y-p.y);if(dist<d){d=dist;best=n;}});return best;}
  canvas.addEventListener("pointerdown",e=>{const n=nearest(e);if(!n)return;drag=n;n.fixed=true;canvas.setPointerCapture(e.pointerId);canvas.classList.add("dragging");});
  canvas.addEventListener("pointermove",e=>{if(drag&&view){const p=point(e);drag.x=Math.max(.04,Math.min(.96,(p.x-8)/(view.w-16)));drag.y=Math.max(.06,Math.min(.94,(p.y-8)/(view.h-16)));}else hover=nearest(e);if(paused)render(epoch);});
  function release(){drag=null;canvas.classList.remove("dragging");render(epoch);}
  canvas.addEventListener("pointerup",release);canvas.addEventListener("pointercancel",release);canvas.addEventListener("lostpointercapture",release);canvas.addEventListener("pointerleave",()=>{hover=null;if(paused)render(epoch);});
  pause.addEventListener("click",()=>setPaused(!paused));
  document.getElementById("reset-viz").addEventListener("click",initialize);
  window.addEventListener("portfolio-theme",()=>{render(epoch);drawAll();});
  if(window.ResizeObserver){const observer=new ResizeObserver(()=>{resize();});observer.observe(canvas);document.querySelectorAll(".mini-viz").forEach(c=>observer.observe(c));}else window.addEventListener("resize",resize);
  initialize();resize();setPaused(paused);
})();
