"use client";

import { useState, type CSSProperties } from "react";
import { ArrowUpRight, Car, ChartNoAxesCombined, Github, GraduationCap, MessagesSquare, Minus, Plus, QrCode, Radio } from "lucide-react";
import s from "./Projects.module.css";

const projects = [
  {
    id: "veltrix", name: "Veltrix", icon: ChartNoAxesCombined, color: "#ffa34c",
    summary: "An AI-powered SEO audit that turns a URL into a list of fixes.",
    details: "Browserbase loads the page for analysis. Veltrix scores each SEO category, uses Gemini to suggest improvements and saves audit history for each account.",
    stack: ["React", "Express", "MongoDB", "Gemini", "Browserbase"],
    live: "https://seo-rank-tracker-o68w.vercel.app/", repo: "SEO_rank_tracker"
  },
  {
    id: "zento", name: "Zento Cars", icon: Car, color: "#94b5ff",
    summary: "A car rental platform for drivers and vehicle owners.",
    details: "Drivers can browse cars and check availability for their dates. Owners manage listings and bookings from a dedicated dashboard, backed by JWT authentication.",
    stack: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    live: "https://zentocars.vercel.app/", repo: "ZentoCars-fullstack"
  },
  {
    id: "zink", name: "Zink", icon: MessagesSquare, color: "#d29bff",
    summary: "One-to-one chat with instant messages and online presence.",
    details: "The full app uses Socket.io for delivery, Zustand for client state and JWT for accounts. The local demo lets you try both sides of a conversation in one tab.",
    stack: ["React", "Socket.io", "Zustand", "MongoDB", "DaisyUI"],
    live: "/projects/zink.html", repo: "fullstack-chat-app"
  },
  {
    id: "student", name: "Student Management System", icon: GraduationCap, color: "#8ee0ca",
    summary: "A campus portal with separate dashboards for students and admins.",
    details: "Role-based permissions control who can view and update records. The API handles sign-in with JWT and protects passwords with bcrypt.",
    stack: ["Next.js", "TypeScript", "Express", "MongoDB"],
    live: "https://student-management-system-woad-beta.vercel.app/", repo: "student-management-system"
  },
  {
    id: "qr", name: "QR Code Generator", icon: QrCode, color: "#f6d378",
    summary: "Turn a link or a short message into a scannable QR code.",
    details: "A single input handles both URLs and plain text. The generated code appears directly in the form, ready to scan from another device.",
    stack: ["HTML", "CSS", "JavaScript"],
    live: "https://upadhyayaniket29.github.io/QR-Code-Generator/", repo: "QR-Code-Generator"
  },
  {
    id: "portfolio", name: "Aniket OS", icon: Radio, color: "#ff8655",
    summary: "The portfolio you’re exploring, built like a personal desktop.",
    details: "Tune into Aniket FM, print a certificate or ask TEKINA about my work. Each window opens from the same dock so you can switch between projects, reading and music.",
    stack: ["Next.js", "TypeScript", "Framer Motion", "Tailwind CSS"],
    live: "/", repo: "aniket-upadhyay-portfolio"
  }
];

function Folder({project, index}: {project: typeof projects[number]; index:number}) {
  const [open,setOpen] = useState(false);
  const {id,name,icon:Icon,summary,details,stack,color,live,repo} = project;
  const image = "/projects/"+id+".webp";
  return (
    <article className={s.card} style={{"--tint":color} as CSSProperties} data-open={open}>
      <button className={s.stage} type="button" aria-label={open ? "Close "+name : "Open "+name} aria-expanded={open} onClick={()=>setOpen(!open)}>
        <span className={s.index}>AU / 0{index+1}</span>
        <span className={s.back}/>
        <span className={s.prints}>
          <span className={s.paper}><img src={image} alt=""/></span>
          <span className={s.paper}><img src={image} alt=""/></span>
          <span className={s.paper}><Icon/><b>{name}</b></span>
        </span>
        <span className={s.glass}><Icon size={23}/></span>
        {open && <img className={s.preview} src={image} alt={name+" interface"}/>}
        <span className={s.expand}>{open ? <Minus size={16}/> : <Plus size={16}/>}</span>
      </button>
      <div className={s.copy}>
        <h3>{name}</h3>
        <p>{summary}</p>
        {open && <div className={s.more}><p>{details}</p><div>{stack.map(t=><span key={t}>{t}</span>)}</div></div>}
        <div className={s.links}>
          <a href={live} target="_blank" rel="noopener noreferrer">{id==="zink" ? "Local demo" : "Live site"} <ArrowUpRight size={16}/></a>
          <a href={"https://github.com/upadhyayaniket29/"+repo} target="_blank" rel="noopener noreferrer"><Github size={15}/> GitHub</a>
        </div>
      </div>
    </article>
  );
}

export function ProjectGallery({featured=false}:{featured?:boolean}) {
  return <div className={s.gallery}>
    <div className={s.grid}>
      {projects.slice(0,featured?2:projects.length).map((project,index)=><Folder key={project.id} project={project} index={index}/>)}
    </div>
  </div>;
}

export default function ProjectsModalContent() {
  return (
    <div className={s.archive}>
      <header>
        <small>0{projects.length} PROJECTS</small>
        <h2>Things I’ve <em>built</em></h2>
        <p>Open a folder for a closer look.</p>
      </header>
      <ProjectGallery/>
    </div>
  );
}
