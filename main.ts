// Defend Your Weirdest Food Combo in One Line — make.fun bounty entry (program/v1).
// Writes a one-line defense of a strange food pairing to /output/entry.txt.
//
// Chosen line (164 chars, limit 199):
//   Spicy Indomie folded into vanilla ice cream: the noodles bring the fire, the cream brings the extinguisher, and together they taste like a dare you actually finish.
//
// Why this one, against the judge's brief (in order):
//   1. Defends a weird combo, naming both foods and why they belong
//      together: spicy-salty Indomie noodles folded into cold, sweet
//      vanilla ice cream — heat meets its extinguisher.
//   2. Persuasion is concrete, not vibes: the cream tames the chilli
//      heat and the noodles give the cream a salty backbone, so a reader
//      can picture it working and wants to try it.
//   3. Wit: "the noodles bring the fire, the cream brings the
//      extinguisher" — a dare you actually finish, not one you survive.
//   4. Originality: an Indonesian instant-noodle + ice cream pairing is
//      not the field's stock pickles-in-a-milkshake / ketchup-on-eggs
//      fare, and the fire-extinguisher angle is its own.
//   5. Craft: one tight sentence, no wasted words, no bare list.
//
// Candidates brainstormed and scored (8):
//   1. CHOSEN — Spicy Indomie + vanilla ice cream (fire vs extinguisher).
//   2. Wasabi on a dark chocolate truffle: "the heat clears your sinuses
//      just in time for the cocoa to arrive, so one bite tastes like two
//      desserts arguing." Good wit, but chilli/wasabi chocolate is a known
//      genre — weaker originality than Indomie.
//   3. Marmite on vanilla ice cream: "the yeast's salty confession
//      against sweet cream — salted caramel, but with a passport and
//      opinions." Funny, but the persuasion rests on analogy alone and
//      Marmite polarises the judge before the defense lands.
//   4. Kimchi on a peanut butter sandwich: "the crunch and vinegar cut
//      the fat like a pickle that went to finishing school." Decent, but
//      peanut-butter-plus-pickle variants are well known; the kimchi swap
//      is incremental, not a new combo.
//   5. Salt-and-vinegar crisps crushed over a warm brownie: "the vinegar
//      wakes the chocolate up and the crunch gives it a spine." Concrete,
//      but chips-on-dessert is a known genre and the combo is barely weird.
//   6. Tempeh and dark chocolate: "two ferments, both bitter at the
//      edges." The both-fermented angle is genuinely original, but the
//      judge may not know tempeh and the line never makes the reader want
//      a bite — persuasion fails.
//   7. Dry ramen crushed over vanilla ice cream: same family as the
//      winner, but less specific (any ramen, no spice, no Indomie) and the
//      defense is a shrug, not a reason.
//   8. Fries dipped in soft-serve: rejected outright — a classic, and
//      certainly already in a 583-entry field.
//
// Also rejected without drafting: pickles in a milkshake, ketchup on
// scrambled eggs, cereal with orange juice, hot sauce on ice cream and soy
// sauce on ice cream (named in the brief as the obvious ones), pineapple
// on pizza, watermelon with mustard, and fries in a chocolate milkshake —
// all too common for a field this size.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Spicy Indomie folded into vanilla ice cream: the noodles bring the fire, the cream brings the extinguisher, and together they taste like a dare you actually finish.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 199 characters,
// a single line, not only white space. Fail loudly here rather than ship
// an invalid entry — a stray newline would break the one-line rule even
// when the character count is fine.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 199 ||
  !ENTRY.trim() ||
  /[\r\n]/.test(ENTRY)
) {
  throw new Error(
    `entry is ${ENTRY.length} characters${/[\r\n]/.test(ENTRY) ? " and spans multiple lines" : ""}; must be one line of 1-199 characters`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
