"use client";

import { useEffect, useRef, useState } from "react";

type Spark = {x:number;y:number;vx:number;vy:number;life:number;max:number;hue:number;size:number};
const newYear = new Date("2027-01-01T00:00:00+05:30").getTime();

function Fireworks() {
  const ref=useRef<HTMLCanvasElement>(null);
  useEffect(()=>{
    const canvas=ref.current,ctx=canvas?.getContext("2d");
    if(!canvas||!ctx)return;
    let raf=0,lastTime=0,tick=0,lastLaunch=0;
    let sparks:Spark[]=[];
    let rockets:{x:number;y:number;tx:number;ty:number;speed:number;hue:number}[]=[];
    const resize=()=>{const dpr=Math.min(devicePixelRatio||1,1.25);canvas.width=Math.round(innerWidth*dpr);canvas.height=Math.round(innerHeight*dpr);ctx.setTransform(dpr,0,0,dpr,0,0)};
    const launch=(x?:number,y?:number)=>{const tx=x??innerWidth*(.08+Math.random()*.84),ty=y??innerHeight*(.07+Math.random()*.7);rockets.push({x:tx+(Math.random()-.5)*120,y:innerHeight+8,tx,ty,speed:5+Math.random()*2,hue:[42,48,195,215,280][Math.floor(Math.random()*5)]})};
    const explode=(x:number,y:number,hue:number)=>{const n=48+Math.floor(Math.random()*20);for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,s=1.2+Math.random()*4.1;sparks.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:55+Math.random()*30,max:85,hue:hue+(Math.random()-.5)*24,size:.8+Math.random()*1.7})}};
    const draw=(time:number)=>{raf=requestAnimationFrame(draw);if(document.hidden||time-lastTime<30)return;lastTime=time;tick++;ctx.clearRect(0,0,innerWidth,innerHeight);ctx.globalCompositeOperation="lighter";
      if(tick-lastLaunch>58){launch();lastLaunch=tick}
      const active:typeof rockets=[];for(const r of rockets){r.y-=r.speed;r.x+=(r.tx-r.x)*.018;if(r.y<=r.ty+4)explode(r.tx,r.ty,r.hue);else{active.push(r);ctx.beginPath();ctx.moveTo(r.x,r.y+18);ctx.lineTo(r.x,r.y);ctx.strokeStyle=`hsla(${r.hue},100%,78%,.8)`;ctx.lineWidth=1.5;ctx.stroke()}}rockets=active;
      sparks=sparks.filter(p=>p.life>0);for(const p of sparks){p.x+=p.vx;p.y+=p.vy;p.vy+=.028;p.vx*=.987;p.vy*=.987;p.life--;const a=Math.max(0,p.life/p.max);ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fillStyle=`hsla(${p.hue},100%,${66+a*22}%,${a})`;ctx.fill()}
      ctx.globalCompositeOperation="source-over"};
    resize();addEventListener("resize",resize);launch(innerWidth*.18,innerHeight*.25);launch(innerWidth*.8,innerHeight*.2);launch(innerWidth*.53,innerHeight*.1);raf=requestAnimationFrame(draw);
    return()=>{cancelAnimationFrame(raf);removeEventListener("resize",resize)};
  },[]);
  return <canvas ref={ref} className="fireworks" aria-hidden="true"/>;
}

function Countdown(){
  const [now,setNow]=useState(0);
  useEffect(()=>{setNow(Date.now());const id=window.setInterval(()=>setNow(Date.now()),1000);return()=>clearInterval(id)},[]);
  const ms=Math.max(0,newYear-now);
  const units=[{n:Math.floor(ms/86400000),l:"DAYS"},{n:Math.floor(ms/3600000)%24,l:"HOURS"},{n:Math.floor(ms/60000)%60,l:"MINUTES"},{n:Math.floor(ms/1000)%60,l:"SECONDS"}];
  return <div className="countdown">{now>=newYear?<div className="arrived">THE YEAR IS HERE <span>✦</span></div>:units.map(u=><div className="count-unit" key={u.l}><strong>{String(u.n).padStart(2,"0")}</strong><span>{u.l}</span></div>)}</div>;
}

function WhatsAppIcon(){return <svg viewBox="0 0 32 32" aria-label="WhatsApp" role="img"><path fill="currentColor" d="M16 2.5A13.3 13.3 0 0 0 4.6 22.7L2.8 29l6.5-1.7A13.3 13.3 0 1 0 16 2.5Z"/><path fill="#102019" d="M11.2 8.8c-.4-.8-.8-.8-1.2-.8h-1c-.4 0-.9.2-1.3.7-.5.5-1.7 1.6-1.7 4s1.8 4.7 2.1 5.1c.2.3 3.4 5.5 8.5 7.5 4.2 1.7 5.1 1.3 6 .9.9-.3 2.9-1.2 3.3-2.4.4-1.2.4-2.2.3-2.4-.1-.2-.5-.3-1-.6-.5-.2-2.9-1.4-3.4-1.6-.4-.1-.8-.2-1.1.3-.4.5-1.3 1.6-1.6 1.9-.3.4-.6.4-1.1.1-.5-.2-2.1-.8-4-2.5-1.5-1.3-2.5-2.9-2.8-3.4-.3-.5 0-.8.2-1 .2-.2.5-.6.8-.9.2-.3.3-.5.5-.9.2-.3.1-.6 0-.9-.1-.2-1-2.6-1.4-3.6Z"/></svg>}

export default function Home(){
  const message="May 2027 bring you quiet confidence, unexpected joy, meaningful moments, and the courage to begin again. May you find beauty in the little things, strength in the difficult ones, and countless reasons to smile. Here's to new dreams, good people, and a year that feels truly yours.";
  return <main className="newyear">
    <Fireworks/>
    <div className="back-glow glow-a"/><div className="back-glow glow-b"/>
    <section className="content">
      <div className="year-heading"><span className="heading-line"/><span className="heading-label">A NEW BEGINNING</span><span className="heading-line"/></div>
      <h1>HAPPY NEW YEAR <em>2027</em></h1>
      <div className="count-card"><div className="count-top"><span className="count-live"/><span>COUNTDOWN TO MIDNIGHT</span><span className="count-zone">IST · UTC +5:30</span></div><Countdown/></div>
      <article className="tweet">
        <div className="tweet-top"><div className="avatar-wrap"><img src="https://github.com/realarpan.png" alt="Arpan's profile picture"/></div><div className="identity"><div className="name-line"><strong>Arpan</strong><span className="verified">✦</span><span className="handle">@realarpan</span></div><span className="post-label">A NEW YEAR NOTE</span></div><div className="whatsapp-badge"><WhatsAppIcon/></div></div>
        <div className="tweet-divider"/>
        <p className="tweet-message">{message}</p>
        <div className="tweet-bottom"><span className="tweet-spark">✧</span><span>WISHING YOU A BEAUTIFUL 2027</span><span className="tweet-spark">✧</span></div>
      </article>
      <div className="closing-note">WITH WARM WISHES <span>·</span> ARPAN</div>
    </section>
  </main>;
}
