export type Answer = { text:string; href?:string; label?:string };
const resume = {href:"/resume.pdf",label:"Read résumé"};
const veltrix = "Veltrix audits websites, scores SEO by category and uses Google Gemini to suggest fixes. Aniket built it with React, Node.js, Express, MongoDB and Browserbase. It saves accounts and audit history.";
const zento = "Zento Cars lets renters browse cars and check availability. Owners manage vehicles and bookings from a dashboard. It uses React, Node.js, Express, MongoDB and JWT authentication.";
const synk = "Synk IN · Full Stack Developer (Jun–Sep 2026)\nHe built responsive React and Tailwind pages, reusable components and API integrations, tested features and fixed UI bugs using Git and GitHub.";
const praedico = "Praedico Global Research · Web Development Intern (Jan–Mar 2026)\nHe built forms with validation, interactive pages, APIs and database schemas for managing students and courses.";
const drde = "DRDE, Defence Research & Development Establishment · Software Development Intern (Jun–Jul 2025)\nHe developed a Monthly Report System and helped a Scientist ‘F’ build a Python Tkinter interface for GROMACS research workflows.";
const skills = [
  "Languages · C++, JavaScript, Python, SQL",
  "Frontend · React, Redux, Tailwind CSS, HTML5, CSS3",
  "Backend · Node.js, Express, REST APIs, authentication, authorization and CRUD",
  "Data · MongoDB, MySQL and vector databases",
  "AI · LLMs, RAG, prompt engineering, embeddings, vector search and agentic AI",
  "Infrastructure · Docker, Kubernetes, GitHub Actions, Vercel and AWS fundamentals",
  "Tools · Git, GitHub, Postman and VS Code",
  "Foundations · DSA, system design, DBMS, operating systems, networks, OOP and SDLC",
];

type Entry = [RegExp,string,Partial<Answer>?];
const entries: Entry[] = [
  [/veltrix|seo|browserbase|gemini/,veltrix,{href:"https://seo-rank-tracker-o68w.vercel.app/",label:"Open Veltrix"}],
  [/zento|rental|car booking/,zento,{href:"https://zentocars.vercel.app/",label:"Open Zento Cars"}],
  [/zink|chat app/,"Zink is Aniket’s real-time chat app. It uses WebSockets to deliver messages."],
  [/student management/,"His student management portal separates admin and student dashboards with JWT authentication, bcrypt and a MongoDB backend."],
  [/synk/,synk,resume],[/praedico/,praedico,resume],[/drde|drdo|gromacs|monthly report/,drde,resume],
  [/current work|working on|building (now|these days)|currently (building|doing|working|developing)|current project|latest project|right now|these days|focus|^now\b/,"Aniket is working on this portfolio, including TEKINA and the certificate printers. He’s also exploring how embeddings and vector search help AI tools retrieve relevant context."],
  [/project|built|builds?|portfolio|created|made|shipped|his work/,"His résumé features two projects.\n\n"+veltrix+"\n\n"+zento,resume],
  [/intern|experience|career|where.*work|employ|company|companies|job history/,[synk,praedico,drde].join("\n\n"),resume],
  [/educat|college|university|gpa|marks|degree|graduat|stud(y|ied)|mits|school/,"Aniket earned a B.Tech in Computer Science and Design at MITS, Gwalior (2022–2026), with a CGPA of 7.49.",resume],
  [/certif|course|udemy|claude|anthropic/,"His résumé lists Full Stack Generative and Agentic AI with Python and Docker and Kubernetes for Beginners (Udemy), AI Fluency: Framework & Foundations (Anthropic), and Career Essentials in Generative AI by Microsoft and LinkedIn.",resume],
  [/award|achieve|hackathon|sparkathon|startup cell|leadership|\bsih\b/,"He participated in Walmart Sparkathon 2025 and the Smart India Hackathon. He was also a core member of the Startup Cell at MITS Gwalior.",resume],
  [/stack|skill|technolog|language|tool|framework|frontend|backend|program|react|java|python|sql|node|docker|cloud|\bai\b|genai|rag\b|llm|dsa|database|c\+\+/,skills.join("\n"),resume],
  [/linkedin/,"Aniket is on LinkedIn.",{href:"https://www.linkedin.com/in/aniket-upadhyay-02ba07222/",label:"Connect on LinkedIn"}],
  [/phone|mobile|call him|number/,"His professional contact number is listed on the résumé.",resume],
  [/contact|email|reach|hire|connect|touch|available|availability|collaborat/,"Email Aniket at upadhyayaniket29@gmail.com to discuss a role or project.",{href:"mailto:upadhyayaniket29@gmail.com",label:"Email Aniket"}],
  [/locat|based|city|country|lives? in|where.*(from|live|aniket)|hometown/,"Aniket is based in Gwalior, India (IST)."],
  [/hobb|off the clock|free time|interest/,"He plays chess as elonhover and studies French on Duolingo as uaniket2906."],
  [/resume|résumé|\bcv\b/,"His résumé covers Veltrix, Zento Cars, three work experiences, education and certifications.",resume],
  [/tekina|who are you|your name|what can you/,"I’m TEKINA, Aniket’s portfolio guide. I can walk you through his résumé or check his public coding, chess and language activity."],
  [/who is|who s|whos|about (him|aniket|me)|what is his name|what does aniket do|what is aniket|introduce|what does he do|profession|summary|background|^aniket|^hi\b|^hello|^hey/,"Aniket Upadhyay is a full-stack software engineer from Gwalior. He studied Computer Science and Design at MITS and builds web apps, real-time systems and AI tools. Ask me about Veltrix or his work at DRDE.",resume]
];

export async function answer(question:string, previous=""):Promise<Answer> {
  let q = question.toLowerCase().replace(/['’]/g,"");
  const topic = /chess|\belo\b|blitz|bullet|rapid|rating|elonhover/.test(q) ? "chess"
    : /duo|french|streak|\bxp\b|uaniket2906/.test(q) ? "duo"
    : /leet\s*code|last problem|latest problem|problem.*solv|last solved|last question|recent.*solv/.test(q) ? "leetcode"
    : /commit|push|github activity|latest.*github/.test(q) ? "github" : "";
  if (topic) {
    const response = await fetch("/api/tekina?topic="+topic);
    if (!response.ok) throw Error();
    return response.json();
  }
  if (/which project|what project/.test(q) && /currently|working|now/.test(q)) q="current work";
  if (/github/.test(q) && !/veltrix|zento/.test(q)) return {text:"His GitHub handle is @upadhyayaniket29.",href:"https://github.com/upadhyayaniket29",label:"Open GitHub"};
  if (/\bit\b|tell me more|its stack/.test(q) && !/veltrix|zento/.test(q)) q+=" "+(previous.toLowerCase().match(/veltrix|zento|drde|synk|praedico/)?.[0] || "");
  const entry = entries.find(([pattern]) => pattern.test(q));
  if (!entry) return {text:"I don’t have that detail. Try asking about Aniket’s education, experience, projects or recent activity."};
  if (/github|repo|source code/.test(q) && /veltrix|zento/.test(q)) return {text:entry[1],href:"https://github.com/upadhyayaniket29/"+(q.includes("veltrix")?"SEO_rank_tracker":"ZentoCars-fullstack"),label:"View repository"};
  return {text:entry[1],...entry[2]};
}
