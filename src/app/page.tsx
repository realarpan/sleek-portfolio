"use client";

import { useEffect, useState } from "react";

const wish = "May 2027 bring you quiet confidence, unexpected joy, meaningful moments, and the courage to begin again. May you find beauty in the little things, strength in the difficult ones, and countless reasons to smile. Here's to new dreams, good people, and a year that feels truly yours.";
const shareUrl = "https://yoarpan.vercel.app/";
const shareText = "A little New Year wish from Arpan ✨";

function Icon({ name }: { name: "spark" | "whatsapp" | "heart" | "message" | "repeat" | "share" | "copy" }) {
  const paths: Record<string, React.ReactNode> = {
    spark: <path d="m12 2 2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4L12 2Z" />,
    whatsapp: <><path d="M20.5 11.8a8.6 8.6 0 0 1-12.7 7.5L3 20.5l1.3-4.6a8.6 8.6 0 1 1 16.2-4.1Z"/><path d="M8.2 8.1c.2-.4.4-.4.7-.4h.4c.2 0 .3.1.4.4l.7 1.6c.1.2.1.4 0 .5l-.5.6c-.2.2-.2.3 0 .5.4.8 1.1 1.4 1.9 1.8.2.1.4.1.5-.1l.7-.8c.2-.2.3-.2.6-.1l1.5.7c.2.1.3.2.3.4 0 .3-.2 1-.6 1.3-.4.4-1 .6-1.6.5-1-.1-2.3-.7-3.5-1.8-1.4-1.2-2.3-2.8-2.4-3.8-.1-.6.2-1.1.5-1.3Z"/></>,
    heart: <path d="M20.8 8.8c0 4.2-8.8 10-8.8 10S3.2 13 3.2 8.8a4.6 4.6 0 0 1 8.8-1.9 4.6 4.6 0 0 1 8.8 1.9Z"/>,
    message: <path d="M20 11.5a7.5 7.5 0 0 1-7.8 7.5 8 8 0 0 1-3.5-.8L4 20l1.4-4.1a7.2 7.2 0 0 1-1.2-4.4A7.5 7.5 0 0 1 12 4a7.5 7.5 0 0 1 8 7.5Z"/>,
    repeat: <><path d="m17 2 4 4-4 4"/><path d="M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4"/><path d="M21 13v2a3 3 0 0 1-3 3H3"/></>,
    share: <><circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="m8.2 10.8 7.6-4.6M8.2 13.2l7.6 4.6"/></>,
    copy: <><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/></>
  };
  return <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}

export default function Home() {
  const [clock, setClock] = useState("--:--");
  const [copied, setCopied] = useState(false);
  const [liked, setLiked] = useState(false);
  const [wishCount, setWishCount] = useState(0);

  useEffect(() => {
    const update = () => setClock(new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date()));
    update();
    const timer = window.setInterval(update, 15000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const canvas = document.querySelector<HTMLCanvasElement>(".fireworks");
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    let raf = 0, width = 0, height = 0, last = 0;
    type Particle = { x: number; y: number; vx: number; vy: number; life: number; hue: number };
    let particles: Particle[] = [];
    const resize = () => {
      const ratio = Math.min(devicePixelRatio || 1, 1.5);
      width = innerWidth; height = innerHeight;
      canvas.width = width * ratio; canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    };
    const burst = (x: number, y: number) => {
      for (let i = 0; i < 48; i++) {
        const angle = Math.PI * 2 * i / 48, speed = 1 + Math.random() * 2.5;
        particles.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, life: 42 + Math.random() * 22, hue: [43, 165, 190, 275][i % 4] });
      }
    };
    const draw = (time: number) => {
      raf = requestAnimationFrame(draw);
      if (time - last < 34) return;
      last = time; ctx.clearRect(0, 0, width, height);
      particles = particles.filter(p => p.life > 0);
      for (const p of particles) {
        p.x += p.vx; p.y += p.vy; p.vy += .018; p.life--;
        ctx.beginPath(); ctx.arc(p.x, p.y, 1.35, 0, Math.PI * 2);
        ctx.fillStyle = "hsla(" + p.hue + ",90%,72%," + p.life / 65 + ")"; ctx.fill();
      }
    };
    resize(); window.addEventListener("resize", resize);
    const timer = window.setInterval(() => { if (!document.hidden) burst(width * (.18 + Math.random() * .64), height * (.12 + Math.random() * .34)); }, 6200);
    raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); clearInterval(timer); window.removeEventListener("resize", resize); };
  }, []);

  const copyLink = async () => {
    try { await navigator.clipboard.writeText(shareUrl); setCopied(true); window.setTimeout(() => setCopied(false), 1800); }
    catch { window.location.href = "https://wa.me/?text=" + encodeURIComponent(shareText + " " + shareUrl); }
  };

  return <main className="tweet-page">
    <div className="ambient ambient-one" /><div className="ambient ambient-two" /><canvas className="fireworks" aria-hidden="true" />
    <header className="topbar">
      <a className="wordmark" href={shareUrl}><span className="wordmark-icon"><Icon name="spark" /></span><span>ARPAN<span className="wordmark-dot">.</span></span></a>
      <div className="time-chip"><span className="live-dot" /> KOLKATA <i /> {clock} IST</div>
    </header>

    <section className="hero">
      <div className="eyebrow"><span /> A NOTE FOR THE NEW YEAR <span /></div>
      <h1>Here’s to <em>2027.</em></h1>
      <p>One little wish. A whole lot of hope.</p>
    </section>

    <article className="post-card">
      <div className="post-head">
        <img className="avatar" src="https://github.com/realarpan.png" alt="Arpan" />
        <div className="author"><div className="author-name">Arpan</div><div className="author-handle">@arpan</div></div>
        <button className="more-button" aria-label="More post options" type="button">···</button>
      </div>
      <div className="post-body">
        <p className="opening">To everyone who made it through another year,</p>
        <p>{wish}</p>
        <p className="closing">Here's to 2027. Make it count. <span>✦</span></p>
      </div>
      <div className="post-date">11:59 PM · 31 DEC 2026 <span>·</span> A MOMENT TO REMEMBER</div>
      <div className="post-stats"><span><strong>{(wishCount + 24).toLocaleString("en-IN")}</strong> wishes sent forward</span><span><strong>{liked ? "1" : "0"}</strong> likes from you</span></div>
      <div className="post-actions">
        <button type="button" className={liked ? "post-action liked" : "post-action"} onClick={() => setLiked(v => !v)} aria-label="Like this wish"><Icon name="heart" /><span>{liked ? "Liked" : "Like"}</span></button>
        <button type="button" className="post-action" onClick={() => setWishCount(v => v + 1)} aria-label="Send a wish"><Icon name="message" /><span>Send a wish</span></button>
        <a className="post-action" href={"https://wa.me/?text=" + encodeURIComponent(shareText + "\n\n" + wish + "\n\n" + shareUrl)} target="_blank" rel="noopener noreferrer"><Icon name="share" /><span>Share</span></a>
      </div>
      <div className="post-bottom">
        <a className="whatsapp-button" href={"https://wa.me/?text=" + encodeURIComponent(shareText + "\n\n" + wish + "\n\n" + shareUrl)} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" /> Send this wish on WhatsApp</a>
        <button className="copy-button" onClick={copyLink} type="button"><Icon name="copy" /> {copied ? "Copied" : "Copy link"}</button>
      </div>
    </article>

    <footer className="footer"><span>WRITTEN WITH HOPE, SHARED WITH LOVE</span><span>— ARPAN, 2027</span></footer>
  </main>;
}
