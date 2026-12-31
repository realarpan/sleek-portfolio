"use client";

import { useEffect, useRef, useState } from "react";

type Particle = { x:number; y:number; vx:number; vy:number; life:number; max:number; hue:number; size:number; };
const target = new Date("2027-01-01T00:00:00+05:30").getTime();

function Fireworks() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let width = 0, height = 0, frame = 0, lastLaunch = 0;
    let particles: Particle[] = [];
    let rockets: {x:number;y:number;tx:number;ty:number;hue:number;speed:number}[] = [];
    let raf = 0;
    const resize = () => { width = canvas.width = window.innerWidth * Math.min(devicePixelRatio || 1, 2); height = canvas.height = window.innerHeight * Math.min(devicePixelRatio || 1, 2); canvas.style.width = window.innerWidth+"px"; canvas.style.height = window.innerHeight+"px"; ctx.setTransform(Math.min(devicePixelRatio || 1,2),0,0,Math.min(devicePixelRatio || 1,2),0,0); };
    const launch = (x?:number,y?:number) => {
      const w = window.innerWidth, h = window.innerHeight;
      const tx = x ?? w*(.12+Math.random()*.76), ty = y ?? h*(.12+Math.random()*.48);
      rockets.push({x:tx+(Math.random()-.5)*130,y:h+8,tx,ty,hue:Math.random()<.5?Math.random()*45+35:Math.random()*65+185,speed:5+Math.random()*2});
    };
    const burst = (x:number,y:number,hue:number) => {
      const count = 62 + Math.floor(Math.random()*34);
      for(let i=0;i<count;i++){const a=Math.random()*Math.PI*2,s=1.1+Math.random()*4.4;particles.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:55+Math.random()*35,max:90,hue:hue+(Math.random()-.5)*22,size:1+Math.random()*1.8});}
    };
    const draw = () => {
      frame++;
      ctx.clearRect(0,0,window.innerWidth,window.innerHeight);
      ctx.globalCompositeOperation="lighter";
      if(frame-lastLaunch>52){launch();lastLaunch=frame;}
      const activeRockets = [] as typeof rockets;
      for(const r of rockets){r.y-=r.speed; r.x+=(r.tx-r.x)*.018; ctx.beginPath();ctx.moveTo(r.x,r.y+15);ctx.lineTo(r.x,r.y);ctx.strokeStyle=`hsla(${r.hue},100%,75%,.8)`;ctx.lineWidth=1.5;ctx.stroke();if(r.y<=r.ty+5)burst(r.tx,r.ty,r.hue);else activeRockets.push(r);}
      rockets = activeRockets;
      particles=particles.filter(p=>p.life>0);
      for(const p of particles){p.x+=p.vx;p.y+=p.vy;p.vy+=.035;p.vx*=.987;p.vy*=.987;p.life--;const alpha=Math.max(0,p.life/p.max);ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fillStyle=`hsla(${p.hue},100%,${65+alpha*20}%,${alpha})`;ctx.shadowBlur=12;ctx.shadowColor=`hsla(${p.hue},100%,65%,.8)`;ctx.fill();}
      ctx.shadowBlur=0;ctx.globalCompositeOperation="source-over";
      raf=requestAnimationFrame(draw);
    };
    resize(); window.addEventListener("resize",resize); launch(window.innerWidth*.28,window.innerHeight*.27);launch(window.innerWidth*.73,window.innerHeight*.2); draw();
    const onClick=(e:MouseEvent)=>{launch(e.clientX,e.clientY);};
    window.addEventListener("pointerdown",onClick);
    return()=>{cancelAnimationFrame(raf);window.removeEventListener("resize",resize);window.removeEventListener("pointerdown",onClick);};
  },[]);
  return <canvas ref={canvasRef} className="fireworks" aria-hidden="true"/>;
}

function Countdown() {
  const [now,setNow]=useState(0);
  useEffect(()=>{setNow(Date.now());const id=window.setInterval(()=>setNow(Date.now()),1000);return()=>clearInterval(id);},[]);
  const diff=Math.max(0,target-now);
  const parts=[{label:"DAYS",value:Math.floor(diff/86400000)},{label:"HOURS",value:Math.floor(diff/3600000)%24},{label:"MINUTES",value:Math.floor(diff/60000)%60},{label:"SECONDS",value:Math.floor(diff/1000)%60}];
  return <div className="countdown" aria-label="Countdown to 2027">{now>=target?<div className="arrived">2027 HAS ARRIVED <span>✦</span></div>:parts.map(p=><div className="time-unit" key={p.label}><strong>{String(p.value).padStart(2,"0")}</strong><span>{p.label}</span></div>)}</div>;
}

export default function Home() {
  const [copied,setCopied]=useState(false);
  const [celebrate,setCelebrate]=useState(false);
  const wish="May 2027 bring you quiet confidence, unexpected joy, meaningful moments, and the courage to begin again. Here's to everything beautiful that's waiting ahead. — Arpan";
  async function copyWish(){try{await navigator.clipboard.writeText(wish);setCopied(true);window.setTimeout(()=>setCopied(false),2200);}catch{setCopied(false);}}
  return <main>
    <Fireworks/>
    <div className="ambient ambient-one"/><div className="ambient ambient-two"/>
    <nav className="nav glass"><a className="brand" href="#top"><span className="brand-mark">✳</span> ARPAN<span className="brand-dot">.</span></a><span className="nav-note">A LITTLE NOTE FOR A NEW BEGINNING</span><a className="nav-link" href="#wishes">THE WISH <span>↗</span></a></nav>
    <section className="hero" id="top">
      <div className="eyebrow"><span className="live-dot"/> THE NEXT CHAPTER STARTS NOW <span className="eyebrow-line"/></div>
      <div className="year-wrap"><div className="year-kicker">A FRESH PAGE. INFINITE POSSIBILITIES.</div><h1>HAPPY NEW<br/><span>YEAR</span> <em>2027</em></h1><div className="hero-star star-a">✳</div><div className="hero-star star-b">✦</div></div>
      <p className="hero-copy">Here’s to fresh beginnings, brighter days,<br className="desktop-break"/> and the magic of what comes next.</p>
      <div className="timer-shell glass"><div className="timer-heading"><span className="timer-icon">◷</span><span>COUNTING DOWN TO THE MOMENT</span><span className="timer-zone">IST · UTC+5:30</span></div><Countdown/></div>
      <div className="scroll-cue"><span/> SCROLL TO OPEN YOUR WISH</div>
    </section>
    <section className="wish-section" id="wishes">
      <div className="section-label">01 / A NOTE FROM THE HEART</div>
      <div className="wish-card glass">
        <div className="quote-mark">“</div>
        <p className="wish-title">May the year ahead<br/>feel <span>like possibility.</span></p>
        <p className="wish-body">May 2027 bring you quiet confidence, unexpected joy, meaningful moments, and the courage to begin again. May you find beauty in the little things, strength in the difficult ones, and reasons to smile in between. Here's to new dreams, good people, and a year that feels truly yours.</p>
        <div className="signature"><span className="signature-rule"/><div><small>WITH WARMEST WISHES,</small><strong>Arpan<span>.</span></strong></div><span className="signature-spark">✧</span></div>
        <button className="copy-button" onClick={copyWish}>{copied?"COPIED TO CLIPBOARD ✓":"COPY THIS WISH ↗"}</button>
      </div>
    </section>
    <section className="finale">
      <div className="finale-orbit">✦</div><p className="finale-overline">MAKE A LITTLE MAGIC</p><h2>New year.<br/><span>New light.</span></h2><p className="finale-copy">Whatever this year holds, may you meet it with wonder.</p>
      <button className="celebrate-button" onClick={()=>setCelebrate(v=>!v)}>{celebrate?"LET THE MAGIC CONTINUE ✦":"CELEBRATE 2027 ✦"}</button>
      {celebrate&&<p className="celebrate-note">A little sparkle for your new beginning. Happy New Year! ✨</p>}
    </section>
    <footer><span>© 2027 · MADE WITH GOOD WISHES</span><span className="footer-center">HAPPY NEW YEAR, FROM ARPAN <b>✳</b></span><a href="#top">BACK TO TOP ↑</a></footer>
  </main>;
}