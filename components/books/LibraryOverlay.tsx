"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, BookOpen, Gift, PenLine, Heart, Coffee, Leaf, Moon, StickyNote, X } from "lucide-react";
import { useModal } from "../ModalProvider";
import { MY_BOOKS as books, colors, blurbs, ink, paper, type Note } from "./collection";
import type { createRoom, Drink } from "./room";
import s from "./Library.module.css";

type Panel = "Wishlist"|"Pick your vibe"| "Browse books"|"Guest wall"|"Sponsor a book for Aniket"|"Book details";
const sponsor:Panel="Sponsor a book for Aniket";
const wall:Panel="Guest wall";
const browse="Browse books";
const status:Record<string,string>={COMPLETED:"Finished",TO_READ:"On the shelf",WISHLIST:"Wish list"};

const drinks = [
  {name:"Chai",label:"Chai lover",Icon:Leaf},
  {name:"Coffee",label:"Coffee addict",Icon:Coffee},
  {name:"None",label:"None",Icon:Moon}
] as const;
function GuestWall({notes,refresh}:{notes:Note[];refresh:()=>void}){
  const [draft,set]=useState<Note>({name:"",text:"",paper:0,ink:0});
  const [saving,busy]=useState(false);
  const [message,say]=useState("");
  async function save(){
    busy(true);
    try{
      const response=await fetch("/api/library-notes",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(draft)});
      if(response.status===429){say("Wait 15 seconds between notes.");return}
      if(!response.ok)throw Error();
      set({...draft,text:"",name:""});say("Pinned to the wall.");refresh();
    } catch {say("The wall is unavailable. Your note hasn’t been posted.")}
    finally{busy(false)}
  }
  return <>
    <p>{notes.length ? notes.length+" pinned · Newest first" : "No notes yet. Be the first to pin one!"}</p>
    <p>Pick a paper and pen. Your note will be public. The wall keeps the latest 60 notes.</p>
    <details open={!notes.length}><summary>✎ &nbsp; Write a note</summary><form onSubmit={e=>{e.preventDefault();void save()}}>
      <div className={s.options}>
        {[paper,ink].map((palette,k)=><div key={k}>
          {palette.map((color,i)=><button type="button" key={i} aria-pressed={(k?draft.ink:draft.paper)===i}
            aria-label={k?["Black pen","Blue pen","Red pen"][i]:["Yellow paper","Pink paper","Mint paper","Lavender paper"][i]}
            style={{background:color}} onClick={()=>set({...draft,[k?"ink":"paper"]:i})}>{k===1&&<PenLine size={15}/>}</button>)}
        </div>)}
      </div>
      <div className={s.note} style={{background:paper[draft.paper],color:ink[draft.ink]}}>
        <textarea maxLength={140} required placeholder="What would you read here?" aria-label="Guest note" value={draft.text} onChange={e=>set({...draft,text:e.target.value})}/>
        <input placeholder="Your name (optional)" aria-label="Your name" maxLength={22} value={draft.name} onChange={e=>set({...draft,name:e.target.value})}/>
      </div>
      <button className={s.primary} disabled={saving||!draft.text.trim()}><StickyNote size={16}/> Pin note</button>
      <p role="status">{message}</p>
    </form></details>
    <div className={s.notes}>
      {notes.map((note,i)=><motion.div key={i} initial={{scale:.9}} animate={{scale:1}} className={s.note}
        style={{background:paper[note.paper],color:ink[note.ink]}}>{note.text}<b>— {note.name}</b></motion.div>)}
    </div>

  </>;
}

export function LibraryOverlay(){
  const {setActiveModal}=useModal();
  const canvas=useRef<HTMLCanvasElement>(null);
  const room=useRef<ReturnType<typeof createRoom>|null>(null);
  const scroller=useRef<HTMLDivElement>(null);
  const dialog=useRef<HTMLDialogElement>(null);
  const [panel,show]=useState<Panel|null>(null);
  const [selected,choose]=useState(0);
  const [hover,highlight]=useState(-1);
  const [reading,read]=useState(-1);
  const [phase,setPhase]=useState("Lighting the lamps…");
  const [search,find]=useState("");
  const [category,filter]=useState("All");
  const [wish,setWish]=useState(7);
  const [notes,setNotes]=useState<Note[]>([]);
  const [failed,fail]=useState(false);
  const [offline,setOffline]=useState(false);
  const selectedBook=books[selected];
  const waiting=phase==="Read more?";
  const hoveredNote=hover<=-3 ? notes[-3-hover] : null;
  const walking=reading>=0&&!waiting&&phase!=="See you soon";
  function catalogue(tab:"Browse books"|"Wishlist"){
    find("");filter("All");show(tab);
  }
  function startReading(drink:Drink){
    if(!room.current||walking)return;
    room.current.read(selected,drink);
    read(selected);setPhase("Walking to the shelf");show(null);highlight(-1);
  }
  function pick(id:number){
    if(id<=-2)show(wall);
    if(id<0)return;
    choose(id);show("Book details");
  }
  async function refresh(){
    try{
      const res=await fetch("/api/library-notes",{cache:"no-store"});
      if(!res.ok)throw Error();
      setNotes(await res.json());setOffline(false);
    }catch{setOffline(true)}
  }
  useEffect(()=>{
    let alive=true;
    const old=document.body.style.overflow;
    document.body.style.overflow="hidden";
    import("./room").then(({createRoom})=>{
      if(!alive||!canvas.current)return;
      const node=canvas.current;
      room.current=createRoom(node,{hover:highlight,pick,phase:setPhase});

      node.addEventListener("webglcontextlost",()=>fail(true),{once:true});
    }).catch(()=>{if(alive)fail(true)});
    void refresh();
    return ()=>{alive=false;room.current?.dispose();room.current=null;document.body.style.overflow=old};
  },[]);
  useEffect(()=>{room.current?.notes(notes)},[notes,phase]);
  function pan(x:number,behavior:ScrollBehavior="smooth"){
    const div=scroller.current;
    if(div)div.scrollTo({left:div.scrollWidth*x-div.clientWidth/2,behavior});
  }
  useEffect(()=>{
    const node=scroller.current!;
    const observer=new ResizeObserver(()=>pan(.432,"instant"));
    observer.observe(node);return ()=>observer.disconnect();
  },[]);
  useEffect(()=>{
    if(panel){
      if(!dialog.current?.open)dialog.current?.showModal();
      if(dialog.current)dialog.current.scrollTop=0;
      if(panel===wall)void refresh();
      const escape=(e:KeyboardEvent)=>{
        if(e.key==="Escape"){e.stopPropagation();e.preventDefault();show(null)}
      }
      window.addEventListener("keydown",escape,true);
      return ()=>window.removeEventListener("keydown",escape,true);
    }
    dialog.current?.close();
  },[panel]);
  useEffect(()=>{
    const div=scroller.current;
    if(!div||reading<0)return;
    const x=phase.startsWith("Choose") ? .432 : phase.startsWith("Sipping")||phase==="Reading"||phase==="Heading to the desk" ? .61:phase==="See you soon" ? .432:phase==="Leaving the room" ? 0:.28+reading%5*.078;
    div.scrollTo({left:div.scrollWidth*x-div.clientWidth/2,behavior:"smooth"});
  },[phase,reading]);
  return <motion.section className={s.library} data-lenis-prevent="true" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
    <header>
      <div><small>ANIKET’S WORLD &nbsp; / &nbsp; 01</small><h1>The <em>Library</em></h1></div>
      <nav>

        <button onClick={()=>show(sponsor)}><Gift size={17}/>Sponsor</button>
        <button aria-label="Leave library" onClick={()=>setActiveModal(null)}><X size={19}/></button>
      </nav>
    </header>
    <div className={s.world}>
      <div className={s.scroll} ref={scroller}>
        <canvas ref={canvas} aria-label="Aniket’s 3D library. Select a book or use the Books menu."/>
      </div>
      {!failed&&<div className={s.pan}>
        <button onClick={()=>pan(.432)}>Shelf</button><button onClick={()=>pan(.61)}>Desk</button><button aria-label="Pan to guest wall" onClick={()=>pan(.795)}>Board</button>
      </div>}
      {failed&&<div className={s.fallback}><p>3D is unavailable on this device.</p><button onClick={()=>catalogue(browse)}>Browse books</button></div>}
      <AnimatePresence>
        {hoveredNote&&!panel&&!waiting&&<motion.div className={s.hint} key={hover} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0}}>
          <small>Guest wall · {hoveredNote.name}</small><p style={{overflowWrap:"anywhere",fontSize:18}}>{hoveredNote.text}</p>
        </motion.div>}
        {hover>=0&&!panel&&!waiting&&<motion.div key={hover} className={s.hint} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0}}>
          <small>{status[books[hover].status]} · {books[hover].author}</small><h3>{books[hover].title}</h3>{blurbs[hover]}
        </motion.div>}
      </AnimatePresence>
    </div>
    <footer>
      <div className={s.status} aria-live="polite">
        <span><i/> Aniket</span>
        <div>{failed?"Catalogue mode":phase}{walking&&phase!=="Leaving the room"?" · "+books[reading].title:""}</div>
      </div>
      <nav aria-label="Library sections">
        <button onClick={()=>catalogue(browse)}><BookOpen size={16}/>Books</button>
        <button onClick={()=>catalogue("Wishlist")}><Heart size={16}/>Wishlist</button>
        <button onClick={()=>show(wall)}><StickyNote size={16}/>Wall</button>
      </nav>
    </footer>
    <AnimatePresence>
      {waiting&&!panel&&<motion.div className={s.again} role="group" aria-label="Read more?" initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} exit={{opacity:0,y:15}}>
        <small>✦ &nbsp; BACK ON THE SHELF</small>
        <h3>One more chapter?</h3>
        <p>Want to read another book with me?</p>
        <div><button className={s.primary} onClick={()=>catalogue(browse)}>Yes, pick a book</button>
          <button onClick={()=>{room.current?.leave();setPhase("Leaving the room")}}>No, call it a night</button></div>
      </motion.div>}
    </AnimatePresence>
    <dialog ref={dialog} className={s.dialog} onCancel={()=>show(null)} onClick={e=>{if(e.target===dialog.current)show(null)}}>
      {panel&&<motion.div key={panel} initial={{y:10,opacity:0}} animate={{y:0,opacity:1}}>
        <div className={s.title}><h2>{panel}</h2><button aria-label="Close panel" onClick={()=>show(null)}><X size={18}/></button></div>
        {(panel===browse||panel==="Wishlist")&&<>
          <input type="search" aria-label="Find a book" placeholder="Search title or author" value={search} onChange={e=>find(e.target.value)}/>
          <select aria-label="Category" value={category} onChange={e=>filter(e.target.value)}>
            {Array.from(new Set(["All",...books.filter(b=>(b.status==="WISHLIST")===(panel==="Wishlist")).map(b=>b.category)])).map(c=><option key={c}>{c}</option>)}
          </select>
          <div className={s.list}>{books.map((b,i)=>(b.status==="WISHLIST")===(panel==="Wishlist")&&(category==="All"||category===b.category)&&
            (b.title+" "+b.author).toLowerCase().includes(search.toLowerCase())&&
            <button key={b.id} onClick={()=>pick(i)}><i style={{background:colors[i]}}/><div>{b.title}<p>{b.author} · {status[b.status]}</p></div></button>)}</div>
        </>}
        {panel==="Book details"&&<>
          <small>{selectedBook.category} · {status[selectedBook.status]}</small>
          <h3>{selectedBook.title}</h3><p>by {selectedBook.author}{selectedBook.rating>0&&" · ★ "+selectedBook.rating+" · "+selectedBook.pagesRead+" pages read"}</p>
          <p>{blurbs[selected]}</p>
          {selectedBook.status==="WISHLIST"?<button className={s.primary} onClick={()=>{setWish(selected);show(sponsor)}}>Sponsor this book</button>:
            !failed&&<button disabled={walking||!room.current} className={s.primary} onClick={()=>show("Pick your vibe")}><BookOpen size={16}/>{walking?"Aniket is reading":"Read with Aniket"}</button>}
          <a href={selectedBook.amazonUrl} target="_blank" rel="noopener noreferrer">View on Amazon <ArrowUpRight size={16}/></a>
          <button onClick={()=>catalogue(selectedBook.status==="WISHLIST"?"Wishlist":browse)}>Back to {selectedBook.status==="WISHLIST"?"wishlist":"books"}</button>
        </>}
        {panel==="Pick your vibe"&&<>
          <small>READING WITH ANIKET</small>
          <h3>{selectedBook.title}</h3>
          <p>What’s going in the green mug?</p>
          <div className={s.drinks}>{drinks.map(({name,label,Icon})=>
            <button key={name} onClick={()=>startReading(name)}><Icon size={22}/>{label}</button>
          )}</div>
        </>}
        {panel===sponsor&&<>
          <p>Choose a title from my wish list and email me to arrange a copy. No payment is collected here.</p>
          <select aria-label="Wish list" value={wish} onChange={e=>setWish(Number(e.target.value))}>
            {books.map((b,i)=>b.status==="WISHLIST"&&<option key={b.id} value={i}>{b.title}</option>)}
          </select>
          <p>{blurbs[wish]}</p>
          <a className={s.primary} href={"mailto:upadhyayaniket29@gmail.com?subject="+encodeURIComponent("Book sponsorship · "+books[wish].title)+"&body="+encodeURIComponent("Hi Aniket, I’d like to sponsor "+books[wish].title+" by "+books[wish].author+". How can we arrange it?")}>Email Aniket <ArrowUpRight size={16}/></a>
          <a href={books[wish].amazonUrl} target="_blank" rel="noopener noreferrer">View book <ArrowUpRight size={16}/></a>
        </>}
        {panel===wall&&<>{offline&&<p>Unable to load the wall right now.</p>}<GuestWall notes={notes} refresh={refresh}/></>}
      </motion.div>}
    </dialog>
  </motion.section>
}
export default LibraryOverlay;
