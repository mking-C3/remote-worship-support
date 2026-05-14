// Foundations Workshop pricing and rules.
// Every dollar figure and the radius below are flagged for Matt to confirm before launch.

export type WorkshopOption = {
  id: "a" | "b";
  name: string;
  shortName: string;
  description: string;
  bullets: string[];
  price: string;
  priceNumeric: number; // CONFIRM WITH MATT BEFORE LAUNCH
};

export const workshopOptions: WorkshopOption[] = [
  {
    id: "a",
    name: "Option A: Your console",
    shortName: "Your console",
    description:
      "Your volunteers learn on the exact mixer they will run Sunday morning. We save a working scene at the end of the day that they can recall the next week.",
    bullets: [
      "Best for churches with a digital console already in place",
      "Hands on the board your team actually uses",
      "End of day scene saved for Sunday",
    ],
    price: "$895", // CONFIRM WITH MATT BEFORE LAUNCH
    priceNumeric: 895,
  },
  {
    id: "b",
    name: "Option B: We bring a console",
    shortName: "We bring a console",
    description:
      "We bring a Behringer X32 rack and a small set of test inputs so people can put hands on a working board. Useful for analog consoles, or when the focus is concepts over your specific room.",
    bullets: [
      "Good for churches running an analog console",
      "Good when the Sunday console is not available for training",
      "Good when you want concept training, not troubleshooting",
    ],
    price: "$1,195", // CONFIRM WITH MATT BEFORE LAUNCH
    priceNumeric: 1195,
  },
];

export const attendeeRules = {
  included: 12,                  // CONFIRM WITH MATT BEFORE LAUNCH
  max: 20,                       // CONFIRM WITH MATT BEFORE LAUNCH
  additionalAttendeePrice: 25,   // CONFIRM WITH MATT BEFORE LAUNCH
  additionalAttendeePriceLabel: "$25 each",
};

export const travel = {
  homeBase: "Topeka, Kansas",
  includedRadiusMiles: 75,       // CONFIRM WITH MATT BEFORE LAUNCH
  perMileRateBeyondRadius: 0.65, // CONFIRM WITH MATT BEFORE LAUNCH
  perMileRateLabel: "$0.65 per mile round trip",
  overnightThresholdMiles: 250,  // CONFIRM WITH MATT BEFORE LAUNCH
  overnightFee: 200,             // CONFIRM WITH MATT BEFORE LAUNCH
  overnightFeeLabel: "$200 for lodging",
};

export const leadTime = {
  weeks: 3,                      // CONFIRM WITH MATT BEFORE LAUNCH
  note: "Three weeks minimum. Most Saturdays book several weeks in advance.",
};

// PENDING: flat $200 vs 10% of first 3 months. Matt undecided.
// Using flat $200 as a working default. See CONTENT.md "Workshop decisions still pending."
export const subscriptionBundle = {
  creditUsd: 200,                // CONFIRM WITH MATT BEFORE LAUNCH
  creditLabel: "$200",
  windowDays: 30,                // CONFIRM WITH MATT BEFORE LAUNCH
  tiers: "Steady, Stable, or Solid",
  note:
    "Churches that sign onto a Track A subscription within 30 days of attending a workshop receive $200 credit toward their first three months.",
};

export const repeatDiscount = {
  percent: 15,                   // CONFIRM WITH MATT BEFORE LAUNCH
  label: "15% discount",
};

export const schedule = [
  { time: "9:00", label: "Doors", body: "Coffee, hellos, get everyone sound checked." },
  { time: "9:30 to 11:30", label: "Morning session", body: "The foundations: gain structure, signal flow, EQ basics, monitor mixes 101." },
  { time: "11:30 to 12:30", label: "Lunch", body: "Catered, on us. The conversation continues." },
  { time: "12:30 to 2:30", label: "Afternoon session", body: "Sunday morning in practice: speech intelligibility, band mix, feedback, scenes, troubleshooting, Q and A." },
];

export const morningTopics = [
  { title: "Gain structure", body: "The thing most volunteers get wrong and never get told about." },
  { title: "Signal flow on a digital console", body: "What the channel strip actually does, in order." },
  { title: "EQ basics, high pass filters", body: "What to cut versus boost. Where the trouble usually hides." },
  { title: "Monitor mixes 101", body: "Wedges and in ear monitors, without the wars." },
];

export const afternoonTopics = [
  { title: "Mixing for speech intelligibility", body: "Sermons sound different than music. Mix them that way." },
  { title: "Building a worship band mix from the ground up", body: "Drums, bass, keys, guitars, vocals, in that order, every time." },
  { title: "Managing feedback before it happens", body: "Hearing it coming. Catching it before the room does." },
  { title: "Scene and snapshot strategy", body: "What to save, what to leave dynamic, what to recall on Sunday." },
  { title: "A troubleshooting checklist", body: "Print it. Tape it to the side of the console. Use it." },
  { title: "Open Q and A and one room specific issue", body: "We tune one real problem in your room before we leave." },
];

export const included = [
  "Four hours of live instruction",
  "Lunch catered for up to twelve attendees",
  "A printed quick reference handout for each person (gain staging chart, EQ cheat sheet, troubleshooting flowchart)",
  "One end of day saved scene on your console (Option A only)",
  "A brief written follow up to the worship pastor or tech director within 48 hours",
];

// Console compatibility for Option A (matches the How It Works page).
export const compatibleConsoles = [
  "Behringer X32 and Midas M32 family",
  "Allen & Heath SQ, Avantis, dLive",
  "Yamaha CL, QL, TF series",
  "PreSonus StudioLive",
  "DiGiCo S and Quantum families",
  "Soundcraft Vi and Si",
];
