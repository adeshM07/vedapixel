import { useEffect, useRef, useState } from "react";
import HeroBackground from "./HeroBackground";

/**
 * React re-creation of the Framer-exported intro (`public/framerFace.html`).
 *
 * What the original actually shows: a full-screen intro clip stacked at
 * z-index 9999 above the Framer grid/blob layer, so only the clip is visible.
 *   - viewport >= 1024px  -> /landscape.webm  (muted, autoplay, no loop, ~8s)
 *   - viewport <  1024px  -> /gifMobile.gif   (object-fit: contain)
 * Here the mobile clip is /heroMobile.webp: the same GIF re-encoded as an
 * animated WebP (keeps transparency, about 5.6 MB instead of 19.4 MB).
 * The original tells its parent the intro is over with
 * `{ type: "INTRO_VIDEO_ENDED" }`: 1s after the video ends, and also from a
 * 9s timer (the GIF length). Base.jsx listens for that message on `window`.
 *
 * This component keeps the same breakpoint, timing and message, but needs no
 * iframe and no third-party Framer scripts. Face.jsx renders it. The message
 * is sent once per mount.
 *
 * Props:
 *   onEnd  optional callback; when omitted the same window message as the
 *          original is posted, so Base.jsx works unchanged.
 */
const DESKTOP_MIN = 1024;
const GIF_DURATION_MS = 9000;
const AFTER_VIDEO_PAUSE_MS = 1000;

const useIsDesktop = () => {
  const [desktop, setDesktop] = useState(
    () => typeof window !== "undefined" && window.innerWidth >= DESKTOP_MIN
  );
  useEffect(() => {
    const onResize = () => setDesktop(window.innerWidth >= DESKTOP_MIN);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return desktop;
};

const fill = { position: "absolute", top: 0, left: 0, width: "100%", height: "100%" };

const HeroIntro = ({ onEnd }) => {
  const desktop = useIsDesktop();
  const videoRef = useRef(null);
  const endRef = useRef(onEnd);
  endRef.current = onEnd;
  // Both the 9s timer and the video's `ended` can fire; signal only once.
  const signalledRef = useRef(false);

  useEffect(() => {
    const signal = () => {
      if (signalledRef.current) return;
      signalledRef.current = true;
      if (endRef.current) endRef.current();
      else window.postMessage({ type: "INTRO_VIDEO_ENDED" }, "*");
    };
    const timers = [setTimeout(signal, GIF_DURATION_MS)];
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
          style={{ ...fill, objectFit: "cover", zIndex: 1 }}
        />
      ) : (
        <img src="/heroMobile.webp" alt="" aria-hidden="true" style={{ ...fill, objectFit: "contain", pointerEvents: "none", zIndex: 1 }} />
      )}
    </div>
  );
};

export default HeroIntro;
