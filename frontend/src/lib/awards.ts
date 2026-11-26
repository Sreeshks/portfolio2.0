export interface AwardItem {
  id: string;
  badge: string;
  title: string;
  organization: string;
  location: string;
  description: string;
  imageUrl: string;
}

export const AWARDS: AwardItem[] = [
  {
    id: "eqsoft-performer",
    badge: "Award",
    title: "Best Performer of the Month",
    organization: "EQSOFT Business Solutions Pvt. Ltd.",
    location: "Infopark, Kochi, Kerala",
    description:
      "Honored to receive the Best Performer of the Month award for delivering 10+ production ERP Flutter applications across Google Play Store and Apple App Store.",
    imageUrl: "https://i.ibb.co/nNYcqTXV/eqsoft-performer-of-the-month.jpg",
  },
  {
    id: "techplus-2nd",
    badge: "2nd Prize",
    title: "TechPlus Hackathon – Best Idea Ignitor",
    organization: "UL Cyberpark",
    location: "Kozhikode, Kerala",
    description:
      "Won 2nd Prize ('Best Idea Ignitor') for Movemark, an AI-powered attendance system using GAIT recognition and computer vision.",
    imageUrl: "https://i.ibb.co/sJPxVb32/techplus-idea-ignitor.jpg",
  },
  {
    id: "hackefx-3rd",
    badge: "3rd Prize",
    title: "Hackefx Hackathon – Top Performer",
    organization: "Conducted by Electrifex • FISAT College",
    location: "Angamaly, Ernakulam, Kerala",
    description:
      "Awarded 3rd Prize (Top Performer) for DevExy Developer Ecosystem, a collaborative platform streamlining developer workflows.",
    imageUrl: "https://i.ibb.co/mrr2mH1f/hackefx-fisat-3rd-prize.jpg",
  },
  {
    id: "bnb-global",
    badge: "Global Mention",
    title: "BNB Hackathon – Global Honourable Mention",
    organization: "BNB Chain",
    location: "Fort Kochi, Kerala",
    description:
      "Recognised globally with an Honourable Mention for AI Chronicle (AIC), an autonomous AI news platform with agentic fact-checking and publishing on BNB Chain.",
    imageUrl: "https://i.ibb.co/TM8ZDVrn/bnb-hack-ai-chronicle.jpg",
  },
];

/** Total hackathons participated in (awards above are the ones that placed). */
export const HACKATHONS_PARTICIPATED = 9;
