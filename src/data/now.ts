/**
 * The numbers that change: tennis, reading, and the backup film.
 * Everything else lives in content.ts and rarely needs touching.
 *
 * Updating (works from the GitHub app on your phone too):
 *   1. Change the numbers or the book.
 *   2. Set `updated` to today's date, as 'YYYY-MM-DD'.
 *   3. Commit. Vercel redeploys in about a minute.
 *
 * The card's year comes from `updated`, so in January the 2026 numbers keep
 * saying "2026" until you start the new year: reset the numbers and the date.
 * A weekly check opens a GitHub issue (which emails you) once a date is over
 * 45 days old or from last year. Closing the issue after updating is enough.
 */
export const now = {
  tennis: {
    club: 'Dundalk LTC',
    wins: 30,
    losses: 16,
    status: 'Training block · no tournaments right now',
    achievements: [
      'Leinster Spring League Doubles Champions · May 2026',
      "Newry Open 2026 Women's Doubles Cup Winner",
    ],
    updated: '2026-12-04',
  },

  reading: {
    booksRead: 35,
    goal: 40,
    // `take` is optional: leave it empty ('') and the line is hidden.
    current: { title: 'Sometimes I Scare Myself', author: 'Jeneva Rose', genre: 'Horror', take: '' },
    updated: '2026-12-04',
  },

  // Shown only if Letterboxd can't be reached at build time; normally the
  // card shows your latest Letterboxd film. The `take` appears only while
  // this title is also the latest film there.
  watchingFallback: { title: 'You Can See Everything', year: '2026', take: '' },
};
