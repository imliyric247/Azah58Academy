export type ProgramId = "foundations" | "field-games" | "tva";

export type Program = {
  id: ProgramId;
  index: string;
  name: string;
  kicker: string;
  summary: string;
  forWhom: string;
  length: string;
  tools: string;
  modules: { title: string; body: string }[];
};

export type LineDef = {
  id: string;
  programId: ProgramId;
  name: string;
  cadence: "once" | "month" | "year";
  listCents: number;
  blurb: string;
};

export const PROGRAMS: Program[] = [
  {
    id: "foundations",
    index: "01",
    name: "Foundations",
    kicker: "Zero to a working wallet",
    summary:
      "For total beginners. Open the wallets people actually use, learn what the keys are, and leave able to explain your own backup.",
    forWhom: "Adults 21 to 70+ who do not have a wallet yet.",
    length: "Six weeks",
    tools: "Coinbase and Xaman",
    modules: [
      {
        title: "A wallet is keys, not an account",
        body: "The difference between a login someone can reset and a secret only you hold. No product pitch — just the object you are about to create.",
      },
      {
        title: "Coinbase, without confusing it for custody",
        body: "Practice the custodial on-ramp: identity, a balance, a send. You learn what the company holds for you, and what it does not.",
      },
      {
        title: "Xaman, and a backup you say to no one",
        body: "Open the self-custodial wallet. Write the recovery in the way you will still understand next year. The academy never asks to see it.",
      },
      {
        title: "A small send, read like a receipt",
        body: "Move a tiny amount. Read the destination, the fee, and the status until those words are boring. Boring is the goal.",
      },
      {
        title: "Anyone who asks for the phrase is not us",
        body: "Support staff, strangers, and cloned sites will ask. The rule is short enough to repeat to a parent: the phrase stays in the house.",
      },
    ],
  },
  {
    id: "field-games",
    index: "02",
    name: "Field Games",
    kicker: "Traps, before they are real",
    summary:
      "Games around seed phrases, scams, and wallet drainers. You meet the trick on a practice field, with nothing of yours at stake.",
    forWhom: "Learners who already have a wallet and want the reflexes.",
    length: "Four weeks of drills",
    tools: "Practice screens, not your real phrase",
    modules: [
      {
        title: "Seed-phrase theater",
        body: "Fake forms that look official. The win condition is refusing. Nothing you type in a drill is a real backup.",
      },
      {
        title: "The drainer button",
        body: "What a malicious connect is asking for, in plain language. You learn to stop before approval — not how to build one.",
      },
      {
        title: "Support that is not support",
        body: "DMs, tickets, and the urgent voice. The drill is recognition and a hang-up, then a check on the official app you opened yourself.",
      },
      {
        title: "The address that moved",
        body: "Clipboard swaps and lookalike characters. You compare, you do not trust the last thing that was pasted.",
      },
      {
        title: "A debrief you can teach",
        body: "Leave with a short script you could say to a client or a relative. If you cannot explain the trap, the drill is not finished.",
      },
    ],
  },
  {
    id: "tva",
    index: "03",
    name: "TVA",
    kicker: "The watch under the school",
    summary:
      "Daily scouts for attack methods — past, current, and still forming. Written so it cannot be turned back into a how-to.",
    forWhom: "Institutions placing people into the tracks, and the desk that guards them.",
    length: "A year on a slot",
    tools: "Scout notes, not exploit steps",
    modules: [
      {
        title: "What the scouts actually watch",
        body: "Old kits that still work, kits in the wild this week, and patterns that are only starting to rhyme. Names and tells, not build instructions.",
      },
      {
        title: "Built against being copied",
        body: "TVA is written so a reversed copy is a bad attack guide. The point of the layer is defense that does not leak a playbook.",
      },
      {
        title: "Reading a new method",
        body: "How a slot holder briefs a team: what changed, who it targets, what the learner should refuse. The room does not practice the attack.",
      },
      {
        title: "One hundred slots",
        body: "One hundred institutional seats. Ten of them are priced at seventy-five percent off, and that price stays locked for life.",
      },
      {
        title: "The daily note",
        body: "A short scout, on a cadence, tied to the slot. It sits under Foundations and Field Games — it does not replace them.",
      },
    ],
  },
];

export const LINES: LineDef[] = [
  {
    id: "foundations-cohort",
    programId: "foundations",
    name: "Cohort seat",
    cadence: "once",
    listCents: 24000,
    blurb: "Illustrative $240 recognized when a learner starts the six weeks.",
  },
  {
    id: "foundations-bench",
    programId: "foundations",
    name: "Bench membership",
    cadence: "month",
    listCents: 2900,
    blurb: "Illustrative $29 a month, accrued daily, for people who stay after the cohort.",
  },
  {
    id: "games-lab",
    programId: "field-games",
    name: "Lab pass",
    cadence: "once",
    listCents: 18000,
    blurb: "Illustrative $180 for the four-week drill lab.",
  },
  {
    id: "games-drill",
    programId: "field-games",
    name: "Drill club",
    cadence: "month",
    listCents: 1900,
    blurb: "Illustrative $19 a month to keep running the games after the lab.",
  },
  {
    id: "tva-year",
    programId: "tva",
    name: "Institutional year",
    cadence: "year",
    listCents: 480000,
    blurb: "Illustrative $4,800 year. Cash hits when a slot opens or renews.",
  },
  {
    id: "tva-lock",
    programId: "tva",
    name: "Lifetime lock",
    cadence: "once",
    listCents: 120000,
    blurb: "Ten seats. Illustrative $1,200 — 75% off the year — locked for life. No churn.",
  },
  {
    id: "tva-scout",
    programId: "tva",
    name: "Scout desk",
    cadence: "month",
    listCents: 60000,
    blurb: "Illustrative $600 a month add-on for a desk that wants the daily note.",
  },
];

export function getProgram(id: string): Program | undefined {
  return PROGRAMS.find((program) => program.id === id);
}

export function programName(id: ProgramId): string {
  return getProgram(id)?.name ?? id;
}

export function linesFor(id: ProgramId): LineDef[] {
  return LINES.filter((line) => line.programId === id);
}

export function priceLabel(line: LineDef): string {
  const dollars = Math.round(line.listCents / 100).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  if (line.cadence === "month") return `$${dollars} / month`;
  if (line.cadence === "year") return `$${dollars} / year`;
  return `$${dollars} once`;
}
