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
  bio: "I’m a radio presenter and Mass Communication graduate. At Sleek FM, I plan programmes, write scripts and interview guests.",
};
export const experience = [
  {
    role: "Temporary OAP Coordinator",
    place: "Sleek FM",
    details: [
      "Coordinate presenters and schedules",
      "Plan live shows and interview guests",
      "Write news and scripts for broadcast",
    ],
  },
  {
    role: "Media Coordinator",
    place: "Clifford University",
    details: [
      "Managed social media for NAAS",
      "Wrote and hosted Voice of Clifford",
    ],
  },
  {
    role: "Industrial Trainee",
    place: "Sleek FM",
    details: ["Co-hosted entertainment shows and read the news"],
  },
];
export const samples: Sample[] = [
  {
    src: "/audio/demo-1.wav",
    title: "Programme Intro · Bad Medicine",
    category: "Radio",
  },
  {
    src: "/audio/demo-2.wav",
    title: "Entertainment · Co-hosting",
    category: "Radio",
  },
  {
    src: "/audio/demo-3.wav",
    title: "Health Discussion · Guest Interview",
    category: "Interview",
  },
  {
    src: "/audio/demo-4.wav",
    title: "Public Service Announcement",
    category: "Voice work",
  },
  { src: "/audio/demo-5.wav", title: "News Reading", category: "Broadcast" },
];
export const programmes = [
  {
    title: "Bad Medicine",
    description:
      "I interview health professionals about everyday concerns on Sleek FM.",
  },
  {
    title: "Voice of Clifford",
    description:
      "I wrote, edited and hosted stories for the university community.",
  },
  {
    title: "Entertainment Shows",
    description:
      "I co-hosted entertainment programmes during my placements at Sleek FM.",
  },
  {
    title: "Sleek FM News",
    description: "I’ve read news bulletins and written scripts for broadcast.",
  },
];
export const skills = [
  "Radio presentation & broadcasting",
  "Scriptwriting & research",
  "Interviews & public speaking",
  "Editing & proofreading",
  "Media production & social media",
  "Programme coordination & teamwork",
];
export const awards = [
  "Best Graduating Student, Faculty of Management Science",
  "NAAS Award for Media Coordinator",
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
