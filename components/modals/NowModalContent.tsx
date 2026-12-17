"use client";

import React, { useState, useEffect } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Radio, SkipBack, SkipForward } from "lucide-react";
import { useModal } from "../ModalProvider";
import s from "./Now.module.css";

interface Song {
  title: string;
  artist: string;
  album: string;
}

const eminemPlaylist: Song[] = [
  {
    title: "Lose Yourself",
    artist: "Eminem",
    album: "8 Mile Original Motion Picture Soundtrack",
  },
  {
    title: "Mockingbird",
    artist: "Eminem",
    album: "Encore (Deluxe Edition)",
  },
  {
    title: "Rap God",
    artist: "Eminem",
    album: "The Marshall Mathers LP2",
  },
  {
    title: "Till I Collapse",
    artist: "Eminem",
    album: "The Eminem Show",
  },
  {
    title: "Stan",
    artist: "Eminem",
    album: "The Marshall Mathers LP",
  },
  {
    title: "Godzilla (feat. Juice WRLD)",
    artist: "Eminem",
    album: "Music To Be Murdered By",
  },
  {
    title: "Without Me",
    artist: "Eminem",
    album: "The Eminem Show",
  },
  {
    title: "Not Afraid",
    artist: "Eminem",
    album: "Recovery",
  },
];

interface TechTopic {
  name: string;
  status: "completed" | "active" | "learning";
}

const techStackBoard: TechTopic[] = [
  { name: "React.js", status: "completed" },
  { name: "Next.js 15", status: "completed" },
  { name: "TypeScript", status: "completed" },
  { name: "Node.js", status: "completed" },
  { name: "Express.js", status: "completed" },
  { name: "MongoDB", status: "completed" },
  { name: "System Design", status: "active" },
  { name: "Redis Caching", status: "active" },
  { name: "Docker", status: "learning" },
  { name: "AWS", status: "learning" },
  { name: "C++ DSA", status: "completed" },
];

const stations = ["Build","Learn","Read","Listen","Mission"];
const frequencies = ["88.1","92.5","97.3","102.1","106.7"];
const clock = new Intl.DateTimeFormat("en-GB", {
  timeZone:"Asia/Kolkata", hour:"2-digit", minute:"2-digit", second:"2-digit"
});

function Skyline() {
  const [time,setTime] = useState(() => clock.format(new Date()));
  useEffect(() => {
    const timer = setInterval(() => setTime(clock.format(new Date())),1000);
    return () => clearInterval(timer);
  },[]);
  return (
    <header className={s.sky}>
      <svg viewBox="0 0 700 222" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
        <defs>
          <linearGradient id="dusk" x2="0" y2="1">
            <stop stopColor="#130f10"/><stop offset=".48" stopColor="#7b321b"/>
            <stop offset=".83" stopColor="#ff8c27"/><stop offset="1" stopColor="#ffcb77"/>
          </linearGradient>
          <linearGradient id="sunset" x2="0" y2="1">
            <stop stopColor="#ffe9ab"/><stop offset="1" stopColor="#ff7a03"/>
          </linearGradient>
          <pattern id="scan" width="4" height="4" patternUnits="userSpaceOnUse">
            <path d="M0 0h4" stroke="#1a0905" strokeOpacity=".32"/>
          </pattern>
        </defs>
        <path fill="url(#dusk)" d="M0 0h700v222H0z"/>
        {Array.from({length:88},(_,i) => <circle key={i} cx={i*113%700} cy={i*i*17%118} r={i%5===0 ? .95 : .5} fill="#ffdab0" opacity=".65"/>)}
        <circle cx="507" cy="126" r="69" fill="url(#sunset)" className={s.sun}/>
        <path stroke="#ffb362" strokeWidth="1.3" opacity=".55" d="M339 107h120m-67 4h83m55-23h84m-64 4h87M313 132h83"/>
        <path fill="#a14622" d="M0 100L207 164 300 136 343 151 387 129 404 132 429 120 462 144 497 135 550 153 642 104 700 120V222H0Z"/>
        <path fill="#60291a" d="M0 95L155 125 280 179 353 155 386 166 470 139 490 147 525 135 603 156 700 117V222H0Z"/>
        <path fill="#301a16" d="M0 166L180 199 383 170 448 182 540 148 650 169 700 139V222H0Z"/>
        {Array.from({length:105},(_,i) => <g key={i} transform={`translate(${i*7} ${183+Math.sin(i*.17)*10-i*37%21})`}>
          <rect width="8" height="70" fill="#190f0d"/>
          <path d="M2 4h1m2 5h1M2 15h1" stroke={i%3?"#c46027":"#ffbc65"}/>
        </g>)}
        <path fill="#0d0c0c" d="M0 137L178 166 259 183 340 206 428 208 505 185 540 174 599 150 629 149 700 124V222H0Z"/>
        <g stroke="#110e0c" fill="none" strokeWidth="2.5">
          <path d="M585 160L607 53 628 158M607 54V34M600 77H614M596 96H618M592 116H622M588 137H626M600 78L618 96 592 116 626 137 585 160M614 78L596 96 622 116 588 137 628 158"/>
          <path strokeWidth="1" d="M607 58L539 177M607 58L674 142"/>
        </g>
        {[12,23,34].map(i=><circle key={i} className={s.pulse} style={{animationDelay:i*.06+"s"}} cx="607" cy="34" r={i} stroke="#ffb155" fill="none"/>)}
        <circle cx="607" cy="34" r="3" fill="#ffdb9c" className={s.sun}/>
        <path fill="url(#scan)" d="M0 0h700v222H0z"/>
      </svg>
      <div className={s.call}><Radio size={15}/> ON AIR</div>
      <h2>Aniket <em>FM</em></h2>
      <div className={s.location}>Gwalior, IN · {time} IST</div>
    </header>
  );
}

export default function NowModalContent() {
  const [index,tune] = useState(0);
  const [track,setTrack] = useState(0);
  const song = eminemPlaylist[track];
  const {setActiveModal} = useModal();
  const step = (n:number) => tune((index+n+stations.length)%stations.length);
  const skip = (n:number) => setTrack((track+n+eminemPlaylist.length)%eminemPlaylist.length);
  return (
    <div className={s.receiver}>
      <Skyline/>
      <div className={s.deck}>
        <div className={s.controls}>
          <button aria-label="Previous station" onClick={() => step(-1)}><ChevronLeft size={17}/></button>
          <output>{frequencies[index]} <small>FM</small></output>
          <div className={s.scale}>
            <input aria-label="Tune station" aria-valuetext={stations[index]} type="range" min="0" max="4" value={index} onChange={e=>tune(Number(e.target.value))}/>
          </div>
          <button aria-label="Next station" onClick={() => step(1)}><ChevronRight size={17}/></button>
          <button aria-label="Turn dial to next station" className={s.dial} onClick={()=>step(1)}>
            <i style={{transform:`rotate(${index*65-130}deg)`}}/>
          </button>
        </div>
        <div className={s.keys}>
          {stations.map((station,i)=><button key={station} onClick={()=>tune(i)} aria-pressed={i===index}>{station}</button>)}
        </div>
      </div>
      <article key={index} className={s.story} aria-live="polite">
        <div className={s.art} aria-hidden="true">
          {index===0 && <div className={s.monitor}><b>&gt;_</b><i/><i/><i/></div>}
          {index===1 && <div className={s.chip}>L1<br/>CACHE</div>}
          {index===2 && <div className={s.book}>Designing<br/>Data-Intensive<br/>Applications<small>M. KLEPPMANN</small></div>}
          {index===3 && <div className={s.vinyl}/>}
          {index===4 && <div className={s.target}>✦</div>}
        </div>
        <div className={s.notes}>
          <small>CH 0{index+1} &nbsp; / &nbsp; {["On my desk","In the lab","On my nightstand","In rotation","Next stop"][index]}</small>
          {index===0 && <>
            <h3>Building this little world.</h3>
            <p>I’m turning my portfolio into a place you can play with. My latest experiments are a ticket printer for credentials and a guide called TEKINA.</p>
            <button onClick={()=>setActiveModal("certificates")}>Try the printer <ArrowUpRight size={15}/></button>
          </>}
          {index===1 && <>
            <h3>What deserves a cache?</h3>
            <p>I’m studying system design and Redis. The question I keep coming back to is how long a fast answer stays useful before it goes stale.</p>
            <details><summary>My learning log</summary>
              {(["active","learning","completed"] as const).map((state,i)=><p key={state}><strong>{["Studying","Up next","Practiced"][i]}</strong> · {techStackBoard.filter(t=>t.status===state).map(t=>t.name).join(", ")}</p>)}
            </details>
          </>}
          {index===2 && <>
            <h3>Designing Data-Intensive Applications</h3>
            <p>Martin Kleppmann · I’m digging into distributed storage, replication and consensus.</p>
            <div className={s.progress}>Page 218 of 616 <progress aria-label="Reading progress" value={218} max={616}/></div>
          </>}
          {index===3 && <>
            <h3>{song.title}</h3><p>{song.artist} · {song.album}</p>
            <div className={s.tracks}>
              <button aria-label="Previous track" onClick={()=>skip(-1)}><SkipBack size={17}/></button>
              <span>0{track+1} / 08</span>
              <button aria-label="Next track" onClick={()=>skip(1)}><SkipForward size={17}/></button>
              <a href={"https://open.spotify.com/search/" + encodeURIComponent(song.artist + " " + song.title)} target="_blank" rel="noopener noreferrer">Spotify <ArrowUpRight size={15}/></a>
            </div>
          </>}
          {index===4 && <>
            <h3>My next engineering role.</h3>
            <p>I’m looking for a software development role. Between applications and mock interviews, I’m practicing C++ algorithms, testing APIs and refining this site.</p>
            <button onClick={()=>setActiveModal("contact")}>Get in touch <ArrowUpRight size={15}/></button>
          </>}
        </div>
      </article>
    </div>
  );
}
