"use client";

import { useState, type CSSProperties } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Pause, Play, Orbit } from "lucide-react";
import { career } from "./career";
import s from "./Orbit.module.css";

const number = (index:number) => String(index+1).padStart(2,"0");

function Stars() {
  return <svg className={s.stars} viewBox="0 0 600 600" aria-hidden="true">
    {Array.from({length:460},(_,i)=>{
      const x = (i*127.73)%600, y = ((i+19)*(i+3)*1.618)%600;
      return i%41===0 ?
        <path key={i} transform={`translate(${x} ${y})`} d="M0-6L1-1 5 0 1 1 0 6 -1 1 -5 0 -1-1Z" fill="#ffdfb6"/> :
        <circle key={i} cx={x} cy={y} r={i%7===0?1.35:.8} fill="white" opacity={.25+(i%9)/13}/>;
    })}
  </svg>;
}

export function Timeline() {
  const reduced = useReducedMotion();
  const [motion,setMotion] = useState<boolean|null>(null);
  const [current,select] = useState(career.length-1);
  const playing = motion ?? !reduced;
  const job = career[current];

  return <div className={s.wrap}>
    <header className={s.heading}>
      <div>
        <small>2024 — 2026 &nbsp; / &nbsp; {number(career.length-1)} ROLES</small>
        <h2>My career in <em>orbit</em></h2>
        <p className="mt-2 text-sm text-zinc-400">The closer to the sun, the more recent the role.</p>
      </div>
      <button onClick={()=>setMotion(!playing)}>{playing?<Pause size={13}/>:<Play size={13}/>} {playing?"Pause":"Resume"} orbits</button>
    </header>
    <div className={s.chart}>
      <div className={s.space} data-playing={playing}>
        <Stars/>
        <div className={s.sun}>Best in<br/><em>the world</em></div>
        {career.map((role,i)=>
          <div key={role.name} className={s.orbit} style={{
            "--angle":(270+i*360/career.length)+"deg", "--size":(79-28*i/(career.length-1))+"%", "--color":role.color
          } as CSSProperties} data-selected={i===current}>
            <div className={s.axis}>
              <div className={s.anchor}>
                <button type="button" className={s.planet} aria-label={`Orbit ${number(i)} · ${role.name} · ${role.role}`}
                  aria-pressed={i===current} onClick={()=>select(i)}>
                  <span>{number(i)}</span>
                  <b>{role.short}</b>
                </button>
              </div>
            </div>
          </div>)}
      </div>
      <ol className={s.route} aria-label="Career timeline, earliest to latest">
        {career.map((role,i)=><li key={role.name}>
          <button aria-pressed={i===current} onClick={()=>select(i)}>
            <span style={{"--color":role.color} as CSSProperties}>{number(i)}</span>
            <div><strong>{role.name}</strong><div>{role.role}</div><time>{role.date}</time></div>
          </button>
        </li>)}
      </ol>
    </div>
    <section className={s.detail}>
      <div className={s.nav}>
        <small><Orbit size={15}/> ROLE {number(current)} / {String(career.length).padStart(2,"0")}</small>
        <button aria-label="Previous role" onClick={()=>select((current+career.length-1)%career.length)}><ArrowLeft size={16}/></button>
        <button aria-label="Next role" onClick={()=>select((current+1)%career.length)}><ArrowRight size={16}/></button>
      </div>
      <div aria-live="polite">
        <h3>{job.role} <em>at {job.name}</em></h3>
        <time>{job.date}{job.location && " · "+job.location}</time>
        <p>{job.description}</p>
        <div className={s.skills}>{job.skills.map(skill=><span key={skill}>{skill}</span>)}</div>
      </div>
    </section>
  </div>;
}
