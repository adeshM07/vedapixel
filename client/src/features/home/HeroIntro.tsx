import { useEffect, useRef, type CSSProperties } from "react";
import HeroBackground from "./HeroBackground";
import { useViewport } from "../../hooks/useViewport";
import "./HeroIntro.css";

/**
 * React re-creation of the Framer-exported intro (`public/framerFace.html`).
 *
 * What the original actually shows: a full-screen intro clip stacked at
 * z-index 9999 above the Framer grid/blob layer, so only the clip is visible.
 *   - viewport >= 1024px  -> /landscape.webm  (muted, autoplay, no loop, ~8s)
 *     kept within 1600x900 on larger screens (HeroIntro.css)
 *   - viewport <  1024px  -> /gifMobile.gif   (object-fit: contain)
 * Here the mobile clip is /heroMobile.webp: the same GIF re-encoded as an
 * animated WebP (keeps transparency, about 5.6 MB instead of 19.4 MB).
 * The intro is over 1s after the video ends, or after 9s (the GIF length),
 * whichever comes first.
 *
 * This component keeps the same breakpoint and timing, but needs no iframe
 * and no third-party Framer scripts.
 *
 * Props:
 *   onEnd  called once per mount when the intro is over.
 */
const DESKTOP_MIN = 1024;
const GIF_DURATION_MS = 9000;
const AFTER_VIDEO_PAUSE_MS = 1000;

const fill: CSSProperties = { position: "absolute", top: 0, left: 0, width: "100%", height: "100%" };

const HeroIntro = ({ onEnd }: { onEnd?: () => void }) => {
  const desktop = useViewport((w) => w >= DESKTOP_MIN);
  const videoRef = useRef<HTMLVideoElement>(null);
  const endRef = useRef(onEnd);
  endRef.current = onEnd;
  // Both the 9s timer and the video's `ended` can fire; signal only once.
  const signalledRef = useRef(false);

  useEffect(() => {
    const signal = () => {
      if (signalledRef.current) return;
      signalledRef.current = true;
      endRef.current?.();
    };
    const timers: ReturnType<typeof setTimeout>[] = [setTimeout(signal, GIF_DURATION_MS)];
    const video = videoRef.current;
    const onVideoEnded = () => timers.push(setTimeout(signal, AFTER_VIDEO_PAUSE_MS));
    video?.addEventListener("ended", onVideoEnded);
    return () => {
      timers.forEach(clearTimeout);
      video?.removeEventListener("ended", onVideoEnded);
    };
  }, [desktop]);

  return (
    <div style={{ position: "relative", width: "100%", height: "100%", background: "#101820", overflow: "hidden" }}>
      <HeroBackground />
      {desktop ? (
        <video
          ref={videoRef}
          src="/landscape.webm"
          autoPlay
          muted
          playsInline
          aria-hidden="true"
          className="hero-clip"
        />
      ) : (
        <img src="/heroMobile.webp" alt="" aria-hidden="true" style={{ ...fill, objectFit: "contain", pointerEvents: "none", zIndex: 1 }} />
      )}
    </div>
  );
};

export default HeroIntro;
