"use client";

import { useRef, useState } from "react";
import {
  CircleUserRound, Clapperboard, House, ListVideo, MessageCircle, Music2, Play, Plus,
  Repeat2, Share2, ThumbsDown, ThumbsUp, Volume2, VolumeX,
} from "lucide-react";
import styles from "./ShortsPlayer.module.css";

type Props = {
  src: string;
  poster?: string;
  ambientPoster?: string;
  handle: string;
  title: string;
  badge: "Illustrative footage" | "AI concept footage";
};

export function ShortsPlayer({ src, poster, ambientPoster, handle, title, badge }: Props) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [reaction, react] = useState<"Like" | "Dislike" | null>(null);
  const [subscribed, subscribe] = useState(false);
  const [progress, setProgress] = useState(0);
  const [failed, setFailed] = useState(false);

  function togglePlayback() {
    const clip = video.current;
    if (!clip) return;
    if (!clip.paused) return clip.pause();
    setFailed(false);
    void clip.play().catch(error => {
      if (error.name !== "AbortError") setFailed(true);
    });
  }

  return (
    <div className={styles.stage}>
      <div className={styles.ambient} aria-hidden="true"
        style={{ backgroundImage: `url(${ambientPoster || poster || ""})` }} />
      <div className={styles.scrim} aria-hidden="true" />
      <div className={styles.phone} role="group" aria-label={handle + " Shorts preview"}>
        <div className={styles.zone}>
          <video ref={video} src={src} poster={poster} muted={muted} playsInline
            preload="metadata" aria-label={title}
            onPlay={event => {
              document.querySelectorAll("video").forEach(other => {
                if (other !== event.currentTarget && !other.paused) other.pause();
              });
              setPlaying(true);
            }}
            onPause={() => setPlaying(false)}
            onEnded={() => setPlaying(false)}
            onError={() => setFailed(true)}
            onTimeUpdate={({ currentTarget: clip }) =>
              setProgress(clip.duration ? clip.currentTime / clip.duration : 0)}
          />
          <button type="button" className={styles.tap} onClick={togglePlayback}
            aria-label={playing ? "Pause video" : "Play video"}>
            {failed ? "Video unavailable" : !playing && <Play size={30} fill="currentColor" />}
          </button>
          <div className={styles.top}>
            <span>{badge}</span>
            <button type="button" aria-label={muted ? "Unmute" : "Mute"} onClick={() => setMuted(!muted)}>
              {muted ? <VolumeX size={17}/> : <Volume2 size={17}/>}
            </button>
          </div>
          <div className={styles.rail}>
            {(["Like", "Dislike"] as const).map(name => {
              const Icon = name === "Like" ? ThumbsUp : ThumbsDown;
              return <button key={name} type="button" aria-pressed={reaction === name}
                onClick={() => react(reaction === name ? null : name)}>
                <Icon fill={reaction === name ? "currentColor" : "none"}/>{name}
              </button>;
            })}
            <span><MessageCircle/>Comment</span>
            <span><Share2/>Share</span>
            <span><Repeat2/>Remix</span>
            <span className={styles.audio}><Music2/></span>
          </div>
          <div className={styles.info}>
            <div className={styles.channel}>
              <span aria-hidden="true"/>{handle}
              <button type="button" aria-pressed={subscribed} onClick={() => subscribe(!subscribed)}>
                {subscribed ? "Subscribed" : "Subscribe"}
              </button>
            </div>
            <div className={styles.title}>{title}</div>
            <span>♪ Original Sound</span>
          </div>
          <div className={styles.track}><span style={{ transform: "scaleX(" + progress + ")" }}/></div>
        </div>
        <div className={styles.nav} aria-hidden="true">
          <span><House/>Home</span>
          <span className={styles.active}><Clapperboard/>Shorts</span>
          <span><Plus/></span>
          <span><ListVideo/>Subscriptions</span>
          <span><CircleUserRound/>You</span>
        </div>
      </div>
    </div>
  );
}
