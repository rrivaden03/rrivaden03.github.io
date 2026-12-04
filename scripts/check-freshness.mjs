/**
 * Checks the hand-updated numbers in src/data/now.ts.
 * Run weekly by .github/workflows/weekly-rebuild.yml; you can also run it locally:
 *   node scripts/check-freshness.mjs
 *
 * If anything is stale it prints a Markdown checklist (used as the GitHub issue body)
 * and writes it to the file named by $FRESHNESS_REPORT, when that variable is set.
 * Prints "All fresh." otherwise. Always exits 0 unless now.ts itself can't be read.
 */
import { writeFileSync } from 'node:fs';
import { now } from '../src/data/now.ts';

const MAX_AGE_DAYS = 45;
const today = new Date();
const thisYear = today.getUTCFullYear();

const cards = [
  { name: 'Tennis', updated: now.tennis.updated, what: 'wins, losses, status and season highlights' },
  { name: 'Reading', updated: now.reading.updated, what: 'books read, goal and current book' },
];

const problems = [];
for (const card of cards) {
  const date = new Date(`${card.updated}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) {
    problems.push(`- [ ] **${card.name}**: \`updated: '${card.updated}'\` isn't a valid date (use 'YYYY-MM-DD').`);
    continue;
  }
  const age = Math.floor((today - date) / 86_400_000);
  if (date.getUTCFullYear() < thisYear) {
    problems.push(`- [ ] **${card.name}**: still showing ${date.getUTCFullYear()} numbers. New year: reset the ${card.what} and set \`updated\` to today.`);
  } else if (age > MAX_AGE_DAYS) {
    problems.push(`- [ ] **${card.name}**: last updated ${card.updated} (${age} days ago). Refresh the ${card.what}.`);
  }
}

if (problems.length === 0) {
  console.log('All fresh.');
} else {
  const report = [
    'Some numbers on the site are getting old:',
    '',
    ...problems,
    '',
    'Edit [`src/data/now.ts`](../blob/master/src/data/now.ts), change the numbers and the `updated` date, then commit.',
    'This issue closes itself on the next weekly check once everything is fresh, or you can close it now.',
  ].join('\n');
  console.log(report);
  if (process.env.FRESHNESS_REPORT) writeFileSync(process.env.FRESHNESS_REPORT, report);
}
