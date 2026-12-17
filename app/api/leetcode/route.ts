import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const username = "upadhyayaniket29";
  try {
    const res = await fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json", Referer: "https://leetcode.com" },
      signal: AbortSignal.timeout(5000),
      next: { revalidate: 600 },
      body: JSON.stringify({ variables: { username }, query: `
        query profile($username: String!) {
          allQuestionsCount { difficulty count }
          matchedUser(username: $username) {
            profile { ranking reputation }
            userCalendar { submissionCalendar }
            submitStats {
              acSubmissionNum { difficulty count submissions }
              totalSubmissionNum { difficulty submissions }
            }
          }
        }` }),
    });
    const { data } = await res.json();
    const user = data.matchedUser;
    const count = (list: {difficulty:string; count:number; submissions:number}[], level:string) => {
      const entry = list.find(x => x.difficulty === level);
      if (!entry) throw new Error("Missing difficulty");
      return entry;
    };
    const solved = user.submitStats.acSubmissionNum;
    const total = data.allQuestionsCount;
    const attempts = count(user.submitStats.totalSubmissionNum, "All").submissions;
    return NextResponse.json({
      status: "success", username,
      totalSolved: count(solved,"All").count, totalQuestions: count(total,"All").count,
      easySolved: count(solved,"Easy").count, totalEasy: count(total,"Easy").count,
      mediumSolved: count(solved,"Medium").count, totalMedium: count(total,"Medium").count,
      hardSolved: count(solved,"Hard").count, totalHard: count(total,"Hard").count,
      acceptanceRate: attempts ? Math.round(count(solved,"All").submissions * 1000 / attempts) / 10 : 0,
      ranking: user.profile.ranking, contributionPoints: user.profile.reputation,
      submissionCalendar: JSON.parse(user.userCalendar.submissionCalendar),
    });
  } catch {
    return NextResponse.json({ status: "offline", username });
  }
}
