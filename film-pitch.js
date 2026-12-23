// Full-pitch tactical camera. Coordinates are normalized to a 100 x 68 field.
window.tacticalCamera = canvas => {
  const c=canvas.getContext('2d'), grass=document.createElement('canvas');
  let w,h,r,dpr,dirty=true;
  const X=x=>w*(.043+.00914*x),Y=y=>h*(.048+.904*y/68);
  const point=e=>{
    const rect=canvas.getBoundingClientRect();
    return [Math.max(0,Math.min(100,((e.clientX-rect.left)/rect.width-.043)/.00914)),
      Math.max(0,Math.min(68,((e.clientY-rect.top)/rect.height-.048)*68/.904))];
  };
  function circle(ctx,x,y,r,fill,stroke,width=1){
    ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);
    if(fill){ctx.fillStyle=fill;ctx.fill()}
    if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke()}
  }
  function resize(){
    const b=canvas.getBoundingClientRect();
    if(!b.width)return;
    w=b.width;h=b.height;dpr=Math.min(3,devicePixelRatio||1);
    r=Math.max(8,Math.min(16,w<540?w*.023:w*.018));
    grass.width=canvas.width=Math.round(w*dpr);
    grass.height=canvas.height=Math.round(h*dpr);
    const g=grass.getContext('2d');
    c.setTransform(dpr,0,0,dpr,0,0);g.setTransform(dpr,0,0,dpr,0,0);
    const wash=g.createLinearGradient(0,0,0,h);
    wash.addColorStop(0,'#175c46');wash.addColorStop(.52,'#1a7751');wash.addColorStop(1,'#146044');
    g.fillStyle=wash;g.fillRect(0,0,w,h);
    for(let i=0;i<14;i+=2){
      g.fillStyle='#71e58f16';g.fillRect(X(i*100/14),0,w*.914/14,h);
    }
    let seed=301;
    const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    for(let i=0;i<w*h/7;i++){
      g.fillStyle=i%2?'#012e2228':'#b7f2ae16';g.fillRect(rand()*w,rand()*h,1.5,.8);
    }
    const chalk='#d2f8dc9c';
    g.lineWidth=w>550?1.6:1;g.strokeStyle=chalk;
    function box(x,y,dx,dy){g.strokeRect(X(x),Y(y),X(x+dx)-X(x),Y(y+dy)-Y(y))}
    function arc(x,y,rad,a=0,b=2*Math.PI){
      g.beginPath();g.ellipse(X(x),Y(y),X(rad)-X(0),Y(rad)-Y(0),0,a,b);g.stroke();
    }
    box(0,0,100,68);box(50,0,0,68);arc(50,34,8.8);
    circle(g,X(50),Y(34),2.2,chalk);
    for(const side of [0,100]){
      const dir=side?-1:1;
      box(side,14,dir*16,40);box(side,25,dir*5.3,18);
      arc(side+dir*10.5,34,8.8,(side?Math.PI:0)-.896,(side?Math.PI:0)+.896);
      circle(g,X(side+dir*10.5),Y(34),1.9,chalk);
      arc(side,0,1.5,side?Math.PI/2:0,side?Math.PI:Math.PI/2);
      arc(side,68,1.5,side?Math.PI:Math.PI*1.5,side?Math.PI*1.5:Math.PI*2);
      g.save();g.fillStyle='#cee8df49';
      g.fillRect(X(side),Y(30),X(-dir*2.6)-X(0),Y(38)-Y(30));
      g.strokeStyle='#f5fff7d9';g.lineWidth=1.5;box(side,30,-dir*2.6,8);
      g.lineWidth=.6;for(let i=1;i<8;i++)box(side,30+i,-dir*2.6,0);
      g.restore();
    }
    dirty=true;
  }
  const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
  function line(a,b,clr,width=2,dash=[]){
    c.beginPath();c.moveTo(X(a[0]),Y(a[1]));c.lineTo(X(b[0]),Y(b[1]));
    c.lineCap='round';c.lineWidth=width;c.strokeStyle=clr;c.setLineDash(dash);c.stroke();c.setLineDash([]);
  }
  function shirt(id,p,holder){
    const x=X(p[0]),y=Y(p[1]),home=id[0]==='H',n=id.slice(1);
    c.save();c.translate(x,y);
    circle(c,0,2,r+1,'#07261f99');
    if(holder)circle(c,0,0,r+3,null,'#fff',1.9);
    circle(c,0,0,r,home?'#ffda3d':'#e84e54','#0b2130',w<500?1.1:1.8);
    circle(c,0,0,r-1.5,null,home?'#fff3a1':'#ff9f88',.8);
    c.fillStyle=home?'#141927':'#fff';
    c.font='700 '+Math.round(r*1.13)+'px DM, sans-serif';c.textAlign='center';c.textBaseline='middle';
    c.fillText(n,0,.45);c.restore();
  }
  function ball(p) {
    const x=X(p[0]),y=Y(p[1]),rad=r*.49;
    circle(c,x,y+1,rad+1,'#112e39a0');
    circle(c,x,y,rad,'white','#0d1828',1.3);
    circle(c,x,y,rad*.36,'#101629');
    for(let i=0;i<5;i++)circle(c,x+rad*.86*Math.sin(i*1.257),y+rad*.86*Math.cos(i*1.257),rad*.22,'#101629');
  }
  function marker(p,clr,pin=false){
    const x=X(p[0]),y=Y(p[1]),rad=pin?r*1.6:w*.075;
    c.save();
    if(!pin)c.setLineDash([6,4]);
    circle(c,x,y,rad,clr+'33','#07243699',3.6);
    circle(c,x,y,rad,null,clr,2.1);c.restore();
    if(pin){
      const len=rad+4;
      circle(c,x,y,3.5,clr,'#072436',1);
      for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){
        c.beginPath();c.moveTo(x+dx*(rad-6),y+dy*(rad-6));c.lineTo(x+dx*len,y+dy*len);
        c.strokeStyle=clr;c.lineWidth=2.2;c.stroke();
      }
    }
  }
  // Separate tightly marked shirt numbers at each keyframe in display space.
  // Interpolate the adjusted endpoints so a run across a defender stays smooth.
  // The underlying field coordinates are still used for grading predictions.
  const layouts=new WeakMap();
  function layout(frame){
    const cached=layouts.get(frame);
    if(cached&&cached.w===w&&cached.h===h)return cached.players;
    const players=Object.fromEntries(Object.entries(frame.players).map(([id,p])=>[id,p.slice()]));
    const pts=Object.values(players),sx=w*.00914,sy=h*.904/68;
    for(let pass=0;pass<4;pass++){
      let adjusted=false;
      for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){
        const a=pts[i],b=pts[j];
        const dx=(a[0]-b[0])*sx,dy=(a[1]-b[1])*sy;
        const dist=Math.hypot(dx,dy),shift=(r*2+.6-dist)/2;
        if(shift<.05)continue;
        const x=(dist?dx/dist:1)*shift/sx,y=(dist?dy/dist:0)*shift/sy;
        a[0]+=x;a[1]+=y;b[0]-=x;b[1]-=y;
        adjusted=true;
      }
      if(!adjusted)break;
    }
    layouts.set(frame,{w,h,players});
    return players;
  }
  let positions={};
  function nearest([x,y]){
    let best=null,min=Math.max(21,r*1.8);
    for(const [id,[a,b]] of Object.entries(positions)){
      const gap=Math.hypot(X(a)-X(x),Y(b)-Y(y));
      if(gap<min){best=id;min=gap}
    }
    return best;
  }
  function overlay(mode,players,center){
    if(!mode)return;
    c.save();
    c.fillStyle='#d8f8ff20';
    c.strokeStyle='#e5f3ffb3';c.lineWidth=w<500?1.2:1.6;
    c.setLineDash([6,5]);
    if(mode==='numbers'){
      const [a,b]=center,counts={H:0,A:0};
      c.beginPath();c.rect(X(0),Y(0),X(100)-X(0),Y(68)-Y(0));c.clip();
      c.beginPath();c.ellipse(X(a),Y(b),X(15)-X(0),Y(15)-Y(0),0,0,2*Math.PI);
      c.fill();c.stroke();
      for(const [id,[x,y]] of Object.entries(players)){
        if(Math.hypot(x-a,y-b)<=15)counts[id[0]]++;
      }
      c.restore();
      return counts;
    }
    c.beginPath();
    if(mode==='lanes'){
      for(let i=1;i<5;i++){
        const y=Y(68*i/5);
        if(i%2)c.fillRect(X(0),y,X(100)-X(0),Y(68/5)-Y(0));
        c.moveTo(X(0),y);c.lineTo(X(100),y);
      }
    }else{
      c.fillRect(X(100/3),Y(0),X(100/3)-X(0),Y(68)-Y(0));
      for(const x of [100/3,200/3]){c.moveTo(X(x),Y(0));c.lineTo(X(x),Y(68))}
    }
    c.stroke();c.restore();
  }
  function draw(frames,time,showTrails,pin,answer,tracked,lens,lesson){
    dirty=false;
    const index=Math.min(frames.length-2,Math.floor(time)),a=frames[index],b=frames[index+1],t=time-index;
    const ease=t*t*(3-2*t);
    const tokens=Object.keys(a.players);
    const from=layout(a),dest=layout(b);
    const current=Object.fromEntries(tokens.map(id=>[id,mix(from[id],dest[id],ease)]));
    positions=current;
    c.drawImage(grass,0,0,w,h);
    const holder=a.ball===b.ball?a.ball:t<=.18?a.ball:t>=.91?b.ball:null;
    const p=holder?current[holder]:mix(current[a.ball],current[b.ball],(t-.18)/.73);
    const counts=overlay(lens,current,p);
    if(showTrails&&!lesson){
      for(let k=Math.max(0,index-1);k<=index;k++){
        const origin=frames[k],next=frames[k+1],starts=layout(origin),ends=layout(next);
        const to=k===index?current:ends;
        for(const id of tokens) {
          if(tracked.size&&!tracked.has(id))continue;
          const p=starts[id],q=to[id];
          if(Math.hypot(p[0]-q[0],p[1]-q[1])<2.3)continue;
          c.globalAlpha=k===index?.76:.34;
          line(p,q,id[0]==='H'?'#ffe979':'#ff9c91',Math.max(1.65,r*.22));
          circle(c,X(p[0]),Y(p[1]),r*.24,id[0]==='H'?'#ffe979':'#ff9c91');
        }
        c.globalAlpha=1;
        if(origin.ball!==next.ball){
          const frac=k===index?Math.max(0,Math.min(1,(t-.18)/.73)):1;
          line(starts[origin.ball],mix(starts[origin.ball],ends[next.ball],frac),
            k===index?'#fffffff2':'#ffffff85',w<500?1.35:2.2,[4,5]);
        }
      }
    }
    if(lesson)Tactics.paint({c,X,Y,r,w,h,frames,time,layout,current,lesson});
    for(const id of tracked){
      const [x,y]=current[id];
      circle(c,X(x),Y(y),r+5,'#6bffff35','#7af6ff',2);
    }
    for(const id of tokens){
      if(id===holder)continue;
      c.globalAlpha=tracked.size&&!tracked.has(id)?.53:1;
      shirt(id,current[id],false);
    }
    c.globalAlpha=1;
    if(holder)shirt(holder,current[holder],true);
    const side=p[1]>61?-1:1;
    ball([p[0]+(p[0]>95?-1:1)*r*1.02/(.00914*w),p[1]+side*r*.85/(.904*h/68)]);
    if(answer)marker(answer,'#b5ff85');
    if(pin)marker(pin,'#48eaff',true);
    return counts;
  }
  const observer=new ResizeObserver(resize);
  resize();observer.observe(canvas);
  return {point,draw,nearest,dirty:()=>dirty,dispose:()=>observer.disconnect()};
};
