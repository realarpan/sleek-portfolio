"use client";

import { useEffect, useRef, useState } from "react";

type Spark = { x:number;y:number;vx:number;vy:number;life:number;max:number;hue:number;size:number };
type Rocket = { x:number;y:number;tx:number;ty:number;speed:number;hue:number };
const newYear = new Date("2027-01-01T00:00:00+05:30").getTime();
const wish = "May 2027 bring you quiet confidence, unexpected joy, meaningful moments, and the courage to begin again. May you find beauty in the little things, strength in the difficult ones, and countless reasons to smile. Here's to new dreams, good people, and a year that feels truly yours.";

function CelebrationCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d", { alpha:true });
    if (!canvas || !ctx) return;
    let raf = 0, lastPaint = 0, frame = 0, lastLaunch = 0, pointerX = 0, pointerY = 0;
    let embers: {x:number;y:number;vx:number;vy:number;r:number;a:number;phase:number}[] = [];
    let sparks: Spark[] = [];
    let rockets: Rocket[] = [];
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.15);
      canvas.width = Math.round(window.innerWidth*dpr);
      canvas.height = Math.round(window.innerHeight*dpr);
      ctx.setTransform(dpr,0,0,dpr,0,0);
      if (!embers.length) for(let i=0;i<46;i++) embers.push({x:Math.random()*window.innerWidth,y:Math.random()*window.innerHeight,vx:(Math.random()-.5)*.18,vy:-.12-Math.random()*.28,r:.5+Math.random()*1.8,a:.12+Math.random()*.34,phase:Math.random()*Math.PI*2});
    };
    const launch = (x?:number,y?:number) => {
      const tx=x ?? window.innerWidth*(.08+Math.random()*.84);
      const ty=y ?? window.innerHeight*(.08+Math.random()*.65);
      rockets.push({x:tx+(Math.random()-.5)*110,y:window.innerHeight+8,tx,ty,speed:4.5+Math.random()*2,hue:[38,44,48,205,220][Math.floor(Math.random()*5)]});
    };
    const burst = (x:number,y:number,hue:number,count=58) => {
      for(let i=0;i<count;i++){const angle=Math.random()*Math.PI*2,speed=1.1+Math.random()*4.2;sparks.push({x,y,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed,life:48+Math.random()*38,max:86,hue:hue+(Math.random()-.5)*22,size:.8+Math.random()*1.7});}
    };
    const onSparkler = () => {const x=window.innerWidth*(.25+Math.random()*.5),y=window.innerHeight*(.25+Math.random()*.35);burst(x,y,Math.random()<.5?42:48,110);launch(x,y)};
    const onNewYear = () => {for(let i=0;i<5;i++)window.setTimeout(()=>{launch(window.innerWidth*(.12+i*.19),window.innerHeight*(.12+Math.random()*.25));burst(window.innerWidth*(.12+i*.19),window.innerHeight*(.18+Math.random()*.3),42+i*5,90)},i*170)};
    const onPointer = (e:PointerEvent) => {pointerX=(e.clientX/window.innerWidth-.5)*2;pointerY=(e.clientY/window.innerHeight-.5)*2};
    const draw = (time:number) => {
      raf=requestAnimationFrame(draw);
      if(document.hidden || time-lastPaint<(reduced?100:32)) return;
      lastPaint=time;frame++;
      ctx.clearRect(0,0,window.innerWidth,window.innerHeight);
      for(const p of embers){
        p.x+=p.vx+pointerX*.09;p.y+=p.vy+pointerY*.025;p.phase+=.012;
        if(p.y<-8){p.y=window.innerHeight+8;p.x=Math.random()*window.innerWidth}
        if(p.x<-8)p.x=window.innerWidth+8;if(p.x>window.innerWidth+8)p.x=-8;
        const alpha=p.a*(.7+.3*Math.sin(p.phase));
        ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle="rgba(231,196,139,"+alpha+")";ctx.fill();
      }
      if(!reduced){
        if(frame-lastLaunch>78){launch();lastLaunch=frame}
        ctx.globalCompositeOperation="lighter";
        const active:Rocket[]=[];
        for(const r of rockets){r.y-=r.speed;r.x+=(r.tx-r.x)*.018;if(r.y<=r.ty+4)burst(r.tx,r.ty,r.hue);else{active.push(r);ctx.beginPath();ctx.moveTo(r.x,r.y+15);ctx.lineTo(r.x,r.y);ctx.strokeStyle="hsla("+r.hue+",85%,78%,.78)";ctx.lineWidth=1.35;ctx.stroke()}}
        rockets=active;
        sparks=sparks.filter(p=>p.life>0);
        for(const p of sparks){p.x+=p.vx;p.y+=p.vy;p.vy+=.03;p.vx*=.986;p.vy*=.986;p.life--;const alpha=Math.max(0,p.life/p.max);ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fillStyle="hsla("+p.hue+",90%,"+(68+alpha*15)+"%,"+alpha+")";ctx.fill()}
        ctx.globalCompositeOperation="source-over";
      }
    };
    resize();window.addEventListener("resize",resize);window.addEventListener("pointermove",onPointer,{passive:true});
    window.addEventListener("light-sparkler",onSparkler);window.addEventListener("new-year-moment",onNewYear);
    if(!reduced){launch(window.innerWidth*.2,window.innerHeight*.24);launch(window.innerWidth*.8,window.innerHeight*.2)}
    raf=requestAnimationFrame(draw);
    return()=>{cancelAnimationFrame(raf);window.removeEventListener("resize",resize);window.removeEventListener("pointermove",onPointer);window.removeEventListener("light-sparkler",onSparkler);window.removeEventListener("new-year-moment",onNewYear)};
  },[]);
  return <canvas ref={canvasRef} className="atmosphere-canvas" aria-hidden="true"/>;
}

function Countdown(){
  const [now,setNow]=useState(0);
  const celebrated=useRef(false);
  useEffect(()=>{setNow(Date.now());const id=window.setInterval(()=>setNow(Date.now()),1000);return()=>window.clearInterval(id)},[]);
  const reached=now>=newYear;
  useEffect(()=>{if(reached&&!celebrated.current){celebrated.current=true;window.dispatchEvent(new Event("new-year-moment"))}},[reached]);
  const remaining=Math.max(0,newYear-now);
  const values=reached?[0,0,0,0]:[Math.floor(remaining/86400000),Math.floor(remaining/3600000)%24,Math.floor(remaining/60000)%60,Math.floor(remaining/1000)%60];
  const labels=["DAYS","HOURS","MINUTES","SECONDS"];
  return <div className={"countdown-grid "+(reached?"is-arrived":"")} role="timer" aria-label={reached?"Welcome to 2027":"Countdown to midnight"}>
    <div className="countdown-caption">{reached?"WELCOME TO 2027":"COUNTDOWN TO MIDNIGHT"}</div>
    <div className="countdown-values">{values.map((value,index)=><div className="count-unit" key={labels[index]}><span className="digit-window"><strong className="digit" key={value}>{String(value).padStart(2,"0")}</strong></span><span className="unit-label">{labels[index]}</span></div>)}</div>
    <div className="countdown-foot"><span className="countdown-live"/><span>{reached?"A NEW CHAPTER IS HERE":"KOLKATA · INDIA · IST"}</span></div>
  </div>;
}

function WhatsAppIcon(){return <svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 2.5A13.3 13.3 0 0 0 4.6 22.7L2.8 29l6.5-1.7A13.3 13.3 0 1 0 16 2.5Z"/><path fill="#102019" d="M11.2 8.8c-.4-.8-.8-.8-1.2-.8h-1c-.4 0-.9.2-1.3.7-.5.5-1.7 1.6-1.7 4s1.8 4.7 2.1 5.1c.2.3 3.4 5.5 8.5 7.5 4.2 1.7 5.1 1.3 6 .9.9-.3 2.9-1.2 3.3-2.4.4-1.2.4-2.2.3-2.4-.1-.2-.5-.3-1-.6-.5-.2-2.9-1.4-3.4-1.6-.4-.1-.8-.2-1.1.3-.4.5-1.3 1.6-1.6 1.9-.3.4-.6.4-1.1.1-.5-.2-2.1-.8-4-2.5-1.5-1.3-2.5-2.9-2.8-3.4-.3-.5 0-.8.2-1 .2-.2.5-.6.8-.9.2-.3.3-.5.5-.9.2-.3.1-.6 0-.9-.1-.2-1-2.6-1.4-3.6Z"/></svg>}

export default function Home(){
  const shareUrl="https://wa.me/?text="+encodeURIComponent(wish+" — Arpan");
  const lightSparkler=()=>window.dispatchEvent(new Event("light-sparkler"));
  return <main className="newyear">
    <CelebrationCanvas/>
    <div className="aurora aurora-indigo"/><div className="aurora aurora-champagne"/>
    <div className="grain" aria-hidden="true"/>
    <section className="content">
      <div className="year-heading"><span className="heading-line"/><span className="heading-label">A NEW BEGINNING</span><span className="heading-line"/></div>
      <h1>HAPPY NEW YEAR <em>2027</em></h1>
      <Countdown/>
      <article className="tweet" aria-label="New Year wish from Arpan">
        <div className="tweet-top">
          <div className="avatar-wrap"><img src="https://github.com/realarpan.png" alt="Arpan's profile picture"/></div>
          <div className="identity"><div className="name-line"><strong>Arpan</strong><span className="verified" aria-label="Verified">✦</span><span className="handle">· @realarpan</span></div><span className="post-label">A NEW YEAR NOTE</span></div>
          <a className="whatsapp-share" href={shareUrl} target="_blank" rel="noopener noreferrer" aria-label="Share wish on WhatsApp" title="Share wish on WhatsApp"><WhatsAppIcon/><span>Share wish</span></a>
        </div>
        <div className="tweet-divider"/>
        <p className="tweet-message">{wish}</p>
        <div className="tweet-bottom"><span className="tweet-spark">✧</span><span>WISHING YOU A BEAUTIFUL 2027</span><span className="tweet-spark">✧</span></div>
      </article>
      <button className="sparkler-button" type="button" onClick={lightSparkler}><span className="sparkler-icon">✧</span> LIGHT A SPARKLER <span className="button-arrow">↗</span></button>
    </section>
  </main>;
}
