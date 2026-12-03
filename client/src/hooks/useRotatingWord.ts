import { useEffect, useState } from "react";

/** Cycles through `words` every `intervalMs`, starting from the first one. */
export function useRotatingWord(words: readonly string[], intervalMs: number) {
  const [current, setCurrent] = useState(words[0]);

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      index = (index + 1) % words.length;
      setCurrent(words[index]);
    }, intervalMs);

    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- words/interval are constants; the timer must start once
  }, []);

  return current;
}
