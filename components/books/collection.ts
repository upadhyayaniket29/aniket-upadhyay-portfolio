export const MY_BOOKS = [
  {
    id: "1",
    title: "Atomic Habits",
    author: "James Clear",
    category: "Self-Improvement",
    status: "COMPLETED",
    pagesRead: 320,
    rating: 5.0,
    cover: "https://covers.openlibrary.org/b/isbn/0735211299-L.jpg",
    fallback: ["#0f172a", "#1e3a5f"],
    amazonUrl: "https://www.amazon.in/Atomic-Habits-James-Clear/dp/1847941834/"
  },
  {
    id: "2",
    title: "Elon Musk",
    author: "Ashlee Vance",
    category: "Biography",
    status: "COMPLETED",
    pagesRead: 400,
    rating: 4.8,
    cover: "/books/elon_musk.png",
    fallback: ["#0c0c1a", "#1e1b4b"],
    amazonUrl: "https://www.amazon.in/Elon-Musk-Ashlee-Vance/dp/0062301233/"
  },
  {
    id: "3",
    title: "Rich Dad Poor Dad",
    author: "Robert Kiyosaki",
    category: "Finance",
    status: "COMPLETED",
    pagesRead: 336,
    rating: 4.5,
    cover: "https://covers.openlibrary.org/b/isbn/1612680194-L.jpg",
    fallback: ["#431407", "#7c2d12"],
    amazonUrl: "https://www.amazon.in/Rich-Dad-Poor-Middle-Anniversary/dp/1612681131/"
  },
  {
    id: "4",
    title: "The Richest Man in Babylon",
    author: "George S. Clason",
    category: "Finance",
    status: "TO_READ",
    pagesRead: 0,
    rating: 0,
    cover: "https://covers.openlibrary.org/b/isbn/0451205367-L.jpg",
    fallback: ["#2c1810", "#4a2a18"],
    amazonUrl: "https://www.amazon.in/Richest-Man-Babylon-George-Clason/dp/9388144317/"
  },
  {
    id: "5",
    title: "How to Win Friends and Influence People",
    author: "Dale Carnegie",
    category: "Self-Improvement",
    status: "TO_READ",
    pagesRead: 0,
    rating: 0,
    cover: "https://covers.openlibrary.org/b/isbn/1439167346-L.jpg",
    fallback: ["#1a2e35", "#2a4a55"],
    amazonUrl: "https://www.amazon.in/Friends-Influence-People-English-Communication/dp/9371420995/"
  },
  {
    id: "6",
    title: "The Psychology of Money",
    author: "Morgan Housel",
    category: "Finance",
    status: "TO_READ",
    pagesRead: 0,
    rating: 0,
    cover: "https://covers.openlibrary.org/b/isbn/0857197681-L.jpg",
    fallback: ["#2d3a2a", "#4a5a4a"],
    amazonUrl: "https://www.amazon.in/Psychology-Money-Morgan-Housel/dp/9390166268/"
  },
  {
    id: "7",
    title: "The Subtle Art of Not Giving a F*ck",
    author: "Mark Manson",
    category: "Self-Improvement",
    status: "TO_READ",
    pagesRead: 0,
    rating: 0,
    cover: "https://covers.openlibrary.org/b/isbn/0062457713-L.jpg",
    fallback: ["#4a1c1c", "#6a2a2a"],
    amazonUrl: "https://www.amazon.in/Subtle-Art-Not-Giving/dp/0062641549/"
  },
  {
    id: "8",
    title: "Zero to One",
    author: "Peter Thiel",
    category: "Business",
    status: "WISHLIST",
    pagesRead: 0,
    rating: 0,
    cover: "https://covers.openlibrary.org/b/isbn/0804139296-L.jpg",
    fallback: ["#b45309", "#78350f"],
    amazonUrl: "https://www.amazon.in/Zero-One-Notes-Startups-Future/dp/0753555190/"
  },
  {
    id: "9",
    title: "Can't Hurt Me",
    author: "David Goggins",
    category: "Self-Improvement",
    status: "WISHLIST",
    pagesRead: 0,
    rating: 0,
    fallback: ["#78350f", "#451a03"],
    amazonUrl: "https://www.amazon.in/Cant-Hurt-Me-Master-Mind/dp/1544512287/"
  },
  {
    id: "10",
    title: "Rework",
    author: "Jason Fried & DHH",
    category: "Business",
    status: "WISHLIST",
    pagesRead: 0,
    rating: 0,
    cover: "https://covers.openlibrary.org/b/isbn/0307463745-L.jpg",
    fallback: ["#1e293b", "#0f172a"],
    amazonUrl: "https://www.amazon.in/Rework-Jason-Fried/dp/0307463745/"
  }
];

export const blurbs = [
  "James Clear breaks habit formation into small changes in your environment, routines and identity.",
  "Ashlee Vance traces Musk’s path from South Africa to the early days of SpaceX and Tesla.",
  "Two father figures offer contrasting lessons about income, ownership and financial independence.",
  "Parables set in ancient Babylon explore saving, managing debt and putting money to work.",
  "Carnegie explores how listening, showing appreciation and handling disagreement can change a conversation.",
  "Short stories about how luck, patience and personal experience shape the way we handle money.",
  "A blunt guide to choosing which problems deserve your limited time and energy.",
  "Peter Thiel asks what it takes to create a new market instead of competing in an existing one.",
  "David Goggins recounts his path through military training and endurance sports, and the limits he learned to question.",
  "The founders of Basecamp challenge common ideas about business plans, meetings, growth and productivity."
];
export const colors = ["#dd782a","#39536d","#865081","#a34128","#27706a","#a47e3f","#d54c28","#24478a","#425345","#962e32"];
export type Note = { text:string; name:string; paper:number; ink:number };
export const paper = ["#ffe299","#fda99c","#a3dcc4","#bfc3ff"];
export const ink = ["#282023","#26448c","#8d2834"];
