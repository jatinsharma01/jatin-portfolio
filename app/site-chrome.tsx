"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";

const email = "jatinabvgiet20@gmail.com";
const github = "https://github.com/jatin-sharma";
const linkedin = "https://linkedin.com/in/jatin-sharma-abvgiet";
const whatsapp = "https://wa.me/917018861957";
const pages = ["Work", "About", "Approach", "Contact"];

export function Roll({children}: {children: string}) {
  return <span className="rolling"><span className="sr-only">{children}</span><span aria-hidden="true">{Array.from(children, (char,i) =>
    <span className="roll-window" key={i}><span className="roll-char" data-next={char} style={{"--delay": i*18+"ms"} as CSSProperties}>{char}</span></span>)}</span></span>;
}

function GithubLink() {
  return <a href={github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.23-1.62-1.23-1.62-1-.68.08-.67.08-.67 1.11.08 1.7 1.14 1.7 1.14.99 1.69 2.6 1.2 3.24.92.1-.72.39-1.2.7-1.48-2.48-.28-5.08-1.24-5.08-5.5 0-1.22.43-2.21 1.14-2.99-.11-.28-.5-1.42.11-2.96 0 0 .93-.3 3.05 1.14a10.6 10.6 0 0 1 5.56 0c2.12-1.44 3.04-1.14 3.04-1.14.62 1.54.23 2.68.12 2.96.71.78 1.14 1.77 1.14 2.99 0 4.27-2.61 5.21-5.1 5.49.4.35.76 1.02.76 2.06v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"/></svg></a>;
}

function SocialLinks({ withGithub = false }: { withGithub?: boolean }) {
  return <>
    {withGithub && <GithubLink/>}
    <a href={linkedin} aria-label="LinkedIn"><b aria-hidden="true">in</b></a>
    <a href={whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp Jatin"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true"><path d="M3.4 20.6 4.7 16A9 9 0 1 1 8 19.3Z"/><path d="M9.1 7.6c-.5 0-1.1.6-1.1 1.4 0 2.6 3.4 6 6 6 .8 0 1.4-.6 1.4-1.1v-.8l-2-.9-.9.9c-1-.4-2.1-1.5-2.5-2.5l.9-.9-.9-2Z"/></svg></a>
    <a href={'mailto:'+email} aria-label="Email Jatin"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="1"/><path d="m3 6 9 7 9-7"/></svg></a>
  </>;
}

export function Header() {
  const path = usePathname();
  const [open,setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(()=> {
    function escape(e:KeyboardEvent) {if(e.key==="Escape" && open){setOpen(false); toggle.current?.focus();}}
    window.addEventListener("keydown", escape); return ()=>window.removeEventListener("keydown",escape);
  },[open]);
  return <>
    <header className="mast" data-open={open}>
      <Link href="/" aria-label="Jatin Sharma home" onClick={()=>setOpen(false)}><span className="monogram"/></Link>
      <button className="menu-switch" ref={toggle} aria-controls="site-nav" aria-expanded={open} aria-label={open?"Close menu":"Open menu"} onClick={()=>setOpen(!open)}>{open?"×":"❖"}</button>
      <nav id="site-nav" aria-label="Main navigation">{pages.map(name=><Link key={name} href={"/"+name.toLowerCase()} aria-current={path==="/"+name.toLowerCase()?"page":undefined} onClick={()=>setOpen(false)}><Roll>{name}</Roll></Link>)}<div className="menu-social"><SocialLinks withGithub/></div></nav>
      <Link href="/contact" onClick={()=>setOpen(false)} className="button button-blue mast-cta"><Roll>Start a project</Roll></Link>
    </header>
    <aside className="social-side" aria-label="Find Jatin online"><SocialLinks/></aside>
    <Link className="hire-tab" href="/contact"><b>JS.</b><span>Available for hire</span></Link>
  </>;
}

export function Footer() {
  const panel = useRef<HTMLDialogElement>(null);
  function apply(choice:string){
    document.documentElement.dataset.motion=choice;
    window.dispatchEvent(new Event("portfolio-motion"));
  }
  useEffect(()=>{
    let saved: string|null = null;
    try {saved=localStorage.getItem("jatin-motion");} catch {}
    if(saved==="full" || saved==="reduced" || saved==="system") apply(saved);
    else panel.current?.show();
  },[]);
  function save(choice:string){
    apply(choice);
    try {localStorage.setItem("jatin-motion",choice);} catch {}
    panel.current?.close();
  }
  return <>
    <footer className="site-foot">
      <Link href="/contact" className="foot-invite">Have something<br/><em>in mind?</em> ↗</Link>
      <p>Tell me about your project and what you need help with.</p>
      <a className="foot-mail" href={'mailto:'+email}>{email}</a>
      <Link className="signature" href="/" aria-label="Jatin Sharma home">JATIN</Link>
      <div className="foot-links"><span>© 2026 Jatin Sharma</span><nav className="foot-social" aria-label="Social profiles"><SocialLinks withGithub/></nav><button onClick={()=>panel.current?.show()}>Display preferences</button></div>
    </footer>
    <dialog className="preferences" ref={panel} aria-labelledby="motion-heading">
      <button onClick={()=>save("system")} className="pref-close" aria-label="Use device settings and close">×</button>
      <h2 id="motion-heading">Your <em>experience.</em></h2>
      <p>This portfolio uses scroll animations and interactive 3D. Choose how much motion you’d like to see. Your preference is saved on this device.</p>
      <div><button onClick={()=>save("reduced")}>Reduce motion</button><button className="button-blue" onClick={()=>save("full")}>Full experience</button></div>
      <button onClick={()=>save("system")}>Use device settings</button>
      <small>You can change this in the footer.</small>
    </dialog>
  </>;
}
