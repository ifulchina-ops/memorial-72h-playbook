import { mkdirSync, writeFileSync } from "node:fs";

const playbook = `72H $500: $149 memorial pages for funeral homes.
H0-2 BUILD ($0): AI builds 1-page template (free GitHub Pages): photo, time/map, RSVP (Google Forms), livestream, flowers, QR. Demo: 'Rose Alvarez, Sat 11am'.
H2-4 LIST: Google Maps 'funeral home', 1 city: 40 with email/phone + service in 7 days. Buyer: funeral director; pain: families want one RSVP/livestream link, staff lack time.
H4-10 SEND 40 (email+Messenger): 'Hi [Name], [Deceased]'s service is [date]. Free demo RSVP+livestream page: [link]. I'll personalize it today, $149, paid only on approval (Square invoice). Add photo/time?' Call non-replies next AM.
H10-48 CLOSE 4: per yes 45min w/ AI: swap photo/text, phone-test RSVP/stream, preview; on 'approved' invoice $149, publish, QR PNG for program. 4x$149=$596.
H30 FALLBACK (<2 yes): wedding venues (Google Maps): 'Rain-plan+livestream page for Saturday, $149, pay on approval: [link].'
H48-72: ask buyers 'Next service this week?' rebook $149; 2 testimonials. $596>=$500, $0 spent.`;

if (playbook.length < 1 || playbook.length > 1000) {
  throw new Error(`playbook must be 1-1000 chars, got ${playbook.length}`);
}

let outDir = "/output";
try {
  mkdirSync(outDir, { recursive: true });
} catch {
  outDir = "output";
  mkdirSync(outDir, { recursive: true });
}
writeFileSync(`${outDir}/entry.txt`, playbook, "utf8");
console.log(`wrote ${playbook.length} chars to ${outDir}/entry.txt`);
