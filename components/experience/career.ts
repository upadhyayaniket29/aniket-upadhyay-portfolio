export const career = [
  {
    name:"Ghar Mandir", role:"Founder’s Office Intern", date:"Dec 2024 – Jan 2025", short:"Ghar Mandir",
    description:"Worked with the founding team to put strategy into practice and develop processes for a growing operation.",
    skills:["Operations","Process management","Strategy"],
    color:"#95b9eb"
  },
  {
    name:"DRDE Gwalior", role:"Software Development Intern", date:"Jun – Jul 2025", short:"DRDE", location:"Gwalior · On-site",
    description:"At the Defence Research & Development Establishment, Aniket worked on the Monthly Report System using PHP and MySQL and built a Python Tkinter interface for GROMACS research workflows.",
    skills:["Python","Tkinter","PHP","MySQL"],
    color:"#e8734c"
  },
  {
    name:"Praedico Global Research", role:"Web Development Intern", date:"Jan – Mar 2026", short:"Praedico", location:"Remote",
    description:"Built responsive forms with validation and state management in Next.js, then connected them to REST APIs and database schemas for student and course records.",
    skills:["Next.js","Tailwind CSS","Node.js","REST APIs"],
    color:"#a39ae9"
  },
  {
    name:"Intervue.io", role:"Operation Scheduling Intern", date:"Apr – Jun 2026", short:"Intervue.io", location:"Remote",
    description:"Coordinated interview schedules and onboarded interviewers. Received a Certificate of Appreciation for Outstanding Interviewer Onboarding Performance.",
    skills:["Scheduling","Onboarding","Operations"],
    color:"#7dcac1"
  },
  {
    name:"Synk IN", role:"Full Stack Developer", date:"Jun – Sep 2026", short:"Synk IN",
    description:"Developed responsive pages and reusable React components, connected them to APIs, fixed interface bugs and tested features with Git and GitHub.",
    skills:["React","JavaScript","Tailwind CSS","API integration"],
    color:"#ffb453"
  }
];

export function careerAnswer(question:string) {
  const q = question.toLowerCase();
  const named = /synk|sync in/.test(q) ? [career[4]] :
    /ghar|mandir/.test(q) ? [career[0]] : /drde|drdo|gromacs|monthly report/.test(q) ? [career[1]] :
    /praedico/.test(q) ? [career[2]] : /intervue|onboarding/.test(q) ? [career[3]] : [];
  const roles = named.length ? named :
    /first (role|job)|start.*career|career.*start|first internship|where.*start/.test(q) ? [career[0]] :
    /(last|latest|recent) (job|role|company|position)|last work/.test(q) ? [career[4]] :
    /\bintern(ship)?s?\b/.test(q) ? career.filter(job=>job.role.includes("Intern")) :
    /career|experience|where.*work|employer|companies|job history|work history|timeline|worked at/.test(q) ? career : [];
  if (!roles.length) return;
  return { text: roles.map(job => {
    const heading = job.name+" · "+job.role+" · "+job.date+(job.location?" · "+job.location:"");
    return roles.length>2 ? heading : heading+"\n"+job.description+"\n"+job.skills.join(" · ");
  }).join("\n\n") };
}
