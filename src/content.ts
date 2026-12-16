export type Sample = { title: string; category: string; src?: string };
export const profile = {
  name: "Faith Okobia",
  fullName: "Okobia Faith Wenearizia",
  role: "Radio presenter & media professional",
  portrait: "/media/faith.webp",
  email: "faithwenearizia@gmail.com",
  cv: "/media/Okobia Faith Wenearizia.pdf",
  phone: "0810000000",
  socials: [
    { label: "Instagram", url: "https://instagram.com" },
    { label: "LinkedIn", url: "https://linkedin.com" },
    { label: "TikTok", url: "https://tiktok.com" },
  ],
  bio: "I present radio programmes at Sleek 101.9 FM, where I write scripts, interview guests and coordinate presenters. On Bad Medicine, I talk with health professionals about questions listeners have about their health.",
};
export const experience = [
  {
    role: "On-Air Personality / Temporary OAP Coordinator",
    place: "Sleek FM",
    date: "June 2025 – Present",
    details: [
      "Present and coordinate radio programmes, plan content, write news and scripts, and interview guests.",
      "Coordinate presenters and schedules, communicate operational needs and maintain programme continuity.",
      "Host Bad Medicine and contribute to public-service announcements and jingles.",
    ],
  },
  {
    role: "Industrial Trainee",
    place: "Sleek FM",
    date: "May – October 2024",
    details: [
      "Completed two university industrial training placements.",
      "Co-hosted entertainment programmes, cast news and supported production.",
    ],
  },
  {
    role: "Media Coordinator, Script Writer, Editor & Host",
    place: "Clifford University",
    date: "Campus media",
    details: [
      "Coordinated media and social media for the Nigeria Association of Adventist Students.",
      "Wrote, edited and hosted Voice of Clifford.",
    ],
  },
];
export const samples: Sample[] = [
  { title: "Bad Medicine", category: "Health programme" },
  { title: "News reading", category: "Broadcast journalism" },
  { title: "Entertainment presentation", category: "On-air presentation" },
  { title: "Public-service announcement", category: "Voice work" },
];
export const programmes = [
  {
    title: "Bad Medicine",
    label: "Health awareness",
    description:
      "Conversations with health professionals, bringing health information to radio audiences.",
  },
  {
    title: "Voice of Clifford",
    label: "Campus media",
    description: "Student-focused content, writing, editing and hosting.",
  },
];
export const skills = [
  "Radio presentation",
  "Programme coordination",
  "News & script writing",
  "Interviewing",
  "Public speaking",
  "Media production",
  "Social media management",
  "Research",
  "Editing & proofreading",
  "Organisation & time management",
];
export const awards = [
  "Best Graduating Student, Faculty of Management Science, Clifford University (2025)",
  "NAAS Award for Media Coordinator, Nigeria Association of Adventist Students (2025)",
];
export const videos: { title: string; youtubeId: string }[] = [];

export const interests = [
  "Health & wellness",
  "Entertainment",
  "Broadcast journalism",
  "Campus media",
];
export const media = [
  "Video presentation",
  "Video editing",
  "Social media content",
  "Scripts & articles",
];
