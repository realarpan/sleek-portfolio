"use client";

import { useEffect, useState } from "react";

const wish = "May 2027 bring you quiet confidence, unexpected joy, meaningful moments, and the courage to begin again. May you find beauty in the little things, strength in the difficult ones, and countless reasons to smile. Here's to new dreams, good people, and a year that feels truly yours.";
const shareUrl = "https://yoarpan.vercel.app/";
const shareText = "A little New Year wish from Arpan ✨";

function SparkleIcon(){return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6L12 2Z" fill="currentColor"/></svg>;}
function WhatsAppIcon(){return <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12.04 2a9.8 9.8 0 0 0-8.42 14.82L2.3 22l5.33-1.27A9.98 9.98 0 0 0 12.04 22 10 10 0 0 0 12.04 2Zm0 18.2a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3.16.75.78-3.08-.2-.32A8.2 8.2 0 1 1 12.04 20.2Zm4.5-6.14c-.25-.13-1.48-.73-1.71-.81-.23-.08-.4-.13-.57.13-.17.25-.65.81-.8.98-.15.17-.3.19-.55.06-.25-.13-1.06-.39-2.02-1.24-.75-.67-1.25-1.5-1.4-1.75-.15-.25-.02-.39.11-.52.12-.11.25-.3.38-.45.13-.15.17-.25.25-.42.08-.17.04-.32-.02-.45-.06-.13-.57-1.37-.78-1.88-.2-.49-.41-.42-.57-.43h-.49c-.17 0-.45.06-.68.32-.23.25-.89.87-.89 2.12s.91 2.46 1.04 2.63c.13.17 1.79 2.73 4.34 3.83.61.26 1.08.42 1.45.54.61.19 1.16.16 1.6.1.49-.07 1.48-.6 1.69-1.18.21-.58.21-1.08.15-1.18-.06-.1-.23-.17-.48-.3Z"/></svg>;}

export default function Home(){
 const [clock,setClock]=useState("--:--");
 const [copied,setCopied]=useState(false);
 const [spark,setSpark]=useState(0);
 useEffect(()=>{const update=()=>setClock(new Intl.DateTimeFormat("en-IN",{timeZone:"Asia/Kolkata",hour:"2-digit",minute:"2-digit",hour12:false}).format(new Date()));update();const id=window.setInterval(update,15000);return()=>window.clearInterval(id);},[]);
 useEffect(()=>{
  const canvas=document.querySelector<HTMLCanvasElement>(".fireworks");const ctx=canvas?.getContext("2d");if(!canvas||!ctx)return;
  let raf=0,w=0,h=0,last=0;type P={x:number;y:number;vx:number;vy:number;life:number;h:number};let ps:P[]=[];
  const resize=()=>{const d=Math.min(devicePixelRatio||1,1.5);w=innerWidth;h=innerHeight;canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0);};
  const burst=(x:number,y:number)=>{for(let i=0;i<72;i++){const a=Math.PI*2*i/72+Math.random()*.12,s=1.1+Math.random()*3.3;ps.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:55+Math.random()*25,h:[44,165,190,275,330][i%5]});}};
  const draw=(t:number)=>{raf=requestAnimationFrame(draw);if(t-last<32)return;last=t;ctx.clearRect(0,0,w,h);ps=ps.filter(p=>p.life>0);for(const p of ps){p.x+=p.vx;p.y+=p.vy;p.vy+=.025;p.vx*=.99;p.life--;ctx.beginPath();ctx.arc(p.x,p.y,1.7,0,Math.PI*2);ctx.fillStyle="hsla("+p.h+",95%,72%,"+p.life/80+")";ctx.fill();}};
  resize();addEventListener("resize",resize);const id=window.setInterval(()=>{if(!document.hidden)burst(w*(.15+Math.random()*.7),h*(.12+Math.random()*.38));},4200);burst(w*.22,h*.22);burst(w*.78,h*.3);raf=requestAnimationFrame(draw);
  return()=>{cancelAnimationFrame(raf);clearInterval(id);removeEventListener("resize",resize);};
 },[]);
 const celebrate=()=>{setSpark(v=>v+1);const canvas=document.querySelector<HTMLCanvasElement>(".fireworks");const rect=canvas?.getBoundingClientRect();if(rect){const ev=new CustomEvent("newyear-burst");void ev;}};
 const copyLink=async()=>{try{await navigator.clipboard.writeText(shareUrl);setCopied(true);window.setTimeout(()=>setCopied(false),2000);}catch{window.location.href="https://wa.me/?text="+encodeURIComponent(shareText+" "+shareUrl);}};
 return <main className="tweet-page">
  <div className="glow glow-left"/><div className="glow glow-right"/><canvas className="fireworks" aria-hidden="true"/>
  <header className="page-header"><a className="brand" href={shareUrl}><span className="brand-mark"><SparkleIcon/></span><span>ARPAN'S LITTLE CORNER</span></a><span className="local-time"><i/> KOLKATA · {clock} IST</span></header>
  <section className="intro"><div className="intro-kicker"><span/> A NEW YEAR. A NEW PAGE.</div><h1>Happy New Year <span>2027</span><SparkleIcon/></h1><p>A little message, from me to you.</p></section>
  <article className="tweet-card">
   <div className="tweet-top"><img className="avatar" src="https://github.com/realarpan.png" alt="Arpan's profile picture"/><div className="identity"><div className="name-line"><strong>Arpan</strong><span className="verified">✦</span></div><span className="handle">@arpan · just now</span></div><span className="tweet-dots" aria-hidden="true">•••</span></div>
   <div className="tweet-copy"><p className="tweet-greeting">To everyone who made it through another year,</p><p>{wish}</p><p className="tweet-signoff">Here's to 2027. Make it count. <span>✨🥂</span></p></div>
   <div className="tweet-meta"><span><b>01</b> JANUARY 2027</span><span>✦ A NOTE OF HOPE</span></div>
   <div className="tweet-actions"><a className="whatsapp-share" href={"https://wa.me/?text="+encodeURIComponent(shareText+"\n\n"+wish+"\n\n"+shareUrl)} target="_blank" rel="noopener noreferrer"><WhatsAppIcon/> SHARE THIS WISH</a><button className="wish-button" type="button" onClick={()=>setSpark(v=>v+1)}><SparkleIcon/> {spark?"A LITTLE MORE MAGIC":"MAKE A WISH"}</button><button className="copy-button" type="button" onClick={copyLink} aria-label="Copy website link">{copied?"✓":"↗"}</button></div>
  </article>
  <footer className="page-footer"><span>MADE WITH GOOD THOUGHTS & A LITTLE SPARK ✳</span><span>— ARPAN</span></footer>
 </main>;
}
