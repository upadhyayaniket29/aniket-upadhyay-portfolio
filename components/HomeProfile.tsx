"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Award, FileText, Github, Linkedin, Mail, Terminal } from "lucide-react";
import Highlights from "./Highlights";
import { useModal } from "./ModalProvider";
import Calendar from "./activity/Calendar";
import { ProjectGallery } from "./modals/ProjectsModalContent";
import Tekina from "./Tekina";
import s from "./HomeProfile.module.css";

function OffTheClock() {
  const [streak, setStreak] = useState<number | null>(null);
  useEffect(() => {
    fetch("/api/duolingo").then(res => res.json()).then(data => setStreak(data.streak)).catch(() => {});
  }, []);

  return (
    <section className={s.panel}>
      <h2>Off the clock</h2>
      <div className={s.pair}>
        <a className={s.chess} href="https://www.chess.com/member/elonhover" target="_blank" rel="noopener noreferrer">
          <span className={s.board} aria-hidden="true"><span>♞</span></span>
          <small>Chess.com</small>
          <h3>Your move.</h3>
          <p>Play a game with me</p>
          <strong>@elonhover <ArrowUpRight size={16}/></strong>
        </a>
        <a className={s.french} href="https://www.duolingo.com/profile/uaniket2906" target="_blank" rel="noopener noreferrer">
          <img src="/duo.svg" alt="Duo the owl" width="112" height="108"/>
          <small>Duolingo</small>
          <h3 lang="fr">Bonjour !</h3>
          <p>{streak != null ? `French · ${streak}-day streak` : "94-day French streak reached"}</p>
          <strong>@uaniket2906 <ArrowUpRight size={16}/></strong>
        </a>
      </div>
    </section>
  );
}

export default function HomeProfile() {
  const { setActiveModal } = useModal();
  return (
    <div className={s.page}>
      <section className={s.panel}>
        <div className={s.identity}>
          <img src="/avatar.jpg" alt="Aniket Upadhyay" width="176" height="176" className={s.avatar}/>
          <div>
            <h1>Aniket <em>Upadhyay</em></h1>
            <p>I build full-stack web apps and AI tools.</p>
            <div className={s.social}>
              <a href="https://github.com/upadhyayaniket29" aria-label="GitHub"><Github/></a>
              <a href="https://www.linkedin.com/in/aniket-upadhyay-02ba07222/" aria-label="LinkedIn"><Linkedin/></a>
              <a href="mailto:upadhyayaniket29@gmail.com" aria-label="Email Aniket"><Mail/></a>
              <button onClick={() => setActiveModal("terminal")} aria-label="Open terminal"><Terminal/></button>
            </div>
          </div>
        </div>
        <div className={s.about}>
          <h2>About me</h2>
          <p>I’m Aniket, a Computer Science &amp; Design graduate. I like working on both sides of a screen, from the way a message appears in a chat to the WebSocket connection that gets it there.</p>
          <p>These days I’m exploring how to give AI tools useful context with embeddings, vector search and retrieval-augmented generation.</p>
        </div>
        <div className={s.actions}>
          <a href="/resume.pdf" aria-haspopup="dialog" onClick={event => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            setActiveModal("resume");
          }}><FileText size={16}/> Resume</a>
          <button onClick={() => setActiveModal("projects")}>Explore projects <ArrowUpRight size={17}/></button>
        </div>
      </section>
      <Calendar platform="github"/>
      <OffTheClock/>
      <section className={s.panel}>
        <h2>Featured work</h2>
        <ProjectGallery featured/>
        <div className={s.actions}>
          <button onClick={() => setActiveModal("certificates")}><Award size={18}/> Certificates</button>
          <button onClick={() => setActiveModal("projects")}>All projects <ArrowUpRight size={17}/></button>
        </div>
      </section>
      <section className={s.panel}>
        <h2>I work with</h2>
        <div className={s.stack}>
          {["C++", "JavaScript", "Python", "SQL", "React.js", "Tailwind CSS", "Redux", "HTML & CSS", "Node.js", "Express.js", "REST APIs", "MongoDB", "Vector databases", "Generative AI", "LLMs & RAG", "Agentic AI", "Prompt engineering", "Docker", "Kubernetes", "Git & GitHub", "GitHub Actions", "AWS", "Vercel", "Postman", "System design", "DSA"].map(item => <span key={item}>{item}</span>)}
        </div>
      </section>
      <Highlights/>
      <Calendar platform="leetcode"/>
      <section className={s.panel}>
        <h2>Get in touch</h2>
        <div className={s.contact}>
          <p>Have a project in mind?</p>
          <button onClick={() => setActiveModal("contact")}>Say hello <ArrowUpRight size={18}/></button>
        </div>
      </section>
      <Tekina/>
    </div>
  );
}
