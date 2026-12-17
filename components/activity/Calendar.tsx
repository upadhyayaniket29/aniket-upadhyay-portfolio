"use client";

import {useEffect, useRef, useState} from "react";
import {SiGithub, SiLeetcode} from "react-icons/si";
import snapshot from "./calendar.json";
import s from "./Calendar.module.css";

const day = 86400000;
const iso = (ms:number) => new Date(ms).toISOString().slice(0,10);
const month = new Intl.DateTimeFormat("en-US",{month:"short",timeZone:"UTC"});
const long = new Intl.DateTimeFormat("en-US",{dateStyle:"medium",timeZone:"UTC"});
type Years = Record<number,Record<string,number>>;

export default function Calendar({platform}:{platform:"github"|"leetcode"}) {
  const github = platform === "github";
  const name = github ? "GitHub" : "LeetCode";
  const unit = github ? "contribution" : "submission";
  const [today,setToday] = useState(snapshot.asOf);
  const [years,setYears] = useState<Years>(snapshot[platform]);
  const [fresh,setFresh] = useState<number[]>([]);
  const [year,select] = useState(0);
  const [hover,setHover] = useState<number|null>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const now = Date.parse(today);
  const current = new Date(now).getUTCFullYear();
  const start = year ? Date.UTC(year,0,1) : now-364*day;
  const end = year ? Date.UTC(year,11,31) : now;
  const first = start-new Date(start).getUTCDay()*day;
  const weeks = Math.ceil(((end-first)/day+1)/7);
  const from = new Date(start).getUTCFullYear();
  const to = year || current;
  const saved = !fresh.includes(from) || !fresh.includes(to);
  const missing = !years[from] || !years[to];
  const days = {...years[from],...years[to]};
  const dates = Array.from({length:weeks*7},(_,i)=>first+i*day);
  const count = (ms:number) => days[iso(ms)] || 0;
  const total = dates.reduce((n,ms)=>ms>=start && ms<=Math.min(end,now)?n+count(ms):n,0);
  const format = (n:number)=>n.toLocaleString("en-US")+" "+unit+(n===1?"":"s");
  const known = (ms:number) => {
    const y = new Date(ms).getUTCFullYear();
    return years[y] && (fresh.includes(y) || iso(ms)<=snapshot.asOf);
  };

  useEffect(()=>setToday(iso(Date.now())),[]);
  useEffect(()=>{
    const controller = new AbortController();
    for(let y=from;y<=to;y++) {
      fetch("/api/activity?platform="+platform+"&year="+y,{signal:controller.signal})
        .then(r=>r.json()).then(({days})=>{
          if (!days || controller.signal.aborted) return;
          setYears(prev=>({...prev,[y]:days}));
          setFresh(prev=>prev.includes(y)?prev:[...prev,y]);
        }).catch(()=>{ /* Keep the last verified calendar. */ });
    }
    return ()=>controller.abort();
  },[from,to,platform]);
  useEffect(()=>{
    const el=scroller.current;
    if (!el) return;
    const align = () => { el.scrollLeft = year && year !== current ? 0 : el.scrollWidth; };
    align();
    setHover(null);
    const observer = new ResizeObserver(align);
    observer.observe(el);
    return () => observer.disconnect();
  },[year,current]);

  return <section id={platform} aria-label={name+" activity"} className={s.card}>
    <header>
      <a href={github?"https://github.com/upadhyayaniket29":"https://leetcode.com/u/upadhyayaniket29/"} target="_blank" rel="noopener noreferrer">
        <span className={s.avatar}><img alt="" src="/avatar.jpg"/>{github?<SiGithub/>:<SiLeetcode/>}</span>
        <span><strong>@upadhyayaniket29</strong>
          <small aria-live="polite">{missing ? name+" calendar unavailable" : format(total)+(year?" in "+year:" in the past year")}</small>
        </span>
      </a>
      <div className={s.tabs} aria-label={name+" date range"} role="group">
        {[0,current,current-1,current-2].map(y=><button key={y} aria-pressed={year===y} onClick={()=>select(y)}>{y||"Past year"}</button>)}
      </div>
    </header>
    <div className={s.frame}>
      <div className={s.scroll} ref={scroller} tabIndex={0} aria-label={name+" daily activity. Use arrows to inspect dates."}
        onKeyDown={e=>{
          const step=({ArrowLeft:-7,ArrowRight:7,ArrowUp:-1,ArrowDown:1} as Record<string,number>)[e.key];
          if(!step)return;
          e.preventDefault();
          const limit=Math.min(now,end);
          const ms=Math.max(start,Math.min(limit,(hover??limit)+step*day));
          setHover(ms);
          e.currentTarget.querySelector('[data-date="'+iso(ms)+'"]')?.scrollIntoView({block:"nearest",inline:"center"});
        }} onBlur={()=>setHover(null)} onPointerLeave={e=>{if(e.pointerType==="mouse")setHover(null)}}>
        <div className={s.grid} style={{gridTemplateColumns:"34px repeat("+weeks+",minmax(0,1fr))"}}>
          {["Mon","Wed","Fri"].map((d,i)=><span key={d} style={{gridColumn:1,gridRow:3+i*2}}>{d}</span>)}
          {dates.map((ms,i)=>{
            const col=Math.floor(i/7)+2;
            const n=count(ms);
            const visible=ms>=start && ms<=Math.min(end,now);
            const label=visible?long.format(ms)+" · "+(known(ms)?format(n):"Unavailable"):"";
            return <div key={ms} className={s.slot} style={{gridColumn:col,gridRow:2+i%7}}>
              {(ms===start || (new Date(ms).getUTCDate()===1 && i>=14 && end-ms>=6*day)) &&
                <span className={s.month}>{month.format(ms)}</span>}
              {visible && <div data-date={iso(ms)} className={s.cell} aria-label={label} role="img"
                data-active={hover===ms} data-level={!known(ms)?"unknown":n>=8?4:n>=4?3:n>=2?2:n?1:0}
                onPointerEnter={e=>{if(e.pointerType==="mouse")setHover(ms)}} onClick={()=>setHover(ms)}/>}
            </div>;
          })}
        </div>
      </div>
    </div>
    <footer>
      <span aria-live="polite">{hover!==null ? long.format(hover)+" · "+(known(hover)?format(count(hover)):"Unavailable") : name+(saved && !missing?" · Saved "+long.format(Date.parse(snapshot.asOf)):"")}</span>
      <div className={s.key}>Less {[0,1,2,3,4].map(n=><i className={s.cell} key={n} data-level={n}/>)} More</div>
    </footer>
  </section>;
}
