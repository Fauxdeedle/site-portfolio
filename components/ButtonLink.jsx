"use client";

import Link from "next/link";
import { usePressFeedback } from "./Button";
import styles from "./Button.module.css";

export default function ButtonLink({ children = "Button", size = "md", className = "", href, onClick, ...rest }) {
  const { landed, nice, handleClick } = usePressFeedback(onClick);
  return (
    <Link href={href} className={`${styles.button} ${styles[size]} ${landed} ${className}`} onClick={handleClick} {...rest}>
      {children}
      {nice}
    </Link>
  );
}
