"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Button.module.css";

const NICE_MS = 700;

// Click feedback shared with ButtonLink: drops the button with a heavier
// outline and pops a "Nice!" off its corner. Keying the label by click count
// restarts the animation on rapid clicks.
export function usePressFeedback(onClick) {
  const [clicks, setClicks] = useState(0);
  const timer = useRef();

  useEffect(() => () => clearTimeout(timer.current), []);

  const handleClick = (e) => {
    setClicks((n) => n + 1);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setClicks(0), NICE_MS);
    onClick?.(e);
  };

  const nice = clicks > 0 && (
    <span key={clicks} className={styles.nice} aria-hidden="true">
      Nice!
    </span>
  );

  return { landed: clicks > 0 ? styles.landed : "", nice, handleClick };
}

export default function Button({ children = "Button", size = "md", className = "", onClick, ...rest }) {
  const { landed, nice, handleClick } = usePressFeedback(onClick);
  return (
    <button className={`${styles.button} ${styles[size]} ${landed} ${className}`} onClick={handleClick} {...rest}>
      {children}
      {nice}
    </button>
  );
}
