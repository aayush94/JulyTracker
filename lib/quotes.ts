export interface Quote {
  text: string;
  author: string;
}

// 31 short quotes on discipline, consistency, and hard work — one per day of July.
// Indexed 0..30 (day 1 => index 0). Deterministic: same quote all day.
export const QUOTES: Quote[] = [
  { text: "We are what we repeatedly do. Excellence, then, is not an act, but a habit.", author: "Will Durant" },
  { text: "Discipline is the bridge between goals and accomplishment.", author: "Jim Rohn" },
  { text: "Success is the sum of small efforts repeated day in and day out.", author: "Robert Collier" },
  { text: "The pain you feel today will be the strength you feel tomorrow.", author: "Anonymous" },
  { text: "Motivation gets you started. Discipline keeps you going.", author: "John C. Maxwell" },
  { text: "Suffer the pain of discipline or suffer the pain of regret.", author: "Jim Rohn" },
  { text: "Hard work beats talent when talent doesn't work hard.", author: "Tim Notke" },
  { text: "Don't count the days. Make the days count.", author: "Muhammad Ali" },
  { text: "The body achieves what the mind believes.", author: "Anonymous" },
  { text: "Small daily improvements are the key to staggering long-term results.", author: "Anonymous" },
  { text: "Discipline is choosing between what you want now and what you want most.", author: "Anonymous" },
  { text: "It never gets easier. You just get stronger.", author: "Anonymous" },
  { text: "Consistency is what transforms average into excellence.", author: "Anonymous" },
  { text: "Show up — especially when you don't feel like it.", author: "Anonymous" },
  { text: "You don't have to be extreme, just consistent.", author: "Anonymous" },
  { text: "The only bad workout is the one that didn't happen.", author: "Anonymous" },
  { text: "Fall seven times, stand up eight.", author: "Japanese Proverb" },
  { text: "A river cuts through rock not by power, but by persistence.", author: "Jim Watkins" },
  { text: "The man who moves a mountain begins by carrying away small stones.", author: "Confucius" },
  { text: "Energy and persistence conquer all things.", author: "Benjamin Franklin" },
  { text: "Do something today that your future self will thank you for.", author: "Anonymous" },
  { text: "Winners are not people who never fail, but people who never quit.", author: "Anonymous" },
  { text: "Strength does not come from winning. Your struggles develop your strength.", author: "Arnold Schwarzenegger" },
  { text: "Nothing will work unless you do.", author: "Maya Angelou" },
  { text: "Well done is better than well said.", author: "Benjamin Franklin" },
  { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
  { text: "Quality is not an act, it is a habit.", author: "Aristotle" },
  { text: "Perseverance is many short races, one after another.", author: "Walter Elliot" },
  { text: "What you do daily matters more than what you do once in a while.", author: "Gretchen Rubin" },
  { text: "Champions keep playing until they get it right.", author: "Billie Jean King" },
  { text: "Finish strong — the last rep is the one that counts.", author: "Anonymous" },
];

export function quoteForDay(dayOfMonth: number): Quote {
  const idx = ((dayOfMonth - 1) % QUOTES.length + QUOTES.length) % QUOTES.length;
  return QUOTES[idx];
}
