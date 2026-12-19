// Pixel pitch. The same projection controls the artwork, pass previews and hit testing.
window.makePitch = function(canvas) {
  const ctx=canvas.getContext('2d'), bg=document.createElement('canvas');
  let w,h,stands,top,bottom;
  const { mix,find,distance }=Match;
  const Y=y=>top+(bottom-top)*y/70;
  const X=(x,y)=>w*(.49+(x-50)*(.00824+.000010*y));
  const screen=p=>({x:X(p.x,p.y),y:Y(p.y)});
  const coord=(x,y)=>({x:X(x,y),y:Y(y)});
  const field=(p)=>{
    const y=(p.y-top)*70/(bottom-top);
    return {x:(p.x/w-.49)/(.00824+.000010*y)+50,y};
  };
  const pointer=e=>{
    const r=canvas.getBoundingClientRect();
    return {x:(e.clientX-r.left)*w/r.width,y:(e.clientY-r.top)*h/r.height};
  };
  const hit=(s,pt)=>{
    let near=null,d=Infinity;
    for(const p of s.team) {
      const a=screen(p),score=Math.hypot((pt.x-a.x)*1.12,pt.y-a.y+10);
      if(score<d && score<(w<330?17:16)) {near=p;d=score}
    }
    return near;
  };
  function path(c,points,color,line=1,fill=false) {
    c.beginPath();
    points.forEach((p,i)=>i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y));
    if(fill){c.closePath();c.fillStyle=color;c.fill()}
    else {c.strokeStyle=color;c.lineWidth=line;c.stroke()}
  }
  function oval(c,x,y,rx,ry,color,line=0) {
    c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);
    if(line){c.strokeStyle=color;c.lineWidth=line;c.stroke()}
    else {c.fillStyle=color;c.fill()}
  }
  function arc(x,y,rx,ry,start,end){
    return Array.from({length:49},(_,i)=>coord(x+rx*Math.cos(start+(end-start)*i/48),y+ry*Math.sin(start+(end-start)*i/48)));
  }
  function background() {
    const c=bg.getContext('2d');
    window.paintStadium(c,w,stands);
    c.save();c.beginPath();c.rect(0,stands,w,h-stands);c.clip();
    const stripes=['#20994d','#26a751','#26aa54','#229e50'];
    c.fillStyle='#1d944b';c.fillRect(0,stands,w,h);
    for(let i=-1;i<11;i++) {
      const a=i*10,b=a+10;
      path(c,[coord(a,-10),coord(b,-10),coord(b,80),coord(a,80)],stripes[(i+4)%2],0,true);
    }
    let seed=1023;
    function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
    for(let i=0;i<w*(h-stands)*.064;i++){
      const x=Math.floor(rand()*w),y=stands+Math.floor(rand()*(h-stands));
      c.fillStyle=rand()>.54?'#9df66c30':'#00523330';
      c.fillRect(x,y,rand()>.65?2:1,1);
    }
    const shade=c.createLinearGradient(0,stands,0,h);
    shade.addColorStop(0,'#091e36a8');shade.addColorStop(.095,'#114e3114');
    shade.addColorStop(.55,'#a1f57c0c');shade.addColorStop(1,'#003b3726');
    c.fillStyle=shade;c.fillRect(0,stands,w,h-stands);
    c.restore();
    const chalk='#c1f1cbda',width=w>350?1.45:1.1;
    const stripe=points=>path(c,points,chalk,width);
    stripe([coord(0,0),coord(100,0),coord(100,70),coord(0,70),coord(0,0)]);
    stripe(arc(0,35,15,12,-Math.PI/2,Math.PI/2));
    stripe([coord(100,12),coord(73,12),coord(73,58),coord(100,58)]);
    stripe([coord(100,23),coord(90,23),coord(90,47),coord(100,47)]);
    stripe(arc(82,35,15,12,Math.PI*.705,Math.PI*1.295));
    [0,82].forEach(x=>oval(c,X(x,35),Y(35),1.7,1.4,'#d6f8dc'));
    [0,70].forEach(y=>{
      stripe(arc(100,y,2.5,2.1,y?Math.PI:Math.PI/2,y?Math.PI*1.5:Math.PI));
      const x=Math.round(X(100,y)),z=Math.round(Y(y));
      c.fillStyle='#13323a';c.fillRect(x+1,z-11,1,12);c.fillStyle='#ffe56a';c.fillRect(x,z-12,1,13);
      c.fillStyle='#fb504b';c.fillRect(x+1,z-12,5,4);c.fillRect(x+6,z-11,2,2);
    });
    // Project the roof and rear net behind the goal line.
    const lt=coord(100,25),lb=coord(100,45),depth=Math.round(w*.048);
    const shift=(p,dx,dy)=>({x:p.x+dx,y:p.y+dy});
    const a=shift(lt,0,-12), b=shift(lb,0,-12);
    const r=shift(lt,depth,-7),t=shift(lb,depth,-7);
    const d=shift(lt,depth,2),e=shift(lb,depth,2);
    path(c,[lt,lb,shift(e,2,5),shift(d,2,5)],'#03313355',0,true);
    path(c,[a,b,t,r],'#c4dfdc63',0,true);
    path(c,[r,t,e,d],'#66849788',0,true);
    for(let i=0;i<=18;i++) {
      const u=i/18;
      path(c,[mix(a,b,u),mix(r,t,u),mix(d,e,u)],'#edffffab',.7);
    }
    for(let i=0;i<=6;i++){
      path(c,[mix(a,r,i/6),mix(b,t,i/6),mix(lb,e,i/6)],'#e4fdffab',.7);
    }
    path(c,[a,r,t,b,lb,e,t],'#daece9',1.2);
    path(c,[lt,a,b,lb],'#12344466',4);
    path(c,[lt,a,b,lb],'#fffefa',2.3);
    c.fillStyle='#143f2f50';c.fillRect(0,h-3,w,3);
  }
  function resize() {
    const rect=canvas.getBoundingClientRect();
    if(!rect.width || !rect.height)return;
    const scale=rect.width<570?Math.max(1.24,rect.width/272):Math.min(2,rect.width/386);
    w=bg.width=canvas.width=Math.round(rect.width/scale);
    h=bg.height=canvas.height=Math.round(rect.height/scale);
    stands=Math.max(46,Math.min(76,Math.round(h*.225)));
    top=stands+9;bottom=h-10;
    background();
  }
  function route(from,to,color,offset=0){
    ctx.save();
    const a=screen(from),b=screen(to);
    ctx.setLineDash([4,3]);ctx.lineDashOffset=offset;
    path(ctx,[a,b],'#0f3a37b3',2.6);
    path(ctx,[a,b],color,1.5);
    ctx.restore();
  }
  const sphere=[
    '  kkk  ',' kwwwk ','kwwkkwk','kkwkkwk','kwwwwkk',' khkhk ','  kkk  '
  ];
  function ball(pos,z) {
    const x=Math.round(pos.x),y=Math.round(pos.y);
    oval(ctx,x,y,4,1.6,'#10352588');
    sphere.forEach((row,j)=>[...row].forEach((bit,i)=>{
      if(bit===' ')return;
      ctx.fillStyle=({w:'#fff',k:'#152234',h:'#b8c4d7'})[bit];ctx.fillRect(x-3+i,y-7+j-Math.round(z),1,1);
    }));
  }
  function draw(f,s,ui,now) {
    if(!w)return;
    ctx.drawImage(bg,0,0);
    const osc=ui.reduced?0:Math.round(Math.sin(now/230)*1.6);
    const action=ui.animation?.event, t=ui.animation?.t||0, after=action?.after;
    const moving=action && action.kind!=='run';
    const track=action?null:ui.track;
    if(track) {
      if(track.via){route(track.from,track.via,'#fff');route(track.via,track.to,'#fff')}
      else route(track.from,track.to,track.after.result?.win?'#fff684':'#fff');
    }
    if(f.defend && !s.result && !moving){
      Match.routes(f,s).forEach(({b,cut})=>{
        route(s.ball,b,cut?'#8affb6':'#ff9b8e');
        if(cut) {
          const p=screen(cut.at);
          oval(ctx,p.x,p.y,4,3,'#bfffc4',1.5);
        }
      });
      if(f.pressable)path(ctx,arc(s.ball.x,s.ball.y,5.5,5.5,0,Math.PI*2),'#ffec78',1.2);
    }
    if(ui.analyze&&!f.defend&&!action&&!s.result){
      // Explain the *current* geometry. Runs change these lines in real time.
      const last=Match.line(s);
      path(ctx,[coord(last,0),coord(100,0),coord(100,70),coord(last,70)],'#98163438',0,true);
      ctx.save();ctx.setLineDash([3,3]);path(ctx,[coord(last,0),coord(last,70)],'#ffc5be',1.3);ctx.restore();
      for(const player of s.team){
        if(player.n===s.ball.n)continue;
        const cut=Match.block(s.rivals,s.ball,player,3.8);
        const blocked=player.x>last+.05||cut;
        route(s.ball,player,blocked?'#ff938a':'#f8ffd0');
        if(blocked){
          const q=screen(cut?cut.at:player);
          oval(ctx,q.x,q.y,4.8,4.8,'#b63242');
          for(const sign of [1,-1])path(ctx,[{x:q.x-2,y:q.y+2*sign},{x:q.x+2,y:q.y-2*sign}],'#fff',1.25);
        }
      }
    }
    if(!f.defend && (ui.showRange||s.result?.title==='Too far out')) {
      ctx.save();ctx.setLineDash([3,3]);
      path(ctx,arc(100,35,36,36,Math.PI*.575,Math.PI*1.425),'#ffff99',1.4);ctx.restore();
    }
    const chosen=ui.chosen && find(s.team,ui.chosen);
    if(chosen&&!action&&!s.result){
      const radius=f.defend?24:22;
      ctx.save();
      const entire=[coord(0,0),coord(100,0),coord(100,70),coord(0,70)];
      path(ctx,entire,'#0000',0,true);ctx.clip();
      const ring=arc(chosen.x,chosen.y,radius,radius,0,Math.PI*2);
      path(ctx,ring,'#d4ffb727',0,true);
      ctx.setLineDash([3,3]);path(ctx,ring,'#eeffbbbf',1);
      if(!f.defend)path(ctx,[coord(Match.line(s),0),coord(Match.line(s),70)],'#ffaca1',1);
      ctx.restore();
      if(ui.dest){
        const to=Match.destination(f,s,chosen,ui.dest),p=screen(to);
        route(chosen,to,'#ffed7e');
        oval(ctx,p.x,p.y,9,4,'#ffff90',1.5);
        ctx.save();ctx.translate(Math.round(p.x),Math.round(p.y));ctx.globalAlpha=.6;
        paintPlayer(ctx,'home',chosen.n,1,1,chosen.n%10);ctx.restore();
      }
    } else if(ui.hover && !ui.analyze && !action && !s.result && !f.defend && ui.mode==='pass' && ui.hover!==s.ball.n){
      route(s.ball,find(s.team,ui.hover),'#ffffff',-Math.floor(now/90)%7);
    }
    const players=[];
    function add(player,other,team,i) {
      const dest=other||player;
      const walking=distance(player,dest)>.25;
      const pt=screen(mix(player,dest,t));
      const x=Math.round(pt.x),y=Math.round(pt.y);
      let facing=team==='keeper'?-1:team==='home'?(f.defend?-1:1):(f.defend?1:-1);
      if(walking)facing=dest.x<player.x?-1:1;
      const frame=walking?1+Math.floor(t*8)%2:0;
      const carrier=!moving && !s.result && team===(f.defend?'away':'home') && player.n===s.ball.n;
      const focus=team==='home' && !s.result && !action && (player.n===ui.chosen||player.n===ui.hover);
      oval(ctx,x+2,y,9,3,'#073e326e');
      if(carrier || focus){
        const color=focus?'#fff':f.defend?'#ffb99d':'#ffe42c';
        oval(ctx,x,y,11,5,'#0d4a3c88',2.9);oval(ctx,x,y,11,5,color,1.7);
      }
      players.push({x,y,team,player,frame,facing,carrier,i});
    }
    s.team.forEach((p,i)=>add(p,after?.team[i],'home',i));
    s.rivals.forEach((p,i)=>add(p,after?.rivals[i],'away',i));
    add(s.keeper,after?.keeper,'keeper',0);
    players.sort((a,b)=>a.y-b.y).forEach(({x,y,team,player,frame,facing,carrier,i})=>{
      ctx.save();ctx.translate(x,y);
      paintPlayer(ctx,team,player.n,frame,facing,(player.n+i*2)%10);
      if(carrier){
        ctx.translate(0,-29+osc);
        for(let v=0;v<6;v++){
          ctx.fillStyle='#172438';ctx.fillRect(v-6,v-5,13-v*2,2);
          ctx.fillStyle=f.defend?'#ff7062':'#ffdf29';ctx.fillRect(v-5,v-5,11-v*2,1);
        }
      }
      ctx.restore();
    });
    let pos=screen(s.ball),z=0;
    if(moving) {
      const k=action.via?t<.6?t/.6:(t-.6)/.4:t;
      const start=action.via&&t>=.6?action.via:action.from;
      const end=action.via&&t<.6?action.via:action.to;
      pos=screen(mix(start,end,k));
      z=Math.sin(k*Math.PI)*Math.min(10,distance(start,end)*.18);
      if(!action.via && t<.7)pos.x+=8*(1-t/.7);
    } else if(!s.result)pos.x+=8;
    ball(pos,z);
    if(s.result?.win && !ui.reduced && now-ui.celebrate<1750){
      const dt=(now-ui.celebrate)/1750;
      ctx.save();ctx.globalAlpha=Math.min(1,(1-dt)*4);
      for(let i=0;i<85;i++){
        ctx.fillStyle=['#ffdb25','#fff2ac','#7ad5fc','#f6965a'][i%4];
        ctx.fillRect(Math.floor(((i*37)%w)+8*Math.sin(dt*10+i)),Math.floor((dt*1.7-(i%17)*.04)*h),2,4);
      }
      ctx.restore();
    }
  }
  resize();
  new ResizeObserver(resize).observe(canvas);
  return {draw,hit,pointer,field,screen};
};
