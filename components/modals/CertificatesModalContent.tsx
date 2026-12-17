"use client";

import React, { useState } from "react";
import { ArrowUpRight, Lock, LockOpen, Printer } from "lucide-react";
import styles from "./Certificates.module.css";

interface Certificate {
  id: number;
  title: string;
  organization: string;
  date: string;
  skills: string[];
  description?: string;
  verifyUrl?: string;
  pdfUrl?: string;
}

export const certificates: Certificate[] = [
  {
    id: 1,
    title: "Introduction to Subagents",
    organization: "Anthropic",
    date: "March 2026",
    skills: ["AI Subagents", "Agentic Workflows"],
    description: "Completed Anthropic's Introduction to Subagents course. Gained foundational understanding of multi-agent architectures, tool calling, and autonomous execution.",
    verifyUrl: "https://verify.skilljar.com/c/petzkbapfh9g",
  },

  {
    id: 3,
    title: "Customer Service: Problem Solving and Troubleshooting",
    organization: "LinkedIn Learning",
    date: "2024",
    skills: ["Customer Support", "Customer Service"],
    description: "Mastered strategic troubleshooting workflows, effective communication, and problem resolution frameworks.",
    verifyUrl: "https://www.linkedin.com/learning/certificates/899909ad6468930375f0e55804bf43a5da729e33ccdf22f0a74d64ce0b439813?trk=share_certificate",
  },
  {
    id: 4,
    title: "Digital Marketing Foundation",
    organization: "LinkedIn Learning",
    date: "2024",
    skills: ["Digital Marketing", "Growth Strategy"],
    description: "Covered digital marketing strategy, channel allocation, performance analytics, and content optimization.",
    verifyUrl: "https://www.linkedin.com/learning/certificates/26c3cda02075653cbe22f938809c7c3334ee12c5bed81d9daeae8d734ad4b6ae?trk=share_certificate",
  },
  {
    id: 5,
    title: "What is Graphic Design",
    organization: "LinkedIn Learning",
    date: "2024",
    skills: ["Graphic Design", "Visual Hierarchy"],
    description: "Explored visual design fundamentals, layout composition, typography rules, and brand aesthetic principles.",
    verifyUrl: "https://www.linkedin.com/learning/certificates/d588a99dcbe5e35d2457af8473be478bff8a1dadeb624be57f2be8203a7eb51d?trk=share_certificate",
  }
];

export default function CertificatesModalContent() {
  const [locks, setLocks] = useState<number[]>([]);
  const allLocked = locks.length === certificates.length;

  return (
    <div className={styles.collection}>
      <header className={styles.toolbar}>
        <span>{certificates.length} certificates</span>
        <button type="button" onClick={() => setLocks(allLocked ? [] : certificates.map(c => c.id))}>
          {allLocked ? <LockOpen size={14}/> : <Lock size={14}/>}
          {allLocked ? "Unlock all" : "Lock all"}
        </button>
      </header>
      <div className={styles.grid}>
        {certificates.map((cert, index) => {
          const locked = locks.includes(cert.id);
          const number = String(index + 1).padStart(2, "0");
          return (
            <article key={cert.id} className={styles.unit} data-locked={locked}>
              <div className={styles.machine}>
                <div className={styles.row}>
                  <span className={styles.brand}><Printer size={15}/> AU / CERT–{number}</span>
                  <button type="button" aria-pressed={locked} aria-label={`Lock ticket for ${cert.title}`}
                    onClick={() => setLocks(ids => ids.includes(cert.id)
                      ? ids.filter(id => id !== cert.id) : [...ids, cert.id])}>
                    {locked ? <Lock size={13}/> : <LockOpen size={13}/>}
                    {locked ? "Locked" : "Unlocked"}
                  </button>
                </div>
                <div className={styles.display}>
                  <i/>{locked ? "Locked" : "Printing"}<span aria-hidden="true"/>
                </div>
              </div>
              <div className={styles.feed}>
                <div className={styles.paper}>
                  <div className={styles.stub}>
                    <span className={styles.barcode}/> Nº 00{number}
                  </div>
                  <div className={styles.body}>
                    <div className={styles.row}>
                      <strong>{cert.organization}</strong>
                      <span>{cert.date}</span>
                    </div>
                    <h3>{cert.title}</h3>
                    <p>{cert.description}</p>
                    <div className={styles.skills}>{cert.skills.join(" · ")}</div>
                    <footer className={styles.row}>
                      <span className={styles.stamp}>Issued</span>
                      {cert.verifyUrl && <a href={cert.verifyUrl} target="_blank" rel="noopener noreferrer"
                        aria-label={`Verify ${cert.title}`}>Verify certificate <ArrowUpRight size={15}/></a>}
                      {cert.pdfUrl && <a href={cert.pdfUrl} download>PDF</a>}
                    </footer>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
