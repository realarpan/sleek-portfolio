"use client";

import { useEffect, useRef, useState } from "react";

type Particle = { x:number; y:number; vx:number; vy:number; life:number; max:number; hue:number; size:number };
const target = new Date("2027-01-01T00:00:00+05:30").getTime();

function Fireworks() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    let raf = 0, frame = 0, lastLaunch = 0, lastPaint = 0;
    let particles: Particle[] = [];
    let rockets: {x:number;y:number;tx:number;ty:number;hue:number;speed:number}[] = [];
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      canvas.width = Math.round(innerWidth*dpr); canvas.height = Math.round(innerHeight*dpr);
      canvas.style.width = innerWidth+"px"; canvas.style.height = innerHeight+"px";
      ctx.setTransform(dpr,0,0,dpr,0,0);
    };
    const launch = (x?:number,y?:number) => {
      const tx=x ?? innerWidth*(.16+Math.random()*.68), ty=y ?? innerHeight*(.08+Math.random()*.38);
      rockets.push({x:tx+(Math.random()-.5)*100,y:innerHeight+5,tx,ty,hue:Math.random()<.5?Math.random()*38+35:Math.random()*45+185,speed:5+Math.random()*2});
    };
    const burst = (x:number,y:number,hue:number) => {
      for(let i=0;i<38;i++){const a=Math.random()*Math.PI*2,s=1+Math.random()*3.6;particles.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:48+Math.random()*28,max:76,hue:hue+(Math.random()-.5)*18,size:1+Math.random()*1.5});}
    };
    const draw = (time:number) => {
      raf=requestAnimationFrame(draw);
      if(document.hidden || time-lastPaint<32) return;
      lastPaint=time; frame++;
      ctx.clearRect(0,0,innerWidth,innerHeight);
      ctx.globalCompositeOperation="lighter";
      if(frame-lastLaunch>100){launch();lastLaunch=frame;}
      const moving: typeof rockets=[];
      for(const r of rockets){r.y-=r.speed;r.x+=(r.tx-r.x)*.018;if(r.y<=r.ty+5)burst(r.tx,r.ty,r.hue);else{moving.push(r);ctx.beginPath();ctx.moveTo(r.x,r.y+13);ctx.lineTo(r.x,r.y);ctx.strokeStyle=`hsla(${r.hue},100%,76%,.65)`;ctx.lineWidth=1.4;ctx.stroke();}}
      rockets=moving; particles=particles.filter(p=>p.life>0);
      for(const p of particles){p.x+=p.vx;p.y+=p.vy;p.vy+=.03;p.vx*=.987;p.vy*=.987;p.life--;ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fillStyle=`hsla(${p.hue},100%,75%,${Math.max(0,p.life/p.max)})`;ctx.fill();}
      ctx.globalCompositeOperation="source-over";
    };
    resize(); window.addEventListener("resize",resize);
    launch(innerWidth*.24,innerHeight*.24); launch(innerWidth*.76,innerHeight*.18);
    raf=requestAnimationFrame(draw);
    const click=(e:PointerEvent)=>launch(e.clientX,e.clientY);
    window.addEventListener("pointerdown",click);
    return()=>{cancelAnimationFrame(raf);window.removeEventListener("resize",resize);window.removeEventListener("pointerdown",click);};
  },[]);
  return <canvas ref={canvasRef} className="fireworks" aria-hidden="true"/>;
}

function Countdown() {
  const [now,setNow]=useState(0);
  useEffect(()=>{setNow(Date.now());const id=window.setInterval(()=>setNow(Date.now()),1000);return()=>clearInterval(id);},[]);
  const diff=Math.max(0,target-now);
  const parts=[{label:"DAYS",value:Math.floor(diff/86400000)},{label:"HOURS",value:Math.floor(diff/3600000)%24},{label:"MINUTES",value:Math.floor(diff/60000)%60},{label:"SECONDS",value:Math.floor(diff/1000)%60}];
  return <div className="countdown" aria-label="Countdown to 2027">{now>=target?<div className="arrived">2027 IS HERE <span>✦</span></div>:parts.map(p=><div className="time-unit" key={p.label}><strong>{String(p.value).padStart(2,"0")}</strong><span>{p.label}</span></div>)}</div>;
}

function WhatsAppMark() {
  return <svg className="whatsapp-mark" viewBox="0 0 64 64" role="img" aria-label="WhatsApp">
    <path d="M32 5.5A25.5 25.5 0 0 0 10.2 44.2L6.8 57.3l13.4-3.5A25.5 25.5 0 1 0 32 5.5Z" fill="currentColor" opacity=".95"/>
    <path d="M23.1 19.4c-.7-1.5-1.4-1.5-2.1-1.5h-1.8c-.6 0-1.5.2-2.3 1.1-.8.9-3 2.9-3 7.1s3.1 8.2 3.5 8.8c.4.6 6 9.6 14.8 13.1 7.3 2.9 8.8 2.3 10.4 2.1 1.6-.2 5.1-2.1 5.8-4.2.7-2.1.7-3.9.5-4.2-.2-.4-.8-.6-1.7-1.1-.9-.4-5.1-2.5-5.9-2.8-.8-.3-1.4-.4-2 .5-.6.9-2.3 2.8-2.8 3.4-.5.6-1 .7-1.9.2-.9-.4-3.7-1.4-7-4.4-2.6-2.3-4.4-5.1-4.9-6-.5-.9 0-1.4.4-1.8.4-.4.9-1 1.3-1.5.4-.5.6-.9.9-1.5.3-.6.1-1.1-.1-1.5-.2-.4-1.8-4.6-2.5-6.3Z" fill="#101a17"/>
  </svg>;
}

export default function Home() {
  const wish = "May 2027 bring you quiet confidence, unexpected joy, meaningful moments, and the courage to begin again. May you find beauty in the little things, strength in the difficult ones, and countless reasons to smile. Here's to new dreams, good people, and a year that feels truly yours.";
  return <main className="greeting-page">
    <Fireworks/>
    <div className="aurora aurora-left"/><div className="aurora aurora-right"/>
    <header className="topline"><span className="topline-mark">✳</span><span>A NEW CHAPTER BEGINS</span><span className="topline-year">TWENTY · TWENTY SEVEN</span></header>
    <section className="greeting">
      <div className="headline">
        <p className="eyebrow"><span/> A TOAST TO WHAT'S NEXT <span/></p>
        <h1>HAPPY NEW YEAR <em>2027</em></h1>
        <div className="countdown-frame"><span className="countdown-caption">THE YEAR BEGINS IN</span><Countdown/><span className="timezone">KOLKATA · INDIA · IST</span></div>
      </div>
      <div className="portrait-stage" aria-hidden="true">
        <div className="portrait-halo"/>
        <div className="portrait-ring"><img src="https://github.com/realarpan.png" alt=""/></div>
        <div className="portrait-shade"/>
        <div className="whatsapp-orbit"><WhatsAppMark/></div>
      </div>
      <article className="wish-panel">
        <div className="panel-top"><span>✦</span><span>A WISH FOR YOU</span><span>✦</span></div>
        <p className="wish-message">{wish}</p>
        <div className="signoff"><span className="sign-line"/><span className="sign-name">— Arpan</span><span className="sign-spark">✧</span></div>
      </article>
    </section>
    <div className="bottom-note"><span>GOOD THINGS ARE ON THEIR WAY</span><span className="bottom-star">✦</span><span>MAKE THIS YEAR YOURS</span></div>
  </main>;
}
