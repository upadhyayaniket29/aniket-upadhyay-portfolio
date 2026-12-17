import { NextRequest } from "next/server";

const github = "https://github.com/upadhyayaniket29";
const repo = github + "/aniket-upadhyay-portfolio";
const sources = {
  chess: "https://www.chess.com/member/elonhover",
  duo: "https://www.duolingo.com/profile/uaniket2906",
  github,
  leetcode: "https://leetcode.com/u/upadhyayaniket29/",
};

// Public profile results recorded on 17 December 2026.
const snapshot = {
  chess: { text: "Rapid 794 (peak 945), blitz 237 and bullet 168.", href: sources.chess },
  duo: { text: "10,158 total XP, including 9,585 XP in French, and a 94-day streak.", href: sources.duo },
  github: { text: "Latest public push on Dec 13, 2026 UTC · aniket-upadhyay-portfolio · 95d3836\nSync AboutWindowCardV2 intro and Tech Stack pills with updated resume", href: repo + "/commit/95d3836fd19f221cdfbcca7537697f6deb0c8b7b" },
  leetcode: { text: "Most recent accepted submission: Sqrt(x) on Dec 12, 2026 UTC.", href: "https://leetcode.com/problems/sqrtx/" },
};

function date(value: string | number) {
  return new Date(value).toLocaleDateString("en-US", {timeZone:"UTC",dateStyle:"medium"});
}

async function lookup(topic: keyof typeof snapshot) {
  const signal = AbortSignal.timeout(topic === "github" ? 12000 : 6000);
  async function read(url: string, options: RequestInit = {}) {
    const response = await fetch(url, {
      ...options, signal, next: { revalidate: 600 },
      headers: { "User-Agent": "AniketPortfolio/1.0 (+https://aniket-upadhyay.online)", ...options.headers },
    });
    if (!response.ok) throw Error("Profile unavailable");
    return response.json();
  }

  if (topic === "chess") {
    const stats = await read("https://api.chess.com/pub/player/elonhover/stats");
    const {chess_rapid:r, chess_blitz:b, chess_bullet:u} = stats;
    if (![r.last.rating,r.best.rating,b.last.rating,u.last.rating].every(Number.isInteger)) throw Error();
    return {text: `Rapid ${r.last.rating} (peak ${r.best.rating}), blitz ${b.last.rating} and bullet ${u.last.rating}.`,href:sources.chess};
  }
  if (topic === "duo") {
    const {users:[user]} = await read("https://www.duolingo.com/2017-06-30/users?username=uaniket2906&fields=users%7Busername,streak,totalXp,courses,learningLanguage%7D");
    const french = user.courses.find((c:{learningLanguage:string}) => c.learningLanguage === "fr");
    if (user.username !== "uaniket2906" || ![user.totalXp,user.streak,french.xp].every(Number.isInteger)) throw Error();
    return {text:`${user.totalXp.toLocaleString("en-US")} total XP, including ${french.xp.toLocaleString("en-US")} XP in French, and a ${user.streak}-day streak.`,href:sources.duo};
  }
  if (topic === "leetcode") {
    const {data:{recentAcSubmissionList:[problem]}} = await read("https://leetcode.com/graphql/", {
      method:"POST",headers:{"Content-Type":"application/json"},
      body:JSON.stringify({query:'{recentAcSubmissionList(username: "upadhyayaniket29", limit: 1){title titleSlug timestamp}}'})
    });
    if (!problem.title || !problem.timestamp) throw Error();
    return {text:`Most recent accepted submission: ${problem.title} on ${date(Number(problem.timestamp)*1000)} UTC.`,href:"https://leetcode.com/problems/"+encodeURIComponent(problem.titleSlug)+"/"};
  }
  const events = await read("https://api.github.com/users/upadhyayaniket29/events/public");
  const push = events.find((event:{type:string}) => event.type === "PushEvent");
  const name = push.repo.name;
  const sha = push.payload.head;
  if (!/^[\w.-]+\/[\w.-]+$/.test(name) || !/^[a-f0-9]{40}$/.test(sha)) throw Error();
  const {commit} = await read(`https://api.github.com/repos/${name}/commits/${sha}`);
  return {text:`Latest public push on ${date(push.created_at)} UTC · ${name.split("/")[1]} · ${sha.slice(0,7)}\n${commit.message.split("\n")[0].slice(0,200)}`,href:`https://github.com/${name}/commit/${sha}`};
}

export async function GET(request: NextRequest) {
  const topic = request.nextUrl.searchParams.get("topic");
  if (topic !== "chess" && topic !== "duo" && topic !== "github" && topic !== "leetcode") {
    return new Response(null,{status:400});
  }
  try {
    return Response.json({...await lookup(topic), label:"View source"});
  } catch {
    return Response.json({...snapshot[topic], label:"Saved Dec 17, 2026 · View source"});
  }
}
