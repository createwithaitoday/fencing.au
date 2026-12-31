export type YoutubeChannel = {
  name: string;
  handle: string;
  url: string;
  channelId: string;
};

export type VideoTopic = "installation" | "gates" | "extensions" | "projects";

export type YoutubeVideo = {
  id: string;
  title: string;
  channel: YoutubeChannel["name"];
  topic: VideoTopic;
  ageRestricted?: boolean;
};

export const youtubeChannels: YoutubeChannel[] = [
  {
    name: "Colorbond Fence Extensions",
    handle: "@ColorbondFenceExtensions",
    url: "https://www.youtube.com/@ColorbondFenceExtensions",
    channelId: "UCp63pQ158wz4bQZJd68-_Nw",
  },
  {
    name: "Colorbond Fencing",
    handle: "@ColorbondFencePrice",
    url: "https://www.youtube.com/@ColorbondFencePrice",
    channelId: "UCVy38hnsO_r3sP8QWpYCZ4Q",
  },
];

export const youtubeVideos: YoutubeVideo[] = [
  {
    id: "71B0UjGqfto",
    title: "How to Install a Colorbond Fence Extension & What Comes in our DIY Fence Extension Kits?",
    channel: "Colorbond Fence Extensions",
    topic: "extensions",
  },
  {
    id: "qhEptyxrHJ0",
    title: "How to Build a Colorbond Fence Extension?",
    channel: "Colorbond Fence Extensions",
    topic: "extensions",
  },
  {
    id: "rOpQMIoZ3X4",
    title: "How to Install a Colorbond Fence & Gate + with Toppers + What's in the Fence & Gate Kit?",
    channel: "Colorbond Fence Extensions",
    topic: "installation",
  },
  {
    id: "ynscYLezvy4",
    title: "What is required to build a Colorbond Fence",
    channel: "Colorbond Fence Extensions",
    topic: "installation",
  },
  {
    id: "NrTlh-d4C-g",
    title: "Step-by-Step Colorbond Fence Installation + How to Add Fence Toppers | DIY Colorbond Fencing",
    channel: "Colorbond Fencing",
    topic: "installation",
  },
  {
    id: "WIZ0MJ3hIF8",
    title: "How to Install a Colorbond Fence & Gate + with Toppers + What's in our Fence & Gate Kit?",
    channel: "Colorbond Fencing",
    topic: "installation",
  },
  {
    id: "M7kGlusOWws",
    title: "Colorbond Fencing - What is Required to install a Colorbond Fence",
    channel: "Colorbond Fencing",
    topic: "installation",
  },
  {
    id: "Nk8mYopWUSI",
    title: "What is included in a Colorbond Fence Kit + with Colorbond Fence Toppers",
    channel: "Colorbond Fencing",
    topic: "installation",
  },
  {
    id: "J_p3Yku6Nt4",
    title: "What Comes in our DIY Colorbond Fencing & Colorbond Gate Kits | DIY Fencing & Gates Kits",
    channel: "Colorbond Fencing",
    topic: "installation",
  },
  {
    id: "ZytjRcjoq1Y",
    title: "DIY Colorbond Gate | Step-by-Step Colorbond Gate Installation Guide | What Comes in our Gate kits?",
    channel: "Colorbond Fencing",
    topic: "gates",
  },
  {
    id: "64Hu4shCt0Y",
    title: "Step-by-Step Colorbond Gate Installation Guide | DIY Colorbond Gate Kits + Gate Toppers",
    channel: "Colorbond Fencing",
    topic: "gates",
  },
  {
    id: "ClqzHXGCwSg",
    title: "How to Install Colorbond Gate + with Toppers - DIY Colorbond Gate",
    channel: "Colorbond Fencing",
    topic: "gates",
  },
  {
    id: "xRIVCNljdnE",
    title: "How to Install a Colorbond Fence Extension",
    channel: "Colorbond Fencing",
    topic: "extensions",
    ageRestricted: true,
  },
  {
    id: "K_q3cEND-y4",
    title: "How to Install a Louvre, Slat, Lattice or Sheeting Colorbond Fence Extension & Contents of a Diy Kit",
    channel: "Colorbond Fencing",
    topic: "extensions",
    ageRestricted: true,
  },
  {
    id: "mKH_CDGEtiQ",
    title: "Colorbond Fencing with Louvre Inserts",
    channel: "Colorbond Fencing",
    topic: "projects",
  },
  {
    id: "cQlUkN-QYXk",
    title: "Colorbond Fence with a Timber Retaining Wall",
    channel: "Colorbond Fencing",
    topic: "projects",
  },
  {
    id: "QhQYGMTJ5Q4",
    title: "Colorbond Fencing Sydney",
    channel: "Colorbond Fencing",
    topic: "projects",
  },
  {
    id: "SQCCIdaQOBc",
    title: "Sydney Colorbond Fencing | Colorbond Fence Price",
    channel: "Colorbond Fencing",
    topic: "projects",
  },
  {
    id: "h-LFEvRIkGg",
    title: "Colorbond Fencing, Fence Price",
    channel: "Colorbond Fencing",
    topic: "projects",
  },
  {
    id: "0LEoLuT8jEk",
    title: "Colorbond Fencing, Fence Price",
    channel: "Colorbond Fencing",
    topic: "projects",
  },
  {
    id: "eVXiGHfKv0o",
    title: "Colorbond Fencing, Fence Price",
    channel: "Colorbond Fencing",
    topic: "projects",
  },
  {
    id: "LikNpL4VUI8",
    title: "Colorbond Fencing, Fence Price | Fencing.Sydney",
    channel: "Colorbond Fencing",
    topic: "projects",
  },
  {
    id: "LNcG91Ou_B4",
    title: "Colorbond Fencing",
    channel: "Colorbond Fencing",
    topic: "projects",
  },
  {
    id: "KcO0r8LIm90",
    title: "Colorbond Fencing Sydney",
    channel: "Colorbond Fencing",
    topic: "projects",
  },
  {
    id: "q6n8yiIeFkI",
    title: "Colorbond Fencing",
    channel: "Colorbond Fencing",
    topic: "projects",
  },
  {
    id: "eQg4thL-fNk",
    title: "Colorbond Fencing Sydney",
    channel: "Colorbond Fencing",
    topic: "projects",
  },
  {
    id: "wpkzGwtCwF8",
    title: "Colorbond Fencing - Fence Price",
    channel: "Colorbond Fencing",
    topic: "projects",
  },
  {
    id: "EYBSRdks40A",
    title: "Colorbond Fencing - Fence Price",
    channel: "Colorbond Fencing",
    topic: "projects",
  },
  {
    id: "L4nzehiSFsc",
    title: "Colorbond Fencing www.Fencing.Sydney",
    channel: "Colorbond Fencing",
    topic: "projects",
  },
  {
    id: "Yrn0wizS-c0",
    title: "Colorbond Fencing",
    channel: "Colorbond Fencing",
    topic: "projects",
  },
  {
    id: "BgY8nWtAc78",
    title: "Colorbond Fencing Ryde",
    channel: "Colorbond Fencing",
    topic: "projects",
  },
  {
    id: "qrgSeuy0rPM",
    title: "Colorbond Fencing Ryde",
    channel: "Colorbond Fencing",
    topic: "projects",
  },
  {
    id: "rxN20rldIN0",
    title: "Colorbond Fencing",
    channel: "Colorbond Fencing",
    topic: "projects",
  },
  {
    id: "doqOyOtfqTQ",
    title: "Colorbond Fencing",
    channel: "Colorbond Fencing",
    topic: "projects",
  },
  {
    id: "D0NmlbzuQck",
    title: "Colorbond Fencing Sydney",
    channel: "Colorbond Fencing",
    topic: "projects",
  },
  {
    id: "3pwmUeSWqHg",
    title: "Sydney Colorbond Fencing | Fence Price",
    channel: "Colorbond Fencing",
    topic: "projects",
  },
  {
    id: "b3oaw3fxQmM",
    title: "Fence Price - Colorbond Fencing Sydney",
    channel: "Colorbond Fencing",
    topic: "projects",
  },
  {
    id: "ar4WGt05aGA",
    title: "Colorbond Fencing",
    channel: "Colorbond Fencing",
    topic: "projects",
  },
  {
    id: "PQIDULujw7U",
    title: "Fencing Sydney",
    channel: "Colorbond Fencing",
    topic: "projects",
  },
  {
    id: "KqfZzqcMswM",
    title: "Fencing",
    channel: "Colorbond Fencing",
    topic: "projects",
  },
];

export const videoTopicLabels: Record<VideoTopic, string> = {
  installation: "Colorbond fence installation",
  gates: "Colorbond gates",
  extensions: "Colorbond fence extensions",
  projects: "Colorbond fencing projects",
};

export function youtubeWatchUrl(id: string) {
  return `https://www.youtube.com/watch?v=${id}`;
}

export function youtubeEmbedUrl(id: string) {
  return `https://www.youtube-nocookie.com/embed/${id}`;
}

export function youtubeThumbnailUrl(id: string) {
  return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}

export function videosByTopic(topic: VideoTopic) {
  return youtubeVideos.filter((video) => video.topic === topic);
}

export function videosByIds(ids: string[]) {
  return ids
    .map((id) => youtubeVideos.find((video) => video.id === id))
    .filter((video): video is YoutubeVideo => Boolean(video));
}

export const installationPageVideoIds = [
  "rOpQMIoZ3X4",
  "NrTlh-d4C-g",
  "WIZ0MJ3hIF8",
  "ynscYLezvy4",
  "M7kGlusOWws",
  "ZytjRcjoq1Y",
  "64Hu4shCt0Y",
  "ClqzHXGCwSg",
];

export const diyKitPageVideoIds = ["71B0UjGqfto"];
