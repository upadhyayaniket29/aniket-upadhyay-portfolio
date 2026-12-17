import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const platform = request.nextUrl.searchParams.get("platform");
  const year = Number(request.nextUrl.searchParams.get("year"));
  const current = new Date().getUTCFullYear();
  if (!Number.isInteger(year) || year < current - 2 || year > current ||
      (platform !== "github" && platform !== "leetcode")) {
    return NextResponse.json({error:"Invalid calendar"}, {status:400});
  }
  const options = {signal: AbortSignal.timeout(7000), next: {revalidate: 3600}};
  const days: Record<string,number> = {};
  try {
    if (platform === "github") {
      const res = await fetch("https://github-contributions-api.jogruber.de/v4/upadhyayaniket29?y="+year, options);
      const {contributions} = await res.json();
      if (!res.ok || !contributions?.length) throw Error();
      for (const {date,count} of contributions) {
        if (date.startsWith(year+"-") && count > 0) days[date] = count;
      }
    } else {
      const res = await fetch("https://leetcode.com/graphql/", {
        ...options, method:"POST",
        headers:{"Content-Type":"application/json",Referer:"https://leetcode.com/"},
        body:JSON.stringify({query:`{matchedUser(username:"upadhyayaniket29"){userCalendar(year:${year}){submissionCalendar}}}`})
      });
      const {data} = await res.json();
      const entries: Record<string,number> = JSON.parse(data.matchedUser.userCalendar.submissionCalendar);
      for (const [seconds,count] of Object.entries(entries)) {
        const day = new Date(Number(seconds)*1000).toISOString().slice(0,10);
        if (day.startsWith(year+"-") && count > 0) days[day] = count;
      }
    }
    return NextResponse.json({days}, {headers:{"Cache-Control":"public, max-age=900, stale-while-revalidate=3600"}});
  } catch {
    return NextResponse.json({offline:true});
  }
}
