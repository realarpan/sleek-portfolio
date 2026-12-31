"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Particle = { x:number; y:number; vx:number; vy:number; life:number; max:number; size:number; hue:number };
type Rocket = { x:number; y:number; tx:number; ty:number; speed:number; hue:number };
const target = new Date("2027-01-01T00:00:00+05:30").getTime();
const wish = "May 2027 bring you quiet confidence, unexpected joy, meaningful moments, and the courage to begin again. May you find beauty in the little things, strength in the difficult ones, and countless reasons to smile. Here's to new dreams, good people, and a year that feels truly yours.";

function CelebrationCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas=ref.current,ctx=canvas?.getContext("2d",{alpha:true,desynchronized:true});
    if(!canvas||!ctx)return;
    let raf=0,last=0,frame=0,launchAt=0,pointerX=0,pointerY=0,finale=false,flash=0,disposed=false;
    let dust:Particle[]=[],rockets:Rocket[]=[],sparks:Particle[]=[];
    const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const resize=()=>{const dpr=Math.min(devicePixelRatio||1,1);canvas.width=Math.round(innerWidth*dpr);canvas.height=Math.round(innerHeight*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);if(!dust.length)for(let i=0;i<38;i++)dust.push({x:Math.random()*innerWidth,y:Math.random()*innerHeight,vx:(Math.random()-.5)*.08,vy:-(.09+Math.random()*.24),life:1,max:1,size:.45+Math.random()*1.35,hue:36+Math.random()*12});};
    const burst=(x:number,y:number,hue=43,count=64)=>{const room=Math.max(0,320-sparks.length);for(let i=0;i<Math.min(count,room);i++){const a=Math.random()*Math.PI*2,s=.7+Math.random()*3.8;sparks.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:36+Math.random()*38,max:76,size:.65+Math.random()*1.25,hue:hue+(Math.random()-.5)*18});}};
    const launch=(x=innerWidth*(.12+Math.random()*.76),y=innerHeight*(.12+Math.random()*.42))=>{if(rockets.length<5)rockets.push({x:x+(Math.random()-.5)*70,y:innerHeight+6,tx:x,ty:y,speed:3.5+Math.random()*1.8,hue:[42,195,215,285,345][Math.floor(Math.random()*5)]});};
    const sparkler=()=>{const x=innerWidth*(.3+Math.random()*.4),y=innerHeight*(.24+Math.random()*.34);burst(x,y,43,105);launch(x,y);flash=1;};
    const newYear=()=>{finale=true;flash=1;for(let i=0;i<6;i++)window.setTimeout(()=>{if(!disposed){const x=innerWidth*(.1+i*.16),y=innerHeight*(.12+Math.random()*.32);launch(x,y);burst(x,y,42+i*2,90);}},i*220);};
    const pointer=(e:PointerEvent)=>{pointerX=e.clientX/innerWidth-.5;pointerY=e.clientY/innerHeight-.5;};
    const backgroundBurst=(event:Event)=>{const p=(event as CustomEvent<{x:number;y:number}>).detail;if(p){burst(p.x,p.y,44,38);flash=.45;}};
    const draw=(t:number)=>{raf=requestAnimationFrame(draw);if(document.hidden||t-last<42)return;last=t;frame++;ctx.clearRect(0,0,innerWidth,innerHeight);
      for(const p of dust){p.x+=p.vx+pointerX*.07;p.y+=p.vy+pointerY*.025;if(p.y<-8){p.y=innerHeight+8;p.x=Math.random()*innerWidth;}if(p.x<-5)p.x=innerWidth+5;if(p.x>innerWidth+5)p.x=-5;const alpha=.18+.2*(.5+.5*Math.sin(frame*.025+p.x));ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fillStyle="rgba(242,216,174,"+alpha+")";ctx.fill();}
      if(!reduced){
        if(finale&&frame%22===0)launch();else if(!finale&&frame-launchAt>112){launch();if(frame%224<42)launch(innerWidth*(.18+Math.random()*.64),innerHeight*(.16+Math.random()*.28));launchAt=frame;}
        ctx.globalCompositeOperation="lighter";
        const moving:Rocket[]=[];for(const r of rockets){r.y-=r.speed;r.x+=(r.tx-r.x)*.025;if(r.y<=r.ty){burst(r.tx,r.ty,r.hue,finale?86:48);flash=Math.max(flash,.18);}else{moving.push(r);ctx.beginPath();ctx.moveTo(r.x,r.y+12);ctx.lineTo(r.x,r.y);ctx.strokeStyle="hsla("+r.hue+",90%,82%,.72)";ctx.lineWidth=1.2;ctx.stroke();}}rockets=moving;
        let write=0;for(let i=0;i<sparks.length;i++){const p=sparks[i];p.x+=p.vx;p.y+=p.vy;p.vy+=.04;p.vx*=.985;p.vy*=.985;p.life--;if(p.life<=0)continue;const a=p.life/p.max;ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fillStyle="hsla("+p.hue+",95%,"+(70+a*18)+"%,"+a+")";ctx.fill();sparks[write++]=p;}sparks.length=write;
        ctx.globalCompositeOperation="source-over";
      }
      if(flash>.015){ctx.fillStyle="rgba(255,224,177,"+(flash*.035)+")";ctx.fillRect(0,0,innerWidth,innerHeight);flash*=.82;}else flash=0;
    };
    resize();addEventListener("resize",resize);addEventListener("pointermove",pointer,{passive:true});addEventListener("light-sparkler",sparkler);addEventListener("new-year-moment",newYear);addEventListener("background-burst",backgroundBurst);
    if(!reduced){launch(innerWidth*.22,innerHeight*.24);launch(innerWidth*.78,innerHeight*.2);launch(innerWidth*.5,innerHeight*.14);}
    raf=requestAnimationFrame(draw);
    return()=>{disposed=true;cancelAnimationFrame(raf);removeEventListener("resize",resize);removeEventListener("pointermove",pointer);removeEventListener("light-sparkler",sparkler);removeEventListener("new-year-moment",newYear);removeEventListener("background-burst",backgroundBurst);};
  },[]);
  return <canvas ref={ref} className="atmosphere-canvas" aria-hidden="true"/>;
}

function Countdown(){
  const [now,setNow]=useState(0);const [kolkataTime,setKolkataTime]=useState("--:--:--");const celebrated=useRef(false);
  useEffect(()=>{
    const update=()=>{const current=new Date();setNow(current.getTime());setKolkataTime(new Intl.DateTimeFormat("en-IN",{timeZone:"Asia/Kolkata",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:false}).format(current));};
    update();const id=setInterval(update,1000);return()=>clearInterval(id);
  },[]);
  const arrived=now>=target;
  useEffect(()=>{if(arrived&&!celebrated.current){celebrated.current=true;dispatchEvent(new Event("new-year-moment"));}},[arrived]);
  const left=Math.max(0,target-now),values=arrived?[0,0,0,0]:[Math.floor(left/86400000),Math.floor(left/3600000)%24,Math.floor(left/60000)%60,Math.floor(left/1000)%60];
  return <div className={"countdown-dock "+(arrived?"arrived":"")} role="timer" aria-label={arrived?"Welcome to 2027":"Countdown to midnight in Kolkata, India, Indian Standard Time"}>
    <div className="countdown-caption"><span className="caption-orbit"/><span>{arrived?"THE NEW YEAR HAS ARRIVED":"COUNTDOWN TO KOLKATA MIDNIGHT"}</span></div>
    <div className="countdown-units">{values.map((v,i)=><div className={"time-tile tile-"+i} key={i}><span className="time-number" key={v}>{String(v).padStart(2,"0")}</span><span className="time-label">{["DAYS","HOURS","MINUTES","SECONDS"][i]}</span></div>)}</div>
    <div className="timezone"><span className="timezone-place"><i/>KOLKATA, INDIA</span><span className="timezone-divider">·</span><span className="timezone-zone">IST · UTC+05:30</span><span className="kolkata-clock" aria-label={"Current Kolkata time "+kolkataTime}>{kolkataTime}</span></div>
  </div>;
}

function WhatsAppIcon(){return <svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 2.5A13.3 13.3 0 0 0 4.6 22.7L2.8 29l6.5-1.7A13.3 13.3 0 1 0 16 2.5Z"/><path fill="#111923" d="M11.2 8.8c-.4-.8-.8-.8-1.2-.8h-1c-.4 0-.9.2-1.3.7-.5.5-1.7 1.6-1.7 4s1.8 4.7 2.1 5.1c.2.3 3.4 5.5 8.5 7.5 4.2 1.7 5.1 1.3 6 .9.9-.3 2.9-1.2 3.3-2.4.4-1.2.4-2.2.3-2.4-.1-.2-.5-.3-1-.6-.5-.2-2.9-1.4-3.4-1.6-.4-.1-.8-.2-1.1.3-.4.5-1.3 1.6-1.6 1.9-.3.4-.6.4-1.1.1-.5-.2-2.1-.8-4-2.5-1.5-1.3-2.5-2.9-2.8-3.4-.3-.5 0-.8.2-1 .2-.2.5-.6.8-.9.2-.3.3-.5.5-.9.2-.3.1-.6 0-.9-.1-.2-1-2.6-1.4-3.6Z"/></svg>}

function VerifiedMark(){return <span className="verified" aria-label="Verified account"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.5 12.1 3l2.6-.1 1.1 2.4 2.2 1.4-.6 2.6.6 2.6-2.2 1.4-1.1 2.4-2.6-.1L10 17.1l-2.1-1.5-2.6.1-1.1-2.4L2 11.9l.6-2.6L2 6.7l2.2-1.4 1.1-2.4 2.6.1L10 1.5Z" fill="currentColor"/><path d="m6.4 9.7 2.2 2.1 4.8-4.7" fill="none" stroke="#08111a" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round"/></svg></span>}

export default function Home(){
  const [toast,setToast]=useState("");const [lit,setLit]=useState(0);const toastTimer=useRef<ReturnType<typeof setTimeout>|null>(null);
  const showToast=useCallback((message:string)=>{setToast(message);if(toastTimer.current)clearTimeout(toastTimer.current);toastTimer.current=setTimeout(()=>setToast(""),2600);},[]);
  useEffect(()=>()=>{if(toastTimer.current)clearTimeout(toastTimer.current);},[]);
  const light=()=>{dispatchEvent(new Event("light-sparkler"));setLit(n=>n+1);showToast("A wish for 2027 has been lit ✨");};
  const backgroundBurst=(e:React.MouseEvent<HTMLElement>)=>{if((e.target as HTMLElement).closest("button,a,article"))return;dispatchEvent(new CustomEvent("background-burst",{detail:{x:e.clientX,y:e.clientY}}));};
  const tilt=(e:React.MouseEvent<HTMLElement>)=>{const r=e.currentTarget.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;e.currentTarget.style.setProperty("--tilt-x",String(-y*2.2)+"deg");e.currentTarget.style.setProperty("--tilt-y",String(x*2.2)+"deg");e.currentTarget.style.setProperty("--spot-x",(e.clientX-r.left)+"px");e.currentTarget.style.setProperty("--spot-y",(e.clientY-r.top)+"px");};
  const resetTilt=(e:React.MouseEvent<HTMLElement>)=>{e.currentTarget.style.setProperty("--tilt-x","0deg");e.currentTarget.style.setProperty("--tilt-y","0deg");};
  const magnetic=(e:React.MouseEvent<HTMLAnchorElement>)=>{const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty("--mag-x",((e.clientX-r.left-r.width/2)*.1)+"px");e.currentTarget.style.setProperty("--mag-y",((e.clientY-r.top-r.height/2)*.12)+"px");};
  const shareLink=async()=>{const url=location.href;try{if(navigator.share){await navigator.share({title:"Happy New Year 2027",text:wish,url});return;}if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(url);showToast("Wish link copied to clipboard ✨");return;}}catch(error){if(error instanceof Error&&error.name==="AbortError")return;}showToast("Use your browser menu to copy this page link");};
  return <main className="newyear" onClick={backgroundBurst} onPointerMove={e=>{const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty("--cursor-x",(e.clientX-r.left)+"px");e.currentTarget.style.setProperty("--cursor-y",(e.clientY-r.top)+"px");}}>
    <div className="sky-glow"/><div className="starfield"/><CelebrationCanvas/><div className="aurora aurora-indigo"/><div className="aurora aurora-champagne"/><div className="cursor-light" aria-hidden="true"/>
    <section className="content">
      <div className="year-heading"><span className="heading-line"/><span className="heading-label">A NEW BEGINNING</span><span className="heading-line"/></div>
      <h1><span className="headline-mask"><span className="headline-words">HAPPY NEW YEAR</span></span><span className="year-mask"><em>2027</em></span></h1>
      <Countdown/>
      <article className="wish-card" aria-label="New Year wish from Arpan" onMouseMove={tilt} onMouseLeave={resetTilt}>
        <div className="card-specular"/>
        <div className="tweet-top"><div className="avatar-wrap"><img src="https://github.com/realarpan.png" alt="Arpan's profile picture"/></div><div className="identity"><div className="name-line"><strong>Arpan</strong><VerifiedMark/><span className="handle">· @realarpan</span></div><span className="post-label">A NEW YEAR NOTE</span></div>
          <div className="share-actions"><a className="whatsapp-share" href={"https://wa.me/?text="+encodeURIComponent(wish+" — Arpan")} target="_blank" rel="noopener noreferrer" onMouseMove={magnetic} onMouseLeave={e=>{e.currentTarget.style.setProperty("--mag-x","0px");e.currentTarget.style.setProperty("--mag-y","0px");}} aria-label="Share directly on WhatsApp" title="Share directly on WhatsApp"><WhatsAppIcon/><span>Share wish</span></a><button className="native-share" type="button" onClick={shareLink} aria-label="Share or copy page link" title="Share or copy link"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3m0 0L7.5 7.5M12 3l4.5 4.5M5 13v6h14v-6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg></button></div>
        </div>
        <div className="tweet-divider"/><span className="quote-mark">“</span><p className="tweet-message">{wish}</p>
        
      </article>
      <button className="sparkler-button" type="button" onClick={light}><svg className="sparkler-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.8 14.6 9.4 22.2 12l-7.6 2.6L12 22.2l-2.6-7.6L1.8 12l7.6-2.6L12 1.8Z" fill="currentColor"/><path d="m19.2 2 .8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2Z" fill="currentColor" opacity=".65"/></svg><span>MAKE A WISH</span></button>
      <div className="lit-counter" aria-live="polite">{lit>0?lit+" WISH"+(lit===1?"":"ES")+" LIT":""}</div>
    </section>
    <div className={"toast "+(toast?"toast-visible":"")} role="status">{toast}</div>
  </main>;
}
