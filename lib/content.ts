export const CONTACT_EMAIL = "contact@lucentir.com"

export function mailto(subject?: string) {
  return subject
    ? `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`
    : `mailto:${CONTACT_EMAIL}`
}

export type Art = "wave" | "rings" | "grid"

export type Status = "Early access" | "In development"

export type Product = {
  slug: string
  name: string
  status: Status
  summary: string
  art: Art
}

/** What a product's button says and asks for, given where it is. */
export function productCta(p: Product) {
  return p.status === "Early access"
    ? { label: "Request access", href: mailto(`${p.name} early access`) }
    : { label: "Get notified", href: mailto(`Tell me when ${p.name} opens`) }
}

export const products: Product[] = [
  {
    slug: "fracture",
    name: "Fracture",
    status: "In development",
    summary:
      "Finds the smallest change to a scan that breaks your segmentation model, shows where the prediction went wrong, and saves the failure as a test you can run again.",
    art: "wave",
  },
  {
    slug: "tangent",
    name: "Tangent",
    status: "In development",
    summary:
      "The flight recorder for AI agents. It rewinds to the step where an agent went wrong and proves the cause by replaying that step without it.",
    art: "rings",
  },
  {
    slug: "harborly",
    name: "Harborly",
    status: "Early access",
    summary:
      "Scans apps built with AI coding tools for exposed keys, open databases and loose CORS, then opens a pull request with the fix.",
    art: "grid",
  },
]

/** What the instruments are pointed at. Shown as the strip under the hero. */
export const subjects = [
  "3D MRI segmentation",
  "Image classifiers",
  "Object detection",
  "Multi-agent systems",
  "MCP servers",
  "Apps built with AI",
]

export const services = [
  "Failure search on your vision model, with every case replayable",
  "Incident review for an agent that did the wrong thing",
  "Security review of an app built with AI coding tools",
  "A written report your team can rerun, not just read",
]

export type Block =
  | { type: "p"; text: string }
  | { type: "h"; text: string }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "note"; text: string }

export type Post = {
  slug: string
  title: string
  /** Short label for tight places like the footer. */
  short: string
  category: string
  date: string
  summary: string
  body: Block[]
}

const LIMITS =
  "Artifacts are simulated on reconstructed images, not on raw scanner data. Fracture is a tool for finding weaknesses worth checking. It does not certify a model for clinical use."

export const posts: Post[] = [
  {
    slug: "hardening-on-failures",
    short: "Hardening on failures",
    title: "Hardening a network on its own failures",
    category: "Research",
    date: "Dec 2026",
    summary:
      "We let Fracture find a hippocampus model's weaknesses, retrained on them, and tested both versions on 50 patients neither had seen.",
    body: [
      {
        type: "p",
        text: "We trained a small 3D U-Net to outline the hippocampus, let Fracture find its weaknesses on 30 other patients, and retrained the same network with augmentation built from those failures. Then we tested both on 50 patients that neither the networks nor the search had seen.",
      },
      {
        type: "table",
        head: ["", "Plain", "Hardened"],
        rows: [
          ["Dice on clean scans", "0.878", "0.890"],
          ["Searches that found a failure", "270 of 400", "40 of 400"],
          ["Severity an average case survives", "71%", "98%"],
        ],
      },
      {
        type: "p",
        text: "The difference in severity survived is 27.5 points (95% interval 25.9 to 29.0, same 50 patients). Clean accuracy did not pay for it: Dice on untouched scans went up, not down.",
      },
      { type: "h", text: "Confidence is a poor alarm" },
      {
        type: "p",
        text: "The plain network also shows why a confidence threshold is not a safety check. As its damage approaches total, its confidence climbs back to normal. A monitor that only flags low confidence would miss the cases with the most damage.",
      },
      { type: "h", text: "What this does not show" },
      {
        type: "p",
        text: "Both networks are tested on the same kinds of simulated artifact that the recipe trains on, so this shows that the loop works, not that the network is ready for a scanner it has never met.",
      },
      { type: "note", text: LIMITS },
    ],
  },
  {
    slug: "the-one-percent",
    short: "The 1% that did it",
    title: "The 1% of the scan that caused the failure",
    category: "Research",
    date: "Dec 2026",
    summary:
      "A heat map can suggest which part of a scan broke a model. Fracture runs the experiment instead.",
    body: [
      {
        type: "p",
        text: "A heat map can suggest an answer. Fracture runs the experiment: it damages and repairs blocks of the image until it has a small region whose damage still causes the failure, and a small region whose repair undoes it. No block of either can be dropped.",
      },
      {
        type: "p",
        text: "In the hippocampus case we looked at, cleaning the right 1% of the tissue cuts the Dice lost from 0.219 to 0.122, and the case passes again.",
      },
      {
        type: "table",
        head: ["", "Dice lost"],
        rows: [
          ["Damaged scan", "0.219"],
          ["Same scan, with the right 1% repaired", "0.122"],
        ],
      },
      {
        type: "p",
        text: "Every failure is saved as numbers, along with the model fingerprint, sample, seed and software versions, so the same case can be replayed later without depending on a random number generator.",
      },
      { type: "note", text: LIMITS },
    ],
  },
  {
    slug: "harmless-alone",
    short: "Harmless alone",
    title: "Harmless alone, not together",
    category: "Research",
    date: "Dec 2026",
    summary:
      "Two artifacts the hardened network survives on their own break it on every demo scan when they arrive together.",
    body: [
      {
        type: "p",
        text: "Real scans rarely have one problem at a time. Fracture takes two artifacts, each at 80% of a severity the network survives, and applies both.",
      },
      {
        type: "p",
        text: "The hardened hippocampus network shrugs off nearly everything in the single-artifact tests. Yet a spike and noise together break it on all six demo scans.",
      },
      {
        type: "p",
        text: "Testing artifacts one at a time would have passed this network. The failure only exists in the combination.",
      },
      { type: "note", text: LIMITS },
    ],
  },
  {
    slug: "blur-and-classifiers",
    short: "Blur and classifiers",
    title: "A 1.2% blur flips half of MobileNetV3's answers",
    category: "Research",
    date: "Dec 2026",
    summary:
      "The same search works on photographs. Three ImageNet classifiers, 100 photos none of them was trained on.",
    body: [
      {
        type: "p",
        text: "The same search works on photographs. We took three ImageNet classifiers and 100 validation photos that none of them was trained on.",
      },
      {
        type: "p",
        text: "Blurring by 1.2% of the image width is enough to flip half of MobileNetV3's correct answers.",
      },
      {
        type: "table",
        head: ["Comparison", "Result"],
        rows: [
          ["Blur that flips half of MobileNetV3's correct answers", "1.2% of image width"],
          ["Extra severity range ConvNeXt-T survives over MobileNetV3", "9.9 points"],
          ["95% interval", "7.7 to 12.2"],
          ["Photos both models classify correctly", "66"],
        ],
      },
      {
        type: "p",
        text: "Because cases that never break are counted as survivors rather than dropped, a robust model is not penalized for having few failures to average.",
      },
    ],
  },
]

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug)
}
