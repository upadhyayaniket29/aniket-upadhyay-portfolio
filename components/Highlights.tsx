"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Award } from "lucide-react";
import { SiSpotify } from "react-icons/si";
import { certificates } from "./modals/CertificatesModalContent";
import { useModal } from "./ModalProvider";
import s from "./Highlights.module.css";

const search = (q: string) => "https://open.spotify.com/search/" + encodeURIComponent(q);
const artists = ["Eminem", "Seedhe Maut", "Talha Anjum"];
type Track = {name:string; artist:string; url:string; albumArt?:string; status?:string};
const favorites: Track[] = [
  ["Jhol", "Maanu & Annural Khalid"], ["Aur", ""], ["Downers At Dusk", "Talha Anjum"]
].map(([name, artist]) => ({name, artist, url:search([name,artist].join(" ").trim())}));

function Controls({label, index, count, change}: {
  label:string; index:number; count:number; change:(n:number)=>void
}) {
  return <div className={s.controls}>
    <span>0{index+1} / 0{count}</span>
    <button aria-label={"Previous "+label} onClick={()=>change((index+count-1)%count)}><ArrowLeft size={17}/></button>
    <button aria-label={"Next "+label} onClick={()=>change((index+1)%count)}><ArrowRight size={17}/></button>
  </div>;
}

export default function Highlights() {
  const {setActiveModal} = useModal();
  const [tracks,setTracks] = useState(favorites);
  const [song,setSong] = useState(0);
  const [index,setIndex] = useState(0);
  const [clock,setClock] = useState("");
  useEffect(()=>{
    const india = new Intl.DateTimeFormat("en-GB",{hour:"2-digit",minute:"2-digit",timeZone:"Asia/Kolkata"});
    const here = new Intl.DateTimeFormat("en-GB",{hour:"2-digit",minute:"2-digit"});
    const tick = ()=> setClock("India "+india.format()+"   /   You "+here.format());
    tick();
    const timer = setInterval(tick,10000);
    const controller = new AbortController();
    fetch("/api/spotify",{signal:controller.signal}).then(r=>r.json()).then(({track,isPlaying,offline})=>{
      if (!offline && track?.url?.startsWith("https://open.spotify.com/")) {
        setTracks([{...track,status:isPlaying?"Now playing":"Last played"},...favorites]);
      }
    }).catch(()=>{});
    return ()=>{clearInterval(timer);controller.abort()};
  },[]);
  const t = tracks[song], c = certificates[index];
  return <section id="highlights" className={s.grid} aria-label="Music and certificates">
    <article className={s.music}>
      <a className={s.row} target="_blank" rel="noopener noreferrer" href={t.url}>
        <div className={s.sleeve} aria-hidden>
          <div className={s.cover} style={t.albumArt?{backgroundImage:'url("'+t.albumArt+'")'}:{filter:'hue-rotate('+song*75+'deg)'}}>
            {!t.albumArt && <i>{t.name}</i>}
          </div>
        </div>
        <div aria-live="polite"><small><SiSpotify size={17}/>{t.status || "On repeat"}</small>
          <strong>{t.name} <ArrowUpRight size={16}/></strong>{t.artist || "Find on Spotify"}
        </div>
      </a>
      <Controls label="song" index={song} count={tracks.length} change={setSong}/>
      <footer><small>Top 3 artists</small>
        {artists.map(a=><a key={a} href={search(a)} target="_blank" rel="noopener noreferrer">{a}<ArrowUpRight size={18}/></a>)}
        <p>Favorite genre · <b>Hip-hop / Desi hip-hop</b></p>
      </footer>
    </article>
    <article className={s.cert}>
      <a className={s.row} href={c.verifyUrl} target="_blank" rel="noopener noreferrer">
        <div className={s.printer} aria-hidden><div className={s.paper}>{c.organization}<em>✓</em><div/></div></div>
        <div aria-live="polite"><small><Award size={17}/>Certificates</small><strong>{c.title} <ArrowUpRight size={16}/></strong>{c.organization} · {c.date}</div>
      </a>
      <Controls label="certificate" index={index} count={certificates.length} change={setIndex}/>
      <button className={s.all} onClick={()=>setActiveModal("certificates")}>Open ticket printers <ArrowUpRight size={16}/></button>
    </article>
    <article className={s.world}>
      <h3>I’m happy to work across <i>time zones.</i></h3>
      <span>{clock}</span>
    </article>
  </section>;
}
