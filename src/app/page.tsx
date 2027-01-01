"use client";

import { useEffect, useState } from "react";

const wish = "May 2027 bring you quiet confidence, unexpected joy, meaningful moments, and the courage to begin again. May you find beauty in the little things, strength in the difficult ones, and countless reasons to smile. Here's to new dreams, good people, and a year that feels truly yours.";
const shareUrl = "https://yoarpan.vercel.app/";

function Sparkles() {
  return <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 2.5 29.7 18.3 45.5 24 29.7 29.7 24 45.5 18.3 29.7 2.5 24 18.3 18.3 24 2.5Z" fill="currentColor"/><path d="m39 3 2.2 5.8L47 11l-5.8 2.2L39 19l-2.2-5.8L31 11l5.8-2.2L39 3Z" fill="currentColor" opacity=".55"/></svg>;
}
function ArrowIcon(){return <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11m-4-4 4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>;}

export default function Home(){
  const [clock,setClock]=useState("--:--:--");
  const [date,setDate]=useState("THURSDAY · JANUARY 01");
  const [pulse,setPulse]=useState(0);
  const [copied,setCopied]=useState(false);
  useEffect(()=>{
    const update=()=>{const now=new Date();setClock(new Intl.DateTimeFormat("en-IN",{timeZone:"Asia/Kolkata",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:false}).format(now));setDate(new Intl.DateTimeFormat("en-IN",{timeZone:"Asia/Kolkata",weekday:"long",month:"long",day:"2-digit"}).format(now).toUpperCase().replace(","," ·"));};
    update();const id=window.setInterval(update,1000);return()=>window.clearInterval(id);
  },[]);
  useEffect(()=>{
    const canvas=document.querySelector<HTMLCanvasElement>(".celebration-field");
    const ctx=canvas?.getContext("2d");
    if(!canvas||!ctx)return;
    let raf=0,last=0,w=0,h=0;
    type Particle={x:number;y:number;vx:number;vy:number;life:number;size:number;hue:number};
    let particles:Particle[]=[];
    const resize=()=>{const dpr=Math.min(devicePixelRatio||1,1.5);w=innerWidth;h=innerHeight;canvas.width=w*dpr;canvas.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);};
    const burst=(x:number,y:number)=>{for(let i=0;i<100;i++){const a=Math.random()*Math.PI*2,s=1+Math.random()*4.5;particles.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:48+Math.random()*40,size:1+Math.random()*2.4,hue:[38,175,205,275,330][i%5]});}};
    const onBurst=(e:Event)=>{const p=(e as CustomEvent<{x:number;y:number}>).detail;if(p)burst(p.x,p.y);};
    const draw=(t:number)=>{raf=requestAnimationFrame(draw);if(document.hidden||t-last<30)return;last=t;ctx.clearRect(0,0,w,h);let alive:Particle[]=[];for(const p of particles){p.x+=p.vx;p.y+=p.vy;p.vy+=.035;p.vx*=.99;p.life--;if(p.life<=0)continue;alive.push(p);ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fillStyle="hsla("+p.hue+",95%,75%,"+Math.min(1,p.life/50)+")";ctx.fill();}particles=alive.slice(-420);};
    resize();addEventListener("resize",resize);addEventListener("newyear-burst",onBurst);raf=requestAnimationFrame(draw);
    return()=>{cancelAnimationFrame(raf);removeEventListener("resize",resize);removeEventListener("newyear-burst",onBurst);};
  },[]);
  const celebrate=()=>{setPulse(v=>v+1);window.dispatchEvent(new CustomEvent("newyear-burst",{detail:{x:innerWidth*(.2+Math.random()*.6),y:innerHeight*(.18+Math.random()*.35)}}));};
  const copyLink=async()=>{try{await navigator.clipboard.writeText(shareUrl);setCopied(true);window.setTimeout(()=>setCopied(false),2200);}catch{window.location.href="https://wa.me/?text="+encodeURIComponent("A little wish for your 2027 ✨ "+shareUrl);}};
  return <main className="experience">
    <div className="ambient ambient-one"/><div className="ambient ambient-two"/><div className="ambient ambient-three"/><div className="grain"/>
    <canvas className="celebration-field" aria-hidden="true"/>
    <header className="topbar">
      <a className="wordmark" href={shareUrl} aria-label="A New Chapter home"><span className="wordmark-symbol"><Sparkles/></span><span>A NEW CHAPTER<span className="wordmark-sub">A NOTE FROM ARPAN</span></span></a>
      <div className="live-pill"><span className="live-dot"/><span>KOLKATA, INDIA</span><b>{clock}</b><span className="live-zone">IST</span></div>
    </header>
    <section className="hero">
      <div className="hero-copy">
        <div className="eyebrow"><span/> THE FIRST PAGE OF SOMETHING GOOD <span className="eyebrow-line"/></div>
        <h1>Make room<br/>for <em>magic.</em></h1>
        <p className="hero-intro">A fresh chapter. A little more courage. A thousand small reasons to feel alive. Here's to everything waiting to find you in 2027.</p>
        <div className="hero-actions">
          <a className="primary-action" href={"https://wa.me/?text="+encodeURIComponent("Wishing you a beautiful 2027! ✨ "+wish+" "+shareUrl)} target="_blank" rel="noopener noreferrer"><span>PASS THE GOOD ON</span><ArrowIcon/></a>
          <button className="secondary-action" onClick={celebrate} type="button"><Sparkles/><span>MAKE SOME MAGIC</span></button>
        </div>
        <div className="hero-footnote"><span className="footnote-line"/> A LITTLE OPTIMISM GOES A LONG WAY <span>✳</span></div>
      </div>
      <div className="art-stage" aria-label="A glowing 2027 celebration artwork">
        <div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="orbit orbit-c"/>
        <div className="year-art">
          <div className="year-art-top"><span>THE YEAR AHEAD</span><span>NO. 027</span></div>
          <div className="year-art-number">20<span>27</span></div>
          <div className="year-art-bottom"><span>NEW LIGHT. NEW STORIES.</span><Sparkles/></div>
        </div>
        <div className="floating-note note-one"><span className="note-icon">✳</span><span>BE HERE<br/><b>NOW</b></span></div>
        <div className="floating-note note-two"><span className="note-icon">↗</span><span>GOOD THINGS<br/><b>TAKE ROOT</b></span></div>
        <div className="date-stamp"><span>{date}</span><b>2027</b></div>
      </div>
    </section>
    <section className="wish-strip">
      <div className="wish-heading"><span className="wish-index">01 / A WISH</span><span className="wish-rule"/><span className="wish-signature">WITH LOVE, ARPAN</span></div>
      <p>{wish}</p>
      <div className="wish-footer"><span>FOR YOU, WHEREVER YOU ARE.</span><button type="button" onClick={copyLink}>{copied?"LINK COPIED ✓":"COPY THIS LITTLE MOMENT ↗"}</button></div>
    </section>
    <footer className="bottomline"><span>© 2027 · MADE WITH A LITTLE EXTRA SPARK</span><span>HERE'S TO THE NEXT CHAPTER <b>✳</b></span></footer>
  </main>;
}
