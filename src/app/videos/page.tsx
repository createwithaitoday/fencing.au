import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { VideoGrid } from "@/components/YoutubeEmbed";
import {
  videoTopicLabels,
  videosByTopic,
  youtubeChannels,
  youtubeVideos,
  type VideoTopic,
} from "@/data/videos";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Colorbond Fencing Videos",
  description:
    "Watch Colorbond fencing, gate and fence extension videos from the Colorbond Fence Extensions and Colorbond Fencing YouTube channels.",
  path: "/videos/",
  image: "/images/fence-03.webp",
});

const topicOrder: VideoTopic[] = ["installation", "gates", "extensions", "projects"];

export default function Page() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Videos", path: "/videos/" }]} />
      <section className="wrap page-section">
        <p className="kicker">Videos</p>
        <h1 className="mt-3 max-w-3xl text-5xl">Colorbond fencing, gate and extension videos</h1>
        <p className="mt-4 max-w-2xl text-lg text-[var(--ink-soft)]">
          These public videos come from the Colorbond Fence Extensions and Colorbond Fencing YouTube channels.
          They show Colorbond fence installation, matching gates and fence height extensions. Most videos play
          here through privacy-conscious YouTube embeds. Age-restricted videos open on YouTube.
        </p>
        <p className="mt-4 max-w-2xl text-[var(--ink-soft)]">
          Channels:{" "}
          {youtubeChannels.map((channel, index) => (
            <span key={channel.channelId}>
              {index > 0 ? " and " : ""}
              <a href={channel.url} target="_blank" rel="noreferrer">
                {channel.name}
              </a>
            </span>
          ))}
          . {youtubeVideos.length} Colorbond fencing, gate and extension videos are listed below.
        </p>
        {topicOrder.map((topic) => {
          const videos = videosByTopic(topic);
          if (!videos.length) return null;
          return (
            <section key={topic} className="video-topic">
              <h2 className="text-3xl">{videoTopicLabels[topic]}</h2>
              <VideoGrid videos={videos} />
            </section>
          );
        })}
        <p className="mt-10">
          <Link href="/colorbond-fence-installation/">Colorbond fence installation</Link>
          {" · "}
          <Link href="/colorbond-fence-extensions/diy-kits/">DIY extension kits</Link>
          {" · "}
          <Link href="/gallery/">Gallery</Link>
        </p>
      </section>
      <CtaBand />
    </>
  );
}
