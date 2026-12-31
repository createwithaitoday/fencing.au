import {
  youtubeEmbedUrl,
  youtubeThumbnailUrl,
  youtubeWatchUrl,
  type YoutubeVideo,
} from "@/data/videos";

export function YoutubeEmbed({ video }: { video: YoutubeVideo }) {
  if (video.ageRestricted) {
    return (
      <figure className="video-card">
        <a className="video-thumb" href={youtubeWatchUrl(video.id)} target="_blank" rel="noreferrer">
          {/* YouTube thumbnail only; the video file is not stored in this repo. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={youtubeThumbnailUrl(video.id)} alt="" width={480} height={360} />
          <span>Watch on YouTube</span>
        </a>
        <figcaption>
          <h3>{video.title}</h3>
          <p>
            {video.channel}. This video is age-restricted on YouTube, so it opens on YouTube rather than playing here.
          </p>
        </figcaption>
      </figure>
    );
  }

  return (
    <figure className="video-card">
      <div className="video-frame">
        <iframe
          src={youtubeEmbedUrl(video.id)}
          title={video.title}
          loading="lazy"
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
      <figcaption>
        <h3>{video.title}</h3>
        <p>
          {video.channel}
          {" · "}
          <a href={youtubeWatchUrl(video.id)} target="_blank" rel="noreferrer">
            Watch on YouTube
          </a>
        </p>
      </figcaption>
    </figure>
  );
}

export function VideoGrid({ videos }: { videos: YoutubeVideo[] }) {
  return (
    <div className="video-grid">
      {videos.map((video) => (
        <YoutubeEmbed key={video.id} video={video} />
      ))}
    </div>
  );
}
