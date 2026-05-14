// Pricing as confirmed by Matt. Update here and the pricing page picks it up.

export type SubscriptionTier = {
  id: string;
  name: string;
  cadence: string;
  price: string;
  priceNumeric: number;
  priceCadence: string;
  bestFor: string;
  features: string[];
  emergencySla: string;
  // Combined lease-to-own monthly (subscription + $200 hardware lease for 12 months).
  leaseCombinedPrice: string;
  leaseCombinedPriceNumeric: number;
  highlighted?: boolean;
};

// Track A — Monthly subscription. 12 month minimum.
export const subscriptions: SubscriptionTier[] = [
  {
    id: "steady",
    name: "Steady",
    cadence: "1 rehearsal per month",
    price: "$249",
    priceNumeric: 249,
    priceCadence: "/mo",
    bestFor: "Small church, simple setup, single vocalist or small praise team.",
    features: [
      "1 remote coaching session per month, up to 90 min",
      "Email support during the week",
      "Sunday service window emergency coverage",
      "Real time mix coaching, gain structure, monitor setup",
      "End of session scene save",
    ],
    emergencySla: "30 min during Sunday service window",
    leaseCombinedPrice: "$449",
    leaseCombinedPriceNumeric: 449,
  },
  {
    id: "stable",
    name: "Stable",
    cadence: "2 rehearsals per month",
    price: "$399",
    priceNumeric: 399,
    priceCadence: "/mo",
    bestFor: "Active team with a full band, growing into livestream.",
    features: [
      "2 remote coaching sessions per month, up to 2 hours each",
      "Everything in Steady",
      "Phone support during the week",
      "Sunday and Wednesday service windows",
      "IEM and monitor mix support",
      "Monthly written recap with improvement notes",
    ],
    emergencySla: "15 min during Sunday and Wednesday service windows",
    leaseCombinedPrice: "$599",
    leaseCombinedPriceNumeric: 599,
    highlighted: true,
  },
  {
    id: "solid",
    name: "Solid",
    cadence: "4 rehearsals per month",
    price: "$599",
    priceNumeric: 599,
    priceCadence: "/mo",
    bestFor:
      "Weekly rehearsals, complex setups, active livestream, or acoustically challenging rooms.",
    features: [
      "4 remote coaching sessions per month, up to 2.5 hours each",
      "Everything in Stable",
      "Dedicated engineer assigned to your church",
      "All declared service windows covered",
      "System tuning support",
      "Dante and AoIP workflow help",
      "Priority scheduling",
      "Quarterly volunteer progress review",
    ],
    emergencySla: "5 min during any declared service window",
    leaseCombinedPrice: "$799",
    leaseCombinedPriceNumeric: 799,
  },
];

export const subscriptionTermNote =
  "12 month minimum term. Hardware required (purchase or lease, see below). First month of any subscription is included with a hardware purchase.";

// Track B — Pay as you go.
export type PaygService = {
  id: string;
  name: string;
  price: string;
};

export const paygServices: PaygService[] = [
  {
    id: "rehearsal",
    name: "Rehearsal session, 60 to 90 minutes, scheduled 72 hours out",
    price: "$175",
  },
  {
    id: "emergency",
    name: "Emergency call, best effort, no SLA",
    price: "$150",
  },
  {
    id: "retune",
    name: "System re-tune session",
    price: "$150",
  },
  // Note: Remote full service coverage lives in the Add ons section
  // ($350 subscriber / $425 PAYG). Don't list it here too — it's the same offering.
];

export type CreditBlock = {
  id: string;
  name: string;
  price: string;
  note: string;
};

export const creditBlocks: CreditBlock[] = [
  {
    id: "starter",
    name: "Starter credit block",
    price: "$400",
    note: "Apply against any pay as you go service. Credits never expire.",
  },
  {
    id: "value",
    name: "Value credit block",
    price: "$700",
    note: "10 percent bonus. $770 of credit value. Credits never expire.",
  },
];

export const paygTermNote =
  "No commitment. Best effort response, no guaranteed SLA. Ideal for seasonal churches or experienced volunteers who need occasional backup.";

// Track C — Roam and Roam+. 12 month minimum, subscription only.
export type RoamTier = {
  id: string;
  name: string;
  scope: string;
  price: string;
  priceNumeric: number;
  priceCadence: string;
  features: string[];
};

export const roam: RoamTier[] = [
  {
    id: "roam",
    name: "Roam",
    scope: "1 location",
    price: "$449",
    priceNumeric: 449,
    priceCadence: "/mo",
    features: [
      "Single mobile location",
      "Managed cellular router and SIM",
      "Live operator coverage for up to 2 services per month",
      "5 min emergency SLA",
    ],
  },
  {
    id: "roam-plus",
    name: "Roam+",
    scope: "2 locations",
    price: "$649",
    priceNumeric: 649,
    priceCadence: "/mo",
    features: [
      "Two mobile locations",
      "Managed cellular router and SIM at each location",
      "Both sites covered, 2 services per month total",
      "5 min emergency SLA",
    ],
  },
];

export type RoamExtra = {
  id: string;
  name: string;
  price: string;
};

export const roamExtras: RoamExtra[] = [
  { id: "extra-single", name: "Extra service, single location", price: "$175" },
  { id: "extra-both", name: "Extra service, both locations same day", price: "$299" },
];

export const roamTermNote =
  "12 month minimum. Subscription only. Cellular router is managed and owned by us. You never deal with a carrier. When your church moves into a permanent facility, transition to a Track A subscription seamlessly.";

// Hardware. Purchase outright, or lease-to-own across 12 months bundled with a Track A subscription.
export const hardware = {
  name: "Remote node kit",
  purchasePrice: "$1,299",
  purchasePriceNumeric: 1299,
  leasePrice: "$200",
  leasePriceCadence: "/mo for 12 months",
  leasePriceNumeric: 200,
  description:
    "The kit that makes everything else possible. Includes remote installation, system tuning, mix templates, and virtual soundcheck setup.",
  items: [
    "Remote support node",
    "Small audio interface",
    "Measurement microphone",
    "Small USB PTZ camera",
    "Camera stand clamp",
    "Cables and accessories",
  ],
  notes: [
    "Purchase: $1,299 one time. You own the gear. First month of any plan included.",
    "Lease to own: $200 per month for 12 months, bundled with a Track A subscription. You own the gear after 12 payments.",
  ],
};

// Add ons. Subscribers get 10% off the listed price.
// Remote full service coverage has explicit two-tier pricing (sub / PAYG) because it falls outside the flat 10% rule.
export type AddOn = {
  name: string;
  price: string;
  priceSubscriber?: string;
  pricePayg?: string;
  note?: string;
};

export const addOns: AddOn[] = [
  {
    name: "Remote full service coverage",
    price: "$350 / $425",
    priceSubscriber: "$350",
    pricePayg: "$425",
    note: "Subscriber / pay as you go",
  },
  { name: "Extra rehearsal session", price: "$150" },
  { name: "Holiday or special service support", price: "$375" },
  { name: "New musician onboarding", price: "$225" },
  { name: "Full acoustic analysis", price: "$599" },
  { name: "Wireless system setup", price: "$225" },
  { name: "IEM or monitor mix build", price: "$225" },
];

export const addOnNote =
  "Subscription customers receive 10 percent off these prices, except for Remote full service coverage which has explicit subscription pricing as shown.";

// "Included on every plan." Surface on Pricing and Home.
export const includedOnEveryPlan: string[] = [
  "Initial system tune, gain structure setup, and EQ optimization",
  "Custom mix templates built for your room, band, and console",
  "Written runbook so any volunteer can run a consistent service",
  "Emergency line for feedback, no audio, and console issues during services",
  "Ongoing remote software maintenance and system monitoring",
];

// Comparison matrix for the pricing comparison table.
export const comparison = [
  {
    label: "Rehearsal coaching per month",
    steady: "1 (up to 90 min)",
    stable: "2 (up to 2 hr each)",
    solid: "4 (up to 2.5 hr each)",
    roam: "Up to 2 services",
    roamPlus: "Up to 2 services across 2 locations",
  },
  {
    label: "Service windows covered",
    steady: "Sunday only",
    stable: "Sunday and Wednesday",
    solid: "All declared windows",
    roam: "Per service booking",
    roamPlus: "Per service booking",
  },
  {
    label: "Weekday support channel",
    steady: "Email",
    stable: "Phone",
    solid: "Phone, dedicated engineer",
    roam: "Phone",
    roamPlus: "Phone",
  },
  {
    label: "Emergency SLA",
    steady: "30 min",
    stable: "15 min",
    solid: "5 min",
    roam: "5 min",
    roamPlus: "5 min",
  },
  {
    label: "Live remote console control",
    steady: true,
    stable: true,
    solid: true,
    roam: true,
    roamPlus: true,
  },
  {
    label: "Monitor and IEM coaching",
    steady: false,
    stable: true,
    solid: true,
    roam: true,
    roamPlus: true,
  },
  {
    label: "System tuning support",
    steady: false,
    stable: false,
    solid: true,
    roam: false,
    roamPlus: false,
  },
  {
    label: "Monthly written recap",
    steady: false,
    stable: true,
    solid: true,
    roam: false,
    roamPlus: false,
  },
  {
    label: "Managed cellular router",
    steady: false,
    stable: false,
    solid: false,
    roam: true,
    roamPlus: true,
  },
  {
    label: "Multi site coverage",
    steady: false,
    stable: false,
    solid: false,
    roam: false,
    roamPlus: true,
  },
  {
    label: "Lease to own available",
    steady: true,
    stable: true,
    solid: true,
    roam: false,
    roamPlus: false,
  },
  {
    label: "Minimum term",
    steady: "12 months",
    stable: "12 months",
    solid: "12 months",
    roam: "12 months",
    roamPlus: "12 months",
  },
] as const;
