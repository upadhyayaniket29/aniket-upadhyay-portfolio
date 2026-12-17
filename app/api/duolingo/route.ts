export async function GET() {
  try {
    const response = await fetch(
      "https://www.duolingo.com/2017-06-30/users?username=uaniket2906&fields=users%7Busername,streak,learningLanguage%7D",
      { next: { revalidate: 3600 }, signal: AbortSignal.timeout(4000) }
    );
    if (response.ok) {
      const profile = (await response.json()).users?.[0];
      if (profile?.username === "uaniket2906" && Number.isInteger(profile.streak)) {
        return Response.json({ streak: profile.streak });
      }
    }
  } catch {
    // Keep the profile link usable when Duolingo is unavailable.
  }
  return Response.json({ streak: null });
}
