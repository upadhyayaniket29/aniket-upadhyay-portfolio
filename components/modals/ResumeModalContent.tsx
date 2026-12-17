"use client";

import React from "react";
import { Download, Copy, Check, FileText, Mail, MapPin, Phone, Github, Linkedin, Globe, ExternalLink } from "lucide-react";

export default function ResumeModalContent() {
  const [copied, setCopied] = React.useState(false);

  const [manualLink, setManualLink] = React.useState("");
  const handleCopyLink = async () => {
    const link = new URL("/resume.pdf", window.location.origin).href;
    try {
      await navigator.clipboard.writeText(link);
      setManualLink("");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
      setManualLink(link);
    }
  };

  return (
    <div className="w-full max-w-[900px] mx-auto pb-16">
      {/* Top Action Bar */}
      <div className="w-full bg-[#141416] border border-white/10 rounded-xl p-3 sm:p-4 mb-6 sm:mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-lg">
        <div className="flex items-center gap-2 text-zinc-300 min-w-0 w-full sm:w-auto">
          <FileText className="w-4 h-4 text-[#eb6e00] flex-shrink-0" />
          <span className="text-xs font-mono font-semibold truncate">Aniket_Upadhyay_Resume.pdf</span>
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto sm:shrink-0">
          <button
            onClick={handleCopyLink}
            className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg hover:bg-white/10 border border-white/10 text-xs font-mono text-zinc-300 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-zinc-400" />
                <span>Copy Link</span>
              </>
            )}
          </button>
          <a
            href="/resume.pdf"
            download="Aniket_Upadhyay_Resume.pdf"
            className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-[#eb6e00] hover:bg-[#ff8a1c] text-white text-xs font-mono font-bold transition-all cursor-pointer shadow-[0_0_15px_rgba(235,110,0,0.4)] active:scale-95 whitespace-nowrap"
          >
            <Download className="w-4 h-4 text-white" />
            <span>Download PDF</span>
          </a>
        </div>
      </div>

      {manualLink && <label className="block mb-5 text-sm text-zinc-300">
        Copy this PDF link
        <input readOnly value={manualLink} onFocus={event => event.target.select()}
          className="block mt-2 w-full rounded bg-black p-3 text-white select-text"/>
      </label>}

      {/* HTML Resume Container (No fake PDF styling, native blending) */}
      <div className="relative">
        {/* Header Section */}
        <header className="border-b border-white/10 pb-8 mb-8 text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-white tracking-tight uppercase mb-2">
            Aniket <span className="text-[#eb6e00]">Upadhyay</span>
          </h1>
          <p className="text-sm sm:text-base font-mono text-zinc-200 tracking-wide mb-4">
            Software Engineer <span className="text-[#eb6e00]">|</span> Full Stack Developer <span className="text-[#eb6e00]">|</span> GenAI
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-zinc-400 font-mono">
            <span className="flex items-center gap-1.5 hover:text-white transition-colors cursor-default"><Phone className="w-3.5 h-3.5" /> +91-9179303750</span>
            <span className="flex items-center gap-1.5 hover:text-white transition-colors cursor-default"><MapPin className="w-3.5 h-3.5" /> Gwalior, India</span>
            <a href="mailto:upadhyayaniket29@gmail.com" className="flex items-center gap-1.5 hover:text-[#eb6e00] transition-colors"><Mail className="w-3.5 h-3.5" /> upadhyayaniket29@gmail.com</a>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 mt-4 text-[13px] font-medium text-zinc-300">
            <a href="https://aniket-upadhyay.online/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-[#eb6e00] transition-colors"><Globe className="w-3.5 h-3.5" /> aniket-upadhyay.online</a>
            <a href="https://www.linkedin.com/in/aniket-upadhyay-02ba07222/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-[#eb6e00] transition-colors"><Linkedin className="w-3.5 h-3.5" /> LinkedIn</a>
            <a href="https://github.com/upadhyayaniket29" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-[#eb6e00] transition-colors"><Github className="w-3.5 h-3.5" /> GitHub</a>
          </div>
        </header>

        {/* Main Content */}
        <div className="space-y-10 relative z-10">
          
          {/* Professional Summary */}
          <section>
            <h2 className="text-[11px] font-mono tracking-[0.2em] text-[#eb6e00] uppercase mb-4">Professional Summary</h2>
            <p className="text-[14px] text-zinc-300 leading-[1.8] font-sans">
              B.Tech Computer Science and Design graduate with hands-on experience building full-stack web applications, REST APIs, real-time systems, and AI-powered applications. Experienced with React, Node.js, Express.js, MongoDB, SQL, Docker, and GenAI concepts including RAG, embeddings, vector databases, and LLM application development. Strong foundation in Data Structures and Algorithms, System Design, DBMS, Operating Systems, Computer Networks, OOP, and SDLC.
            </p>
          </section>

          {/* Technical Skills */}
          <section>
            <h2 className="text-[11px] font-mono tracking-[0.2em] text-[#eb6e00] uppercase mb-4">Technical Skills</h2>
            <div className="bg-white/[0.02] border border-white/5 rounded-xl p-5 overflow-x-auto">
              <table className="w-full text-left border-collapse text-[13px]">
                <tbody>
                  <tr className="border-b border-white/5">
                    <th className="py-3 pr-4 font-mono text-zinc-400 font-normal w-1/3 align-top whitespace-nowrap">Languages</th>
                    <td className="py-3 text-zinc-200 font-medium font-sans">C++, JavaScript, Python, SQL</td>
                  </tr>
                  <tr className="border-b border-white/5">
                    <th className="py-3 pr-4 font-mono text-zinc-400 font-normal align-top whitespace-nowrap">Frontend</th>
                    <td className="py-3 text-zinc-200 font-medium font-sans leading-relaxed">React.js, Tailwind CSS, Redux, HTML5, CSS3</td>
                  </tr>
                  <tr className="border-b border-white/5">
                    <th className="py-3 pr-4 font-mono text-zinc-400 font-normal align-top whitespace-nowrap">Backend</th>
                    <td className="py-3 text-zinc-200 font-medium font-sans leading-relaxed">Node.js, Express.js, REST APIs, Authentication &amp; Authorization, CRUD Operations</td>
                  </tr>
                  <tr className="border-b border-white/5">
                    <th className="py-3 pr-4 font-mono text-zinc-400 font-normal align-top whitespace-nowrap">Databases</th>
                    <td className="py-3 text-zinc-200 font-medium font-sans">MongoDB, MySQL, Vector Databases</td>
                  </tr>
                  <tr className="border-b border-white/5">
                    <th className="py-3 pr-4 font-mono text-zinc-400 font-normal align-top whitespace-nowrap">AI / GenAI</th>
                    <td className="py-3 text-zinc-200 font-medium font-sans leading-relaxed">Generative AI, LLMs, RAG, Prompt Engineering, Embeddings, Vector Search, Agentic AI</td>
                  </tr>
                  <tr className="border-b border-white/5">
                    <th className="py-3 pr-4 font-mono text-zinc-400 font-normal align-top whitespace-nowrap">Cloud / DevOps</th>
                    <td className="py-3 text-zinc-200 font-medium font-sans leading-relaxed">Docker, Kubernetes, Git, GitHub, GitHub Actions, Vercel, AWS fundamentals</td>
                  </tr>
                  <tr className="border-b border-white/5">
                    <th className="py-3 pr-4 font-mono text-zinc-400 font-normal align-top whitespace-nowrap">Core CS</th>
                    <td className="py-3 text-zinc-200 font-medium font-sans leading-relaxed">Data Structures &amp; Algorithms, System Design, DBMS, Operating Systems, Computer Networks, OOP, SDLC</td>
                  </tr>
                  <tr>
                    <th className="py-3 pr-4 font-mono text-zinc-400 font-normal align-top whitespace-nowrap">Tools</th>
                    <td className="py-3 text-zinc-200 font-medium font-sans">Git, GitHub, Postman, VS Code</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Experience */}
          <section>
            <h2 className="text-[11px] font-mono tracking-[0.2em] text-[#eb6e00] uppercase mb-5">Experience</h2>
            <div className="space-y-6">
              <div className="relative pl-5 border-l border-white/10">
                <div className="absolute w-2 h-2 rounded-full bg-[#eb6e00] -left-[4.5px] top-1.5 border-2 border-[#0a0a0a]"></div>
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-2">
                  <div>
                    <h3 className="text-[15px] font-bold text-white">Full Stack Developer</h3>
                    <div className="text-[13px] text-zinc-400 mt-1">Synk IN</div>
                  </div>
                  <div className="text-[12px] font-mono text-zinc-500 mt-1 md:mt-0">Jun 2026 – Sep 2026</div>
                </div>
                <ul className="list-disc list-outside ml-4 mt-3 space-y-2 text-[14px] text-zinc-300 leading-relaxed marker:text-zinc-600">
                  <li>Developed responsive web pages using React.js, JavaScript, and Tailwind CSS.</li>
                  <li>Built reusable UI components and integrated APIs to handle website data and user interactions.</li>
                  <li>Fixed UI bugs, tested features, and managed code using Git and GitHub.</li>
                </ul>
              </div>

              <div className="relative pl-5 border-l border-white/10">
                <div className="absolute w-2 h-2 rounded-full bg-[#eb6e00] -left-[4.5px] top-1.5 border-2 border-[#0a0a0a]"></div>
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-2">
                  <div>
                    <h3 className="text-[15px] font-bold text-white">Web Development Intern</h3>
                    <div className="text-[13px] text-zinc-400 mt-1">Praedico Global Research</div>
                  </div>
                  <div className="text-[12px] font-mono text-zinc-500 mt-1 md:mt-0">Jan 2026 – Mar 2026</div>
                </div>
                <ul className="list-disc list-outside ml-4 mt-3 space-y-2 text-[14px] text-zinc-300 leading-relaxed marker:text-zinc-600">
                  <li>Designed and implemented responsive web pages with form validation and interactive UI components.</li>
                  <li>Developed backend APIs and database schemas supporting CRUD operations for students and courses.</li>
                  <li>Integrated frontend components with backend services to enable smooth data handling and application functionality.</li>
                </ul>
              </div>

              <div className="relative pl-5 border-l border-white/10">
                <div className="absolute w-2 h-2 rounded-full bg-zinc-600 -left-[4.5px] top-1.5 border-2 border-[#0a0a0a]"></div>
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-2">
                  <div>
                    <h3 className="text-[15px] font-bold text-white">Software Development Intern</h3>
                    <div className="text-[13px] text-zinc-400 mt-1">DRDE, Defence Research &amp; Development Establishment</div>
                  </div>
                  <div className="text-[12px] font-mono text-zinc-500 mt-1 md:mt-0">Jun 2025 – Jul 2025</div>
                </div>
                <ul className="list-disc list-outside ml-4 mt-3 space-y-2 text-[14px] text-zinc-300 leading-relaxed marker:text-zinc-600">
                  <li>Developed a Monthly Report System and assisted in GUI development tasks for GROMACS under the supervision of Scientist ‘F’.</li>
                  <li>Used Python Tkinter to build GUI components for the GROMACS-related application, improving interaction with research tools and workflows.</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Projects */}
          <section>
            <h2 className="text-[11px] font-mono tracking-[0.2em] text-[#eb6e00] uppercase mb-5">Projects</h2>
            <div className="grid gap-6">
              
              <div className="bg-white/[0.02] border border-white/5 p-5 rounded-xl hover:bg-white/[0.04] transition-colors">
                <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-2 mb-3">
                  <h3 className="text-[15px] font-bold text-white flex flex-wrap items-center gap-3">
                    <span>Veltrix | AI-Powered SEO Analysis Platform</span>
                    <div className="flex items-center gap-2 text-[10px] font-mono">
                      <a href="https://seo-rank-tracker-o68w.vercel.app/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#eb6e00]/10 text-[#eb6e00] hover:bg-[#eb6e00]/20 transition-colors">
                        <span>Live Demo</span>
                        <ExternalLink className="w-2.5 h-2.5" />
                      </a>
                      <a href="https://github.com/upadhyayaniket29/SEO_rank_tracker" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/5 text-zinc-300 hover:bg-white/10 transition-colors">
                        <span>GitHub</span>
                        <ExternalLink className="w-2.5 h-2.5" />
                      </a>
                    </div>
                  </h3>
                </div>
                <div className="text-[12px] font-mono text-zinc-500 mb-3"><span className="text-zinc-400">Tech:</span> React.js, Node.js, Express.js, MongoDB, Google Gemini API, Browserbase</div>
                <ul className="list-disc list-outside ml-4 space-y-1.5 text-[13px] text-zinc-300 leading-relaxed marker:text-zinc-600">
                  <li><strong className="text-zinc-200">SEO Audit &amp; Scoring:</strong> Analyzes websites and generates overall SEO scores with category-wise performance insights.</li>
                  <li><strong className="text-zinc-200">AI-Powered Recommendations:</strong> Integrates Google Gemini API to generate SEO insights and actionable website optimization suggestions.</li>
                  <li><strong className="text-zinc-200">Full-Stack Integration:</strong> Connects frontend, backend APIs, and MongoDB to manage user accounts and analysis history.</li>
                </ul>
              </div>

              <div className="bg-white/[0.02] border border-white/5 p-5 rounded-xl hover:bg-white/[0.04] transition-colors">
                <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-2 mb-3">
                  <h3 className="text-[15px] font-bold text-white flex flex-wrap items-center gap-3">
                    <span>Zento Cars | Full Stack Car Rental Platform</span>
                    <div className="flex items-center gap-2 text-[10px] font-mono">
                      <a href="https://zentocars.vercel.app/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#eb6e00]/10 text-[#eb6e00] hover:bg-[#eb6e00]/20 transition-colors">
                        <span>Live Demo</span>
                        <ExternalLink className="w-2.5 h-2.5" />
                      </a>
                      <a href="https://github.com/upadhyayaniket29/ZentoCars-fullstack" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/5 text-zinc-300 hover:bg-white/10 transition-colors">
                        <span>GitHub</span>
                        <ExternalLink className="w-2.5 h-2.5" />
                      </a>
                    </div>
                  </h3>
                </div>
                <div className="text-[12px] font-mono text-zinc-500 mb-3"><span className="text-zinc-400">Tech:</span> React.js, Node.js, Express.js, MongoDB, JWT Authentication</div>
                <ul className="list-disc list-outside ml-4 space-y-1.5 text-[13px] text-zinc-300 leading-relaxed marker:text-zinc-600">
                  <li><strong className="text-zinc-200">Vehicle Booking Workflow:</strong> Implemented vehicle browsing, availability checks to streamline the car rental process.</li>
                  <li><strong className="text-zinc-200">Owner Dashboard:</strong> Integrated backend functionality to support vehicle management and booking operations for car owners.</li>
                  <li><strong className="text-zinc-200">Booking &amp; Data Management:</strong> Managed booking records and vehicle availability through MongoDB, supporting rental operations and consistent data handling.</li>
                </ul>
              </div>

            </div>
          </section>

          {/* Education */}
          <section>
            <h2 className="text-[11px] font-mono tracking-[0.2em] text-[#eb6e00] uppercase mb-4">Education</h2>
            <div className="space-y-4">
              <div className="flex flex-col md:flex-row md:justify-between md:items-center p-4 rounded-xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-colors">
                <div>
                  <h3 className="text-[14px] font-bold text-white">B.Tech in Computer Science and Design</h3>
                  <div className="text-[13px] text-zinc-400 mt-0.5">MITS, Gwalior</div>
                </div>
                <div className="flex flex-col md:items-end mt-2 md:mt-0">
                  <span className="text-[12px] font-mono text-[#eb6e00]">2022 – 2026</span>
                  <span className="text-[13px] text-zinc-300 font-semibold mt-0.5">CGPA: 7.49</span>
                </div>
              </div>
            </div>
          </section>

          {/* Certifications */}
          <section>
            <h2 className="text-[11px] font-mono tracking-[0.2em] text-[#eb6e00] uppercase mb-4">Certifications</h2>
            <div className="bg-white/[0.02] border border-white/5 p-5 rounded-xl hover:bg-white/[0.04] transition-colors">
              <ul className="list-disc list-outside ml-4 space-y-2 text-[14px] text-zinc-300 leading-relaxed marker:text-[#eb6e00]">
                <li>Full Stack Generative and Agentic AI with Python — Udemy</li>
                <li>Claude Academy: AI Fluency: Framework &amp; Foundations — Anthropic</li>
                <li>Career Essentials in Generative AI by Microsoft and LinkedIn — LinkedIn Learning</li>
                <li>Docker and Kubernetes for Beginners | DevOps Journey — Udemy</li>
              </ul>
            </div>
          </section>

          {/* Achievements */}
          <section>
            <h2 className="text-[11px] font-mono tracking-[0.2em] text-[#eb6e00] uppercase mb-4">Achievements</h2>
            <div className="bg-white/[0.02] border border-white/5 p-5 rounded-xl hover:bg-white/[0.04] transition-colors">
              <ul className="list-disc list-outside ml-4 space-y-2 text-[14px] text-zinc-300 leading-relaxed marker:text-[#eb6e00]">
                <li>Participated in Walmart Sparkathon 2025 and Smart India Hackathon (SIH)</li>
                <li>Core Member, Startup Cell, MITS Gwalior</li>
              </ul>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}
