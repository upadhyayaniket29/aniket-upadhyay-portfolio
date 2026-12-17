<div align="center">

# Aniket OS

**Aniket Upadhyay’s interactive developer portfolio**

[Visit the portfolio](https://aniket-upadhyay.online/) · [Explore projects](https://aniket-upadhyay.online/#projects) · [Ask TEKINA](https://aniket-upadhyay.online/#tekina) · [View my résumé](https://aniket-upadhyay.online/resume.pdf)

</div>

[![Aniket OS homepage with an illustrated portrait, introduction, GitHub contribution calendar and floating dock](docs/screenshots/home.jpg)](https://aniket-upadhyay.online/)

I’m Aniket, a full-stack developer who builds web apps and AI tools. I wanted visitors to be able to skim my work in a minute or spend a little longer exploring the things I enjoy. The dock gets you to my projects and résumé. The library lets you pick a book, order chai and settle in.

## Inside the portfolio

### [The Library](https://aniket-upadhyay.online/#library)

[![A moonlit 3D reading room with Aniket, a bookshelf, a desk lamp and a wall of handwritten notes](docs/screenshots/library.jpg)](https://aniket-upadhyay.online/#library)

Pick a title from the shelf and choose chai, coffee or neither. My character carries the book to the desk, reads it, then returns it before you choose what’s next. You can also browse my wishlist or leave a note on the guest wall.

| [Projects](https://aniket-upadhyay.online/#projects) | [Experience](https://aniket-upadhyay.online/#experience) |
| --- | --- |
| [![Project folders for Veltrix, Zento Cars and Zink](docs/screenshots/projects.jpg)](https://aniket-upadhyay.online/#projects) | [![Five roles mapped onto orbits around a glowing sun](docs/screenshots/experience.jpg)](https://aniket-upadhyay.online/#experience) |
| Open a folder to see how I built each app. Start with **Veltrix**, an SEO auditing tool, or **Zento Cars**, a car rental platform. | Follow my path from **Ghar Mandir** to **Synk IN**. The closer a planet is to the sun, the more recent the role. |
| **[Certificates](https://aniket-upadhyay.online/#certificates)** | **[Now · Aniket FM](https://aniket-upadhyay.online/#now)** |
| [![Animated ticket printers showing my certificates](docs/screenshots/certificates.jpg)](https://aniket-upadhyay.online/#certificates) | [![Aniket FM with a sunset skyline and a radio dial](docs/screenshots/now.jpg)](https://aniket-upadhyay.online/#now) |
| Lock a ticket to hold it still, read the skills and follow the issuer’s verification link. | Turn the dial to switch between what I’m building, learning, reading and listening to. |

### [Ask TEKINA](https://aniket-upadhyay.online/#tekina)

[![TEKINA answering a question about my education](docs/screenshots/tekina.jpg)](https://aniket-upadhyay.online/#tekina)

Try **“What did you build at DRDE?”** or **“What was your last accepted LeetCode problem?”** TEKINA matches questions to curated answers about my work and calls server routes for recent activity. It runs without an LLM API key.

## How it works

| Feature | Implementation |
| --- | --- |
| Desktop and windows | [Next.js App Router](app/page.tsx), React 19 and TypeScript. The dock opens each section in place. Press **Esc** to close a window. |
| Motion and styling | Framer Motion, Tailwind CSS and CSS Modules handle transitions, layout and the charcoal-and-orange theme. |
| Reading room | [Three.js](components/books/room.ts) renders the room and character. The [library controls](components/books/LibraryOverlay.tsx) manage book selection, drinks and reading sessions. |
| Activity calendars | [GitHub](https://aniket-upadhyay.online/#github) counts contributions and [LeetCode](https://aniket-upadhyay.online/#leetcode) counts submissions. The [calendar](components/activity/Calendar.tsx) starts with a dated snapshot, then refreshes from the selected year’s public data. |
| TEKINA | [Question matching](components/tekinaAnswers.ts) and [career history](components/experience/career.ts) supply the answers. A [server route](app/api/tekina/route.ts) looks up GitHub, LeetCode, Chess.com and Duolingo activity. |

## Run locally

Use Node.js 22 or 24 and npm. The main portfolio runs without environment variables.

```bash
git clone https://github.com/upadhyayaniket29/aniket-upadhyay-portfolio.git
cd aniket-upadhyay-portfolio
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). To test a production build, stop the development server and run `npm run build` followed by `npm start`.

<details>
<summary><strong>Spotify and guest wall configuration</strong></summary>

The music card displays my favorites by default. To show current or recent playback, add these server-side variables to an untracked `.env.local` file and restart Next.js.

```dotenv
SPOTIFY_CLIENT_ID=
SPOTIFY_CLIENT_SECRET=
SPOTIFY_REFRESH_TOKEN=
```

The refresh token needs the `user-read-currently-playing` and `user-read-recently-played` scopes. Keep these values out of Git.

The [guest wall](app/api/library-notes/route.ts) stores the latest 60 public notes in `.library-data/wall.json`. Local storage requires a writable filesystem. For a serverless deployment such as Vercel, connect the route to a persistent database or object store before relying on guest posts.

</details>

---

[aniket-upadhyay.online](https://aniket-upadhyay.online/) · [LinkedIn](https://www.linkedin.com/in/aniket-upadhyay-02ba07222/) · [Email](mailto:upadhyayaniket29@gmail.com)
