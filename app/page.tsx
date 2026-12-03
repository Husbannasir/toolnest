"use client";
import Link from "next/link";
import { useMemo, useState } from "react";

const tools = [
  { title:"Age Calculator", desc:"Calculate your exact age in years, months, and days.", href:"/tools/age-calculator", icon:"🎂", category:"Personal" },
  { title:"Percentage Calculator", desc:"Find percentages, percentage increases, and decreases.", href:"/tools/percentage-calculator", icon:"％", category:"Math" },
  { title:"Word Counter", desc:"Count words, characters, sentences, and reading time.", href:"/tools/word-counter", icon:"✍️", category:"Writing" },
  { title:"Unit Converter", desc:"Convert common length, weight, and temperature units.", href:"/tools/unit-converter", icon:"⇄", category:"Conversion" },
  { title:"BMI Calculator", desc:"Estimate body mass index using height and weight.", href:"/tools/bmi-calculator", icon:"⚖️", category:"Health" },
  { title:"Discount Calculator", desc:"Calculate sale prices and savings before checkout.", href:"/tools/discount-calculator", icon:"％", category:"Shopping" }
];

export default function Home() {
  const [query,setQuery] = useState("");
  const visible = useMemo(()=>tools.filter(t=>(t.title+" "+t.desc+" "+t.category).toLowerCase().includes(query.toLowerCase())),[query]);
  return <>
    <header className="topbar"><div className="shell" style={{display:"flex",alignItems:"center",justifyContent:"space-between",width:"100%"}}>
      <Link className="brand" href="/">Tool<span>Nest</span></Link>
      <nav className="nav"><a href="#tools">All tools</a><Link href="/about">About</Link><Link href="/contact">Contact</Link></nav>
    </div></header>
    <main>
      <section className="hero"><div className="shell">
        <span className="eyebrow">FREE ONLINE TOOLS · NO SIGN-UP</span>
        <h1>Small tools. <span className="gradient">Big everyday</span> wins.</h1>
        <p>Useful, straightforward tools for everyday calculations and tasks. No account needed — just choose a tool and get your answer.</p>
        <div className="search"><input aria-label="Search tools" placeholder="Search a tool, e.g. percentage..." value={query} onChange={e=>setQuery(e.target.value)}/><button className="btn" onClick={()=>document.getElementById("tools")?.scrollIntoView({behavior:"smooth"})}>Explore</button></div>
      </div></section>
      <section className="section shell" id="tools">
        <div className="section-head"><div><h2>Explore free tools</h2><p className="muted" style={{margin:"7px 0 0"}}>Practical utilities designed to save you time.</p></div><span className="muted" style={{fontSize:13}}>{visible.length} tools</span></div>
        <div className="grid">{visible.map(t=><Link className="tool-card" href={t.href} key={t.href}><div className="tool-icon">{t.icon}</div><h3>{t.title}</h3><p>{t.desc}</p><span className="tag">{t.category.toUpperCase()} · USE FREE →</span></Link>)}</div>
        {visible.length===0&&<p className="muted">No tools found. Try another search.</p>}
        <div className="ad-slot">ADVERTISEMENT SPACE</div>
      </section>
      <section className="section shell" style={{paddingTop:5}}><div className="tool-panel"><h2 style={{fontFamily:"Space Grotesk",marginTop:0}}>Tools that stay simple</h2><p className="muted" style={{lineHeight:1.8}}>ToolNest focuses on clear results, easy navigation, and useful explanations. Our tools run in your browser wherever possible, so you can complete common tasks without creating an account.</p><p className="muted" style={{fontSize:13}}>Always review important financial, health, or legal decisions with a qualified professional. Calculators provide estimates, not professional advice.</p></div></section>
    </main>
    <footer className="footer"><div className="shell footer-inner"><span>© {new Date().getFullYear()} ToolNest. Built for everyday usefulness.</span><div className="footer-links"><Link href="/about">About</Link><Link href="/contact">Contact</Link><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></div></div></footer>
  </>;
}
