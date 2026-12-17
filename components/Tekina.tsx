"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp, ArrowUpRight, RotateCcw } from "lucide-react";
import { careerAnswer } from "./experience/career";
import { answer, type Answer } from "./tekinaAnswers";
import s from "./Tekina.module.css";

const prompts = ["Current work", "All projects", "Tech stack", "Chess rating", "Duolingo XP", "Latest commit", "Last LeetCode problem", "Experience", "Education", "Contact"];
type Message = Answer & { user?: boolean };

export default function Tekina({experience=false}:{experience?:boolean}) {
  const id = experience ? "experience-tekina" : "tekina";
  const suggestions = experience ? ["Career timeline","First role","Latest role","Ghar Mandir","DRDE","Praedico","Intervue.io","Synk IN","Tech stack","Contact"] : prompts;
  const [messages,setMessages] = useState<Message[]>([]);
  const [question,setQuestion] = useState("");
  const [busy,setBusy] = useState(false);
  const log = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  },[messages,busy]);

  async function ask(value:string) {
    const text = value.trim();
    if (!text || busy) return;
    setBusy(true);
    setQuestion("");
    setMessages(old => [...old.slice(-38),{text,user:true}]);
    try {
      const reply = careerAnswer(text) ?? await answer(text,messages[messages.length-2]?.text);
      setMessages(old => [...old,reply]);
    } catch {
      setMessages(old => [...old,{text:"I couldn’t reach that profile. Try again or ask me about Aniket’s résumé."}]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section id={id} className={s.shell} aria-labelledby={id+"-heading"}>
      <div className={s.bio}>
        <div>
          <small>Still curious?</small>
          <h2 id={id+"-heading"}>Ask <em>TEKINA</em></h2>
        </div>
        <div className={s.portrait}>
          <img src="/avatar.jpg" alt="TEKINA, Aniket’s illustrated avatar"/>
          <span>{busy ? "Checking" : "Online"}</span>
        </div>
      </div>
      <div className={s.console} data-lenis-prevent="true">
        <div className={s.log} ref={log} role="log" aria-label="Conversation with TEKINA" tabIndex={0}>
          <p>Hey, I’m TEKINA. {experience ? "Ask me where Aniket started, what he built at DRDE or what he worked on at Synk IN." : "Ask me about Aniket’s projects, his latest commit or how he’s doing on the chessboard."}</p>
          {messages.map((message,i) => (
            <p key={i} className={message.user ? s.user : undefined}>
              <span className="sr-only">{message.user ? "You" : "TEKINA"} </span>
              {message.text}
              {message.href && <a href={message.href} target="_blank" rel="noopener noreferrer">{message.label} <ArrowUpRight size={14}/></a>}
            </p>
          ))}
          {busy && <p>Checking the public profile…</p>}
        </div>
        <div className={s.prompts}>
          {suggestions.map(prompt => <button key={prompt} disabled={busy} onClick={() => ask(prompt)}>{prompt}</button>)}
        </div>
        <form onSubmit={event => {event.preventDefault(); void ask(question);}}>
          {messages.length > 0 && <button type="button" aria-label="Clear conversation" disabled={busy} onClick={() => {setMessages([]);setQuestion("");}}><RotateCcw size={16}/></button>}
          <input value={question} onChange={e => setQuestion(e.target.value)} maxLength={300} placeholder="Ask about Aniket…" aria-label="Ask TEKINA" autoComplete="off"/>
          <button aria-label="Send question" disabled={!question.trim() || busy}><ArrowUp size={20}/></button>
        </form>
      </div>
    </section>
  );
}
